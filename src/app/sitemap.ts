import type { MetadataRoute } from "next";
import { client } from "@/sanity/client";
import {
  postLocaleIndexQuery,
  pageLocaleIndexQuery,
  projectLocaleIndexQuery,
} from "@/sanity/queries";
import { routing } from "@/i18n/routing";
import { absoluteUrl, sitemapAlternates, SERVICE_SLUGS, RETIRED_SERVICE_SLUGS } from "@/lib/seo";
import { LOCALES, type Locale } from "@/lib/i18n-content";
import { PILLARS } from "@/lib/pillars";
import { getPublishedGuides } from "@/lib/guides";
import { AREA_SLUGS, getArea, areaIsComplete } from "@/lib/areas";
import { FLAT_LISTINGS, listingPath } from "@/lib/flats";
import { BHK_PAGES } from "@/lib/bhk-pages";
import { AGENCY_PAGES, agencyPagePath, AGENCY_LASTMOD } from "@/lib/agency-pages";
import { STORY_IS_WRITTEN } from "@/lib/about";
import { getRepoService, repoServiceLocales } from "@/lib/service-content";
import { TOOL_SLUGS } from "@/lib/tools";
import { getAllPosts, displayDate } from "@/lib/posts";

export const revalidate = 86400;

type LocaleIndexRow = { slug: string; updatedAt: string; locales: Locale[] };

/**
 * The later of a markdown article's two honest dates: the last edit to the
 * copy (updatedOn) and the last time its sources were re-read
 * (sourcesCheckedOn). Either can be the newer one, and lastmod is only worth
 * sending when it moves with real changes.
 */
function latestDate(...values: (string | undefined)[]): string | undefined {
  let best: Date | undefined;
  let bestRaw: string | undefined;
  for (const v of values) {
    const ok = displayDate(v);
    if (!ok) continue;
    const d = new Date(ok);
    if (!best || d > best) {
      best = d;
      bestRaw = ok;
    }
  }
  return bestRaw;
}

/**
 * One entry per locale that genuinely exists, each carrying the full hreflang
 * set for its cluster.
 *
 * The rule that makes or breaks this: the alternates here, the canonical on the
 * page, and the routes that actually generate must all agree. If the sitemap
 * advertises a Marathi URL that the route does not generate, Google finds a 404
 * inside an hreflang cluster and discards the whole cluster, taking the working
 * English page's signal with it.
 */
function entriesFor(
  path: string,
  locales: readonly Locale[],
  lastModified?: string | Date,
  priority?: number,
): MetadataRoute.Sitemap {
  if (locales.length === 0) return [];
  const alternates = sitemapAlternates(path, locales);
  return locales.map((locale) => ({
    url: absoluteUrl(locale, path),
    lastModified: lastModified ? new Date(lastModified) : undefined,
    alternates,
    priority,
  }));
}

/** The date the service page bodies were last edited, in any locale. */
const SERVICES_LASTMOD = "2026-11-18";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, pages, projects] = await Promise.all([
    client.fetch<LocaleIndexRow[]>(postLocaleIndexQuery).catch(() => []),
    client.fetch<LocaleIndexRow[]>(pageLocaleIndexQuery).catch(() => []),
    client.fetch<LocaleIndexRow[]>(projectLocaleIndexQuery).catch(() => []),
  ]);

  const out: MetadataRoute.Sitemap = [];

  // Static routes. These are genuinely translated in all four locales, so the
  // full cluster is correct here.
  out.push(...entriesFor("/", LOCALES, undefined, 1));
  out.push(...entriesFor("/services", LOCALES, undefined, 0.8));
  for (const slug of SERVICE_SLUGS) {
    // A repo backed service is listed in exactly the locales it has a real
    // translation for, read from the same function the route uses for its
    // hreflang cluster. Before 10 September 2026 those pages were English
    // only and this listed them as such; they now carry Hindi, Marathi and
    // Gujarati bodies, and any locale that lost its body would drop out of
    // both the cluster and the sitemap together.
    //
    // lastmod is the date the service bodies were last edited (18 November
    // 2026: the Hindi, Marathi and Gujarati bodies lost their last English
    // sections). Google last crawled /hi/services/commercial-plots on 19
    // September and still judged it from that crawl in late November; a
    // truthful lastmod gives it a reason to come back. Move the date whenever
    // the service copy changes.
    const locales = getRepoService(slug) ? repoServiceLocales(slug) : LOCALES;
    out.push(...entriesFor(`/services/${slug}`, locales, SERVICES_LASTMOD, 0.8));
  }
  out.push(...entriesFor("/projects", LOCALES, undefined, 0.6));
  out.push(...entriesFor("/blog", LOCALES, undefined, 0.6));

  // Guides are English only, so a single locale and no hreflang cluster.
  // Priority above the posts they hub, because the hub is what should rank.
  for (const p of PILLARS) {
    out.push(...entriesFor(`/guides/${p.slug}`, ["en"], latestDate(p.sourcesCheckedOn), 0.7));
  }
  // Long form guides from content/guides. Only the ones that exist, and only
  // once they carry no review markers: a draft is served noindex.
  for (const g of getPublishedGuides()) {
    if (!g.post.isReady) continue;
    out.push(
      ...entriesFor(
        `/guides/${g.slug}`,
        ["en"],
        latestDate(g.post.updatedOn, g.post.sourcesCheckedOn),
        0.7,
      ),
    );
  }
  out.push(...entriesFor("/guides", ["en"], undefined, 0.6));

  // Areas and contact are the local SEO spine.
  //
  // A sitemap is a request to index. A noindex tag is an instruction not to.
  // Sending both for the same URL is not a tie the page wins, it is a
  // contradiction, and Search Console reports it as "Submitted URL marked
  // noindex". This file used to list every area page and About regardless,
  // on the reasoning that the page level tag took precedence. It does decide
  // the outcome, but the error is still raised and it still costs crawl budget
  // on URLs we have asked not to be indexed.
  //
  // So the readiness gates are read here too, and the rule is one way: nothing
  // enters the sitemap while it is noindexed. Both gates live in libraries
  // precisely so this file and the routes cannot drift apart again. Answer an
  // area page's input blocks, or write the About story, and the URL appears
  // here on the next build with no further change.
  out.push(...entriesFor("/areas", ["en"], undefined, 0.8));
  for (const slug of AREA_SLUGS) {
    const area = getArea(slug);
    if (!area || !areaIsComplete(area)) continue;
    out.push(...entriesFor(`/areas/${slug}`, ["en"], undefined, 0.8));
  }
  // Flats for sale and for rent by suburb, 1, 2 and 3 BHK. See flats.ts.
  for (const l of FLAT_LISTINGS) {
    out.push(...entriesFor(listingPath(l), ["en"], undefined, 0.8));
  }
  // One size in one suburb, for example /areas/kandivali/3-bhk-flats-for-sale. See bhk-pages.ts.
  for (const p of BHK_PAGES) {
    out.push(...entriesFor(p.path, ["en"], undefined, 0.7));
  }
  // "Real estate agency in <suburb>", the commercial local landing pages. See agency-pages.ts.
  for (const p of AGENCY_PAGES) {
    out.push(...entriesFor(agencyPagePath(p.slug), ["en"], AGENCY_LASTMOD, 0.8));
  }
  out.push(...entriesFor("/contact", ["en"], undefined, 0.7));
  if (STORY_IS_WRITTEN) {
    out.push(...entriesFor("/about", ["en"], undefined, 0.5));
  }

  // Tools convert at the moment the reader gets their number, so they are
  // worth more than the traffic they pull.
  out.push(...entriesFor("/tools", ["en"], undefined, 0.7));
  for (const slug of TOOL_SLUGS) {
    out.push(...entriesFor(`/tools/${slug}`, ["en"], undefined, 0.7));
  }

  // CMS content. Only the locales that actually have a body.
  // Must match RESERVED in the flexible [slug] route exactly. If the sitemap
  // advertises a URL the route no longer generates, Google finds a 404 inside
  // an hreflang cluster and discards the cluster.
  const reserved = new Set([
    "about",
    "areas",
    "blog",
    "contact",
    "guides",
    "tools",
    "projects",
    "services",
    ...SERVICE_SLUGS,
    // Retired services still have Sanity documents. Listing them here would
    // put a redirecting URL in the sitemap, four times over.
    ...RETIRED_SERVICE_SLUGS,
  ]);

  const fromSanity = new Set<string>();
  for (const p of posts) {
    fromSanity.add(p.slug);
    out.push(...entriesFor(`/blog/${p.slug}`, p.locales ?? [], p.updatedAt, 0.5));
  }

  /**
   * Posts written as markdown in the repo.
   *
   * These were missing entirely. The sitemap listed the /blog index and then
   * nothing under it, so thirteen finished articles were declared nowhere,
   * while the same articles were linked from the homepage and the guides hub.
   *
   * English only, because that is the only locale the route generates for
   * them, and only once a post carries no review markers: an unfinished post
   * is served noindex, and advertising a noindex URL in a sitemap is a
   * contradiction Google reports as an error.
   *
   * lastModified is the later of the last copy edit and the last source
   * check, the two honest modification dates the file carries.
   */
  for (const p of getAllPosts()) {
    if (!p.isReady || fromSanity.has(p.slug)) continue;
    out.push(
      ...entriesFor(`/blog/${p.slug}`, ["en"], latestDate(p.updatedOn, p.sourcesCheckedOn), 0.5),
    );
  }
  for (const p of projects) {
    // Template projects are English only until translated (see the project route).
    const locales: typeof p.locales = p.slug === "jaswanti-jewel" ? ["en"] : p.locales ?? [];
    out.push(...entriesFor(`/projects/${p.slug}`, locales, p.updatedAt, 0.5));
  }
  for (const p of pages) {
    // The flexible [slug] route does not own the reserved section prefixes.
    if (reserved.has(p.slug)) continue;
    out.push(...entriesFor(`/${p.slug}`, p.locales ?? [], p.updatedAt, 0.4));
  }

  return out;
}

// Guard against the locale list and the routing config drifting apart.
if (LOCALES.length !== routing.locales.length) {
  throw new Error(
    "LOCALES in i18n-content and routing.locales disagree. The sitemap, the " +
      "canonicals and the generated routes must all use the same list.",
  );
}
