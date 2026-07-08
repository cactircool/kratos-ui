import { kratos, getBrowserFlow } from "$lib/server/kratos";
import type { PageServerLoad, Actions } from "./$types";
import { redirect, fail, isRedirect } from "@sveltejs/kit";
import setCookieParser from "set-cookie-parser";

export const load: PageServerLoad = async ({ url, request }) =>
	getBrowserFlow(
		"registration",
		kratos.getRegistrationFlow.bind(kratos),
		url,
		request,
	);

export const actions = {
	default: async ({ url, request, cookies }) => {
		const flow = url.searchParams.get("flow");
		if (!flow) return fail(400, { message: "Missing registration flow." });

		const form = await request.formData();
		const data: Record<string, string> = {};
		form.forEach((v, k) => {
			data[k] = v instanceof File ? v.name : v;
		});
		const { fname, lname, email, password, ...rest } = data; // rest carries csrf_token

		try {
			const res = await kratos.updateRegistrationFlow({
				flow,
				cookie: request.headers.get("cookie") ?? "",
				updateRegistrationFlowBody: {
					method: "password",
					password,
					traits: { email, fname, lname },
					...rest,
				},
			});

			// Relay session/continuation cookies back to the browser
			for (const c of setCookieParser.parse(
				res.headers["set-cookie"] ?? [],
			)) {
				cookies.set(c.name, c.value, {
					path: c.path ?? "/",
					httpOnly: c.httpOnly ?? true,
					secure: c.secure ?? true,
					sameSite:
						(c.sameSite?.toLowerCase() as
							"lax" | "strict" | "none") ?? "lax",
					maxAge: c.maxAge,
					expires: c.expires,
					domain: c.domain,
				});
			}

			throw redirect(303, "/welcome");
		} catch (err: any) {
			if (isRedirect(err)) throw err;
			return fail(400, { flow, error: err.response?.data });
		}
	},
} satisfies Actions;
