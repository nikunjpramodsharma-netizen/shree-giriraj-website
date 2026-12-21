import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Language detection for the home page only.
 *
 * A first visit to "/" from a phone set to Hindi, Marathi or Gujarati goes to
 * that language's home page (or the language in the NEXT_LOCALE cookie).
 * Every other URL is mapped to its locale by the rewrites and redirects in
 * locale-routes.mjs, which run in Vercel's router and use no function CPU.
 * Running this middleware on every page used about half of the Hobby plan's
 * Fluid Active CPU allowance (December 2026), so it is limited to "/".
 */
export default createMiddleware(routing);

export const config = {
  matcher: ["/"],
};
