import { Configuration, FrontendApi } from "@ory/kratos-client";
import { redirect, error } from "@sveltejs/kit";
import type { AxiosResponse, RawAxiosRequestConfig } from "axios";
import { KRATOS_BROWSER_URL } from "$env/static/private";

export const kratos = new FrontendApi(
	new Configuration({
		basePath: KRATOS_BROWSER_URL,
		baseOptions: {
			withCredentials: true,
		},
	}),
);

interface HasIdAndCookie {
	readonly id: string;
	readonly cookie?: string;
}

export async function getBrowserFlow<T>(
	flowName: string,
	flowFunction: (
		requestParameters: HasIdAndCookie,
		options?: RawAxiosRequestConfig,
	) => Promise<AxiosResponse<T, any, {}>>,
	url: URL,
	request: Request,
) {
	const flow = url.searchParams.get("flow");
	const cookie = request.headers.get("cookie") ?? "";

	if (!flow) {
		const init = new URL(
			`${KRATOS_BROWSER_URL}/self-service/${flowName}/browser`,
		);
		const returnTo = url.searchParams.get("return_to");
		if (returnTo) init.searchParams.set("return_to", returnTo);
		throw redirect(303, init.toString());
	}

	try {
		const { data } = await flowFunction({ id: flow, cookie });
		return { flow: data };
	} catch (err: any) {
		const status = err.response?.status;
		console.error(`[${flowName}] flow failed:`, status, err.response?.data);
		throw error(
			status ?? 500,
			`Could not load the ${flowName} flow. Please start again.`,
		);
	}
}
