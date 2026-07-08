import { kratos, getBrowserFlow } from "$lib/server/kratos";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ url, request }) =>
	getBrowserFlow("error", kratos.getLoginFlow, url, request);
