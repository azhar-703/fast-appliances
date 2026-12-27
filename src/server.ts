import "./lib/error-capture";
import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};
let serverEntryPromise: Promise<ServerEntry> | undefined;
async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}
// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;
  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }
  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    // Send the bare domain to the www address so Google sees one copy of the site.
    const url = new URL(request.url);
    const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host)
      .split(",")[0]
      .trim()
      .toLowerCase();
    if (host === "fastappliancesrepair.co.uk" || host === "fastappliancesrepair.co.uk:443") {
      return Response.redirect(`https://www.fastappliancesrepair.co.uk${url.pathname}${url.search}`, 301);
    }
    // Old combined town pages were split into one page per town (Dec 2026).
    const MOVED_AREAS: Record<string, string> = {
      "hayes-southall": "hayes",
      "uxbridge-west-drayton": "uxbridge",
    };
    const moved = url.pathname.match(/^\/(areas|[a-z-]+-repair)\/(hayes-southall|uxbridge-west-drayton)\/?$/);
    if (moved) {
      return Response.redirect(
        `https://www.fastappliancesrepair.co.uk/${moved[1]}/${MOVED_AREAS[moved[2]]}${url.search}`,
        301,
      );
    }
    // One address per page: /pricing/ goes to /pricing for good.
    if ((request.method === "GET" || request.method === "HEAD") && /[^/]\/+$/.test(url.pathname) && !url.pathname.startsWith("/_")) {
      return Response.redirect(`https://www.fastappliancesrepair.co.uk${url.pathname.replace(/\/+$/, "")}${url.search}`, 301);
    }
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
