// Locale routing done by next.config rules instead of middleware.
//
// Until 21 December 2026 a next-intl middleware ran on every page request to
// map unprefixed English URLs onto the [locale] routes. On Vercel's Hobby plan
// that middleware used 48 percent of the team's Fluid Active CPU (1h 34m of
// 3h 18m over the 30 days to 21 Dec), the one allowance this site has ever
// exceeded (the 1 Dec 2026 pause). Rewrites and redirects in next.config run
// in Vercel's router and use no function CPU at all. The middleware now runs
// only on "/", where it still sends a Hindi, Marathi or Gujarati browser to
// its language home page.

/** Sections that exist in English only. Must match ENGLISH_ONLY_PREFIXES in src/lib/seo.ts (a test checks). */
export const ENGLISH_ONLY_SECTIONS = ["tools", "guides", "blog", "areas", "about", "contact"];

/**
 * Paths an unprefixed English URL must NOT be rewritten for: the other
 * locales, /en itself (redirected to /), Next internals, API routes, the
 * Sanity studio and the digital card. Anything containing a dot is a file
 * (sitemap.xml, robots.txt, images, the vCard) and is left alone too.
 */
export const ENGLISH_REWRITE_PATTERN =
  "(?!(?:en|hi|mr|gu|api|_next|_vercel|studio|card)(?:/|$))[^.]+";

export function localeRewrites() {
  return {
    beforeFiles: [
      { source: `/:path(${ENGLISH_REWRITE_PATTERN})`, destination: "/en/:path" },
    ],
    afterFiles: [],
    fallback: [],
  };
}

/**
 * A prefixed URL into an English only section (/hi/tools/...) has nothing to
 * serve, so it goes permanently to the English page. /blog keeps its locale:
 * the blog index is translated.
 */
export function englishOnlyRedirects() {
  const sections = ENGLISH_ONLY_SECTIONS.filter((s) => s !== "blog").join("|");
  return [
    { source: `/:locale(hi|mr|gu)/:section(${sections})`, destination: "/:section", permanent: true },
    { source: `/:locale(hi|mr|gu)/:section(${sections})/:rest*`, destination: "/:section/:rest*", permanent: true },
  ];
}
