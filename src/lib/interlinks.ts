import { AREAS } from "@/lib/areas";
import { FLAT_LISTINGS, listingPath, type ListingIntent } from "@/lib/flats";
import { getAllPosts } from "@/lib/posts";
import { getRepoService } from "@/lib/service-content";
import { getTool } from "@/lib/tools";
import { getProjectLink, projectsInArea, registrationAwaited } from "@/lib/project-links";
import { getGuide } from "@/lib/guides";

/**
 * The web between the four kinds of page. A service points at the tools
 * that do its arithmetic, the suburbs it is done in and the articles that
 * go deeper; a suburb points back at the services and tools; a tool at the
 * services and suburbs it serves; an article at the service, tool and
 * suburb it is really about. Everything here resolves against the live
 * registries, so a link is only rendered when its target exists, and the
 * titles are never retyped.
 *
 * The hooks are the one line under each title. They say why the reader
 * would go there, not what the page is called.
 */

export type LinkKind = "service" | "area" | "tool" | "article" | "project";

export type LinkCard = {
  kind: LinkKind;
  href: string;
  title: string;
  hook: string;
  /** English only targets (tools, areas, articles) must bypass the locale Link. */
  englishOnly: boolean;
};

export type Interlinks = {
  services: LinkCard[];
  areas: LinkCard[];
  tools: LinkCard[];
  articles: LinkCard[];
  /** New projects in the suburb a page is about. Absent on most pages. */
  projects?: LinkCard[];
};

const TOOL_HOOKS: Record<string, string> = {
  "property-valuation-calculator-mumbai": "What your flat asks in its pocket today, and the registered sales to price it by.",
  "home-loan-emi-calculator": "The EMI, and the full cost of the flat once duty, registration and interest are added.",
  "stamp-duty-calculator-mumbai": "Duty and registration on the agreement value or the ready reckoner, whichever is higher.",
  "carpet-area-calculator": "What the loading does to the price per square foot you are actually paying.",
  "hra-calculator-rent-receipts": "The HRA you can claim on this rent, and the receipts to go with it.",
  "interior-scope-builder": "Room by room, what needs doing, so the quote you get is for the right job.",
  "capital-gains-calculator-property": "The gain on a sale after indexation, and what a reinvestment would save.",
  "bmc-property-tax-calculator": "The annual property tax on a flat or a shop in the western suburbs.",
  "rental-yield-calculator": "What a flat earns as rent against what it costs to buy and hold.",
  "rent-agreement-stamp-duty-calculator-mumbai": "Stamp duty, registration and handling charge on a leave and licence agreement.",
};

const AREA_HOOKS: Record<string, string> = {
  "borivali-west": "Pockets, asking rates, the metro and the National Park, with the rents by size.",
  kandivali: "Charkop, Mahavir Nagar and the Link Road towers, with what each costs to buy and rent.",
  malad: "Mindspace on one side, Marve on the other, and the rates in between.",
};

const SERVICE_HOOKS: Record<string, string> = {
  "resale-flats": "Buying a ready flat with the papers checked first, or selling one with a free fair price opinion.",
  rentals: "Flats on leave and licence from verified owners, with the registered agreement handled for you.",
  "new-project-bookings": "Booking in a launch with the RERA page read before the cheque is written.",
  "investment-advisory": "Which flat, in which pocket, for rent or for growth, with the arithmetic done first.",
  "commercial-plots": "Shops, offices and plots, where the tenant matters more than the view.",
  interiors: "A finished flat, scoped room by room and delivered on the date agreed.",
  "mhada-paperwork": "Transfer, sale and rent permissions for a MHADA flat, done in the right order.",
};

/** Per page recipes. Slugs only; titles come from the registries. */
const SERVICE_MAP: Record<string, { tools: string[]; articles: string[]; services: string[] }> = {
  "resale-flats": {
    tools: ["property-valuation-calculator-mumbai", "stamp-duty-calculator-mumbai", "carpet-area-calculator"],
    articles: ["sell-flat-in-mumbai", "property-rates-borivali-kandivali-malad", "society-noc-for-sale-of-flat-mumbai", "stamp-duty-and-registration-charges-mumbai", "buy-first-flat-in-mumbai", "what-a-sale-deed-contains", "1-bhk-price-borivali-kandivali-malad", "rent-or-buy-borivali-kandivali-malad", "can-nri-buy-property-in-india", "society-share-certificate-transfer-fee", "how-to-buy-mhada-flat-in-resale"],
    services: ["new-project-bookings", "investment-advisory"],
  },
  rentals: {
    tools: ["rent-agreement-stamp-duty-calculator-mumbai", "hra-calculator-rent-receipts", "rental-yield-calculator"],
    articles: ["rent-deposit-months-western-suburbs", "leave-and-licence-agreement-mumbai", "tenant-police-verification-mumbai", "can-we-rent-mhada-flat"],
    services: ["resale-flats", "interiors"],
  },
  "new-project-bookings": {
    tools: ["home-loan-emi-calculator", "carpet-area-calculator"],
    articles: ["under-construction-vs-ready-to-move-flat", "buy-first-flat-in-mumbai", "can-nri-buy-property-in-india", "occupancy-certificate"],
    services: ["resale-flats", "investment-advisory"],
  },
  "investment-advisory": {
    tools: ["rental-yield-calculator", "capital-gains-calculator-property"],
    articles: ["property-rates-borivali-kandivali-malad", "how-to-invest-in-real-estate-india", "first-investment-flat-small-budget-mumbai", "best-area-to-invest-in-mumbai"],
    services: ["commercial-plots", "new-project-bookings"],
  },
  "commercial-plots": {
    tools: ["rental-yield-calculator", "bmc-property-tax-calculator"],
    articles: ["buy-shop-office-borivali-kandivali-malad", "commercial-property-investment-mumbai", "ready-reckoner-rate-mumbai"],
    services: ["investment-advisory", "resale-flats"],
  },
  interiors: {
    tools: ["interior-scope-builder", "carpet-area-calculator"],
    articles: ["choosing-an-interior-designer-in-borivali", "2-bhk-interior-cost-mumbai", "modular-kitchen-cost-mumbai", "carpet-area-vs-built-up-area"],
    services: ["resale-flats", "rentals"],
  },
  "mhada-paperwork": {
    tools: ["property-valuation-calculator-mumbai", "stamp-duty-calculator-mumbai", "capital-gains-calculator-property"],
    articles: ["mhada-flat-transfer", "home-loan-on-mhada-flat", "how-to-buy-mhada-flat-in-resale", "charkop-mhada-row-house-for-sale", "mhada-allotment-letter"],
    services: ["resale-flats", "rentals"],
  },
};

const AREA_RECIPE = {
  services: ["resale-flats", "new-project-bookings", "rentals", "investment-advisory"],
  tools: ["stamp-duty-calculator-mumbai", "home-loan-emi-calculator", "property-valuation-calculator-mumbai", "rental-yield-calculator"],
  // Buying reads first: the area guides are where buyers land (audit 16 Nov 2026).
  articles: ["property-rates-borivali-kandivali-malad", "borivali-vs-kandivali-vs-malad-west", "flats-by-budget-borivali-kandivali-malad", "1-bhk-price-borivali-kandivali-malad", "buy-first-flat-in-mumbai", "best-area-to-invest-in-mumbai", "rent-or-buy-borivali-kandivali-malad", "rent-deposit-months-western-suburbs"],
};

const TOOL_MAP: Record<string, { services: string[]; articles: string[] }> = {
  "property-valuation-calculator-mumbai": {
    services: ["resale-flats", "mhada-paperwork"],
    articles: ["sell-flat-in-mumbai", "property-rates-borivali-kandivali-malad", "society-noc-for-sale-of-flat-mumbai", "index-2-property-document"],
  },
  "home-loan-emi-calculator": {
    services: ["new-project-bookings", "resale-flats"],
    articles: ["under-construction-vs-ready-to-move-flat", "home-loan-on-mhada-flat", "stamp-duty-and-registration-charges-mumbai"],
  },
  "stamp-duty-calculator-mumbai": {
    services: ["resale-flats", "mhada-paperwork"],
    articles: ["stamp-duty-and-registration-charges-mumbai", "ready-reckoner-rate-mumbai"],
  },
  "carpet-area-calculator": {
    services: ["new-project-bookings", "interiors"],
    articles: ["carpet-area-vs-built-up-area", "occupancy-certificate"],
  },
  "hra-calculator-rent-receipts": {
    services: ["rentals"],
    articles: ["rent-deposit-months-western-suburbs", "can-we-rent-mhada-flat"],
  },
  "interior-scope-builder": {
    services: ["interiors"],
    articles: ["choosing-an-interior-designer-in-borivali", "2-bhk-interior-cost-mumbai", "carpet-area-vs-built-up-area"],
  },
  "capital-gains-calculator-property": {
    services: ["resale-flats", "investment-advisory"],
    articles: ["what-a-sale-deed-contains", "index-2-property-document"],
  },
  "bmc-property-tax-calculator": {
    services: ["commercial-plots", "resale-flats"],
    articles: ["bmc-property-tax", "mutation-of-property"],
  },
  "rental-yield-calculator": {
    services: ["rentals", "investment-advisory"],
    articles: ["rental-yield-mumbai", "how-to-invest-in-real-estate-india"],
  },
  "rent-agreement-stamp-duty-calculator-mumbai": {
    services: ["rentals"],
    articles: ["leave-and-licence-agreement-mumbai", "rent-deposit-months-western-suburbs", "can-we-rent-mhada-flat"],
  },
};

const CATEGORY_MAP: Record<string, { services: string[]; tools: string[] }> = {
  Investing: { services: ["investment-advisory", "resale-flats", "commercial-plots"], tools: ["rental-yield-calculator", "capital-gains-calculator-property"] },
  Paperwork: { services: ["resale-flats", "mhada-paperwork"], tools: ["property-valuation-calculator-mumbai", "stamp-duty-calculator-mumbai", "bmc-property-tax-calculator"] },
  MHADA: { services: ["mhada-paperwork", "resale-flats"], tools: ["property-valuation-calculator-mumbai", "stamp-duty-calculator-mumbai", "capital-gains-calculator-property"] },
  Buying: { services: ["resale-flats", "new-project-bookings"], tools: ["carpet-area-calculator", "home-loan-emi-calculator"] },
  Interiors: { services: ["interiors", "resale-flats"], tools: ["interior-scope-builder", "carpet-area-calculator"] },
  Renting: { services: ["rentals"], tools: ["hra-calculator-rent-receipts", "rental-yield-calculator"] },
};

/** Where an article has an obvious tool of its own, it goes first. */
const ARTICLE_TOOL: Record<string, string> = {
  "stamp-duty-and-registration-charges-mumbai": "stamp-duty-calculator-mumbai",
  "ready-reckoner-rate-mumbai": "stamp-duty-calculator-mumbai",
  "carpet-area-vs-built-up-area": "carpet-area-calculator",
  "bmc-property-tax": "bmc-property-tax-calculator",
  "rental-yield-mumbai": "rental-yield-calculator",
  "rent-deposit-months-western-suburbs": "hra-calculator-rent-receipts",
  "choosing-an-interior-designer-in-borivali": "interior-scope-builder",
  "under-construction-vs-ready-to-move-flat": "home-loan-emi-calculator",
  "home-loan-on-mhada-flat": "home-loan-emi-calculator",
  "can-we-rent-mhada-flat": "rent-agreement-stamp-duty-calculator-mumbai",
  "how-to-buy-mhada-flat-in-resale": "home-loan-emi-calculator",
  "mhada-dues-lease-rent-property-tax": "bmc-property-tax-calculator",
  "how-to-invest-in-real-estate-india": "rental-yield-calculator",
  "fractional-ownership-real-estate-india": "rental-yield-calculator",
  "best-area-to-invest-in-mumbai": "rental-yield-calculator",
  "commercial-property-investment-mumbai": "rental-yield-calculator",
  "what-a-sale-deed-contains": "stamp-duty-calculator-mumbai",
  "gift-deed-stamp-duty-maharashtra": "stamp-duty-calculator-mumbai",
  "leave-and-licence-agreement-mumbai": "rent-agreement-stamp-duty-calculator-mumbai",
  "tenant-police-verification-mumbai": "rent-agreement-stamp-duty-calculator-mumbai",
  "society-noc-for-sale-of-flat-mumbai": "property-valuation-calculator-mumbai",
  "sell-flat-in-mumbai": "property-valuation-calculator-mumbai",
  "can-we-sell-mhada-flat": "property-valuation-calculator-mumbai",
  "index-2-property-document": "property-valuation-calculator-mumbai",
  "igr-maharashtra-explained": "property-valuation-calculator-mumbai",
  "society-share-certificate-transfer-fee": "stamp-duty-calculator-mumbai",
  "occupancy-certificate": "home-loan-emi-calculator",
  "redevelopment-borivali-kandivali": "rent-agreement-stamp-duty-calculator-mumbai",
  "2-bhk-interior-cost-mumbai": "interior-scope-builder",
  "modular-kitchen-cost-mumbai": "interior-scope-builder",
  "buy-first-flat-in-mumbai": "home-loan-emi-calculator",
  "1-bhk-price-borivali-kandivali-malad": "home-loan-emi-calculator",
  "rent-or-buy-borivali-kandivali-malad": "home-loan-emi-calculator",
  "first-investment-flat-small-budget-mumbai": "home-loan-emi-calculator",
  "can-nri-buy-property-in-india": "stamp-duty-calculator-mumbai",
  "buy-flat-in-mumbai-from-abroad": "stamp-duty-calculator-mumbai",
};

/** The new projects in one suburb, as cards. Empty where there are none. */
function projectCards(area: string): LinkCard[] {
  return projectsInArea(area).map((p) => ({
    kind: "project" as const,
    href: `/projects/${p.slug}`,
    title: p.name,
    // Projects awaiting MahaRERA registration carry no price or booking copy.
    hook: registrationAwaited(p.slug)
      ? "Upcoming here, MahaRERA registration awaited. Register your interest for updates."
      : "A new project here, with the price sheet and a site visit on WhatsApp.",
    englishOnly: true,
  }));
}

/**
 * Every MHADA guide on the site, for the full list on the MHADA paperwork
 * page. Pass the slugs the page already links so none is shown twice.
 */
export const MHADA_GUIDES = [
  "mhada-noc-online",
  "mhada-flat-transfer",
  "can-we-rent-mhada-flat",
  "can-we-sell-mhada-flat",
  "mhada-transfer-on-death",
  "how-to-buy-mhada-flat-in-resale",
  "mhada-allotment-letter",
  "home-loan-on-mhada-flat",
  "mhada-office-bandra",
  "mhada-redevelopment-rules",
  "mhada-lottery-2026-mumbai",
  "mhada-dues-lease-rent-property-tax",
];

export function mhadaGuideCards(alreadyLinked: string[] = []): LinkCard[] {
  return articleCards(MHADA_GUIDES.filter((s) => !alreadyLinked.includes(s)));
}

function uniq(xs: string[]): string[] {
  return xs.filter((x, i) => xs.indexOf(x) === i);
}

function toolCards(slugs: string[]): LinkCard[] {
  return uniq(slugs)
    .map((s) => getTool(s))
    .filter((t): t is NonNullable<typeof t> => !!t)
    .map((t) => ({
      kind: "tool" as const,
      href: `/tools/${t.slug}`,
      title: t.title,
      hook: TOOL_HOOKS[t.slug] ?? t.answer,
      englishOnly: true,
    }));
}

function areaCards(except?: string): LinkCard[] {
  return AREAS.filter((a) => a.slug !== except).map((a) => ({
    kind: "area" as const,
    href: `/areas/${a.slug}`,
    title: `${a.longName} West`,
    hook: AREA_HOOKS[a.slug] ?? "",
    englishOnly: true,
  }));
}

const LISTING_HOOKS: Record<ListingIntent, string> = {
  sale: "1, 2 and 3 BHK for sale, with the asking rate in each pocket.",
  rent: "1, 2 and 3 BHK for rent, with the asking rents by size and the deposit.",
};

/** The flats for sale or for rent pages, as cards. */
function listingCards(intent: ListingIntent, except?: string): LinkCard[] {
  return FLAT_LISTINGS.filter((l) => l.intent === intent && l.area !== except).map((l) => ({
    kind: "area" as const,
    href: listingPath(l),
    title: `Flats for ${intent} in ${l.place}`,
    hook: LISTING_HOOKS[intent],
    englishOnly: true,
  }));
}

const LISTING_RECIPE: Record<ListingIntent, { services: string[]; tools: string[]; articles: string[] }> = {
  sale: {
    services: ["resale-flats", "new-project-bookings", "investment-advisory"],
    tools: ["stamp-duty-calculator-mumbai", "carpet-area-calculator", "home-loan-emi-calculator"],
    articles: ["flats-by-budget-borivali-kandivali-malad", "1-bhk-price-borivali-kandivali-malad", "buy-first-flat-in-mumbai", "stamp-duty-and-registration-charges-mumbai", "carpet-area-vs-built-up-area"],
  },
  rent: {
    services: ["rentals", "interiors"],
    tools: ["rent-agreement-stamp-duty-calculator-mumbai", "hra-calculator-rent-receipts", "rental-yield-calculator"],
    articles: ["rent-deposit-months-western-suburbs", "rent-or-buy-borivali-kandivali-malad", "leave-and-licence-agreement-mumbai"],
  },
};

export function interlinksForListing(area: string, intent: ListingIntent, locale: string): Interlinks {
  const r = LISTING_RECIPE[intent];
  const guide = areaCards().filter((c) => c.href === `/areas/${area}`);
  return {
    services: serviceCards(r.services, locale),
    tools: toolCards(r.tools),
    articles: articleCards(r.articles),
    areas: [...listingCards(intent, area), ...guide],
    projects: intent === "sale" ? projectCards(area) : [],
  };
}

function serviceCards(slugs: string[], locale: string): LinkCard[] {
  return uniq(slugs)
    .map((s) => ({ slug: s, svc: getRepoService(s, locale) }))
    .filter((x): x is { slug: string; svc: NonNullable<ReturnType<typeof getRepoService>> } => !!x.svc)
    .map(({ slug, svc }) => ({
      kind: "service" as const,
      href: `/services/${slug}`,
      title: svc.heroHeading,
      hook: SERVICE_HOOKS[slug] ?? svc.heroSubheading,
      englishOnly: false,
    }));
}

function articleCards(slugs: string[]): LinkCard[] {
  const all = getAllPosts();
  return uniq(slugs)
    .map((s) => all.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map((p) => ({
      kind: "article" as const,
      href: `/blog/${p.slug}`,
      title: p.title,
      hook: p.answer ?? "",
      englishOnly: true,
    }));
}

export function interlinksForService(slug: string, locale: string): Interlinks {
  const r = SERVICE_MAP[slug] ?? { tools: [], articles: [], services: [] };
  // Resale and rentals point straight at the flats pages for each suburb,
  // which is what someone on those pages is looking for next.
  const listing: ListingIntent | null = slug === "resale-flats" ? "sale" : slug === "rentals" ? "rent" : null;
  return {
    tools: toolCards(r.tools),
    areas: listing ? listingCards(listing) : areaCards(),
    articles: articleCards(r.articles),
    services: serviceCards(r.services, locale),
  };
}

/**
 * The schools guide for each suburb (8 December 2026). Families choose the
 * school first and the flat second, and "schools in <suburb>" is searched
 * more than any flat search in these suburbs, so each area page leads its
 * reading list with its own suburb's guide rather than all three.
 */
const AREA_SCHOOLS: Record<string, string> = {
  "borivali-west": "schools-in-borivali-west",
  kandivali: "schools-in-kandivali-west",
  malad: "schools-in-malad-west",
};

export function interlinksForArea(slug: string, locale: string): Interlinks {
  const schools = AREA_SCHOOLS[slug];
  return {
    services: serviceCards(AREA_RECIPE.services, locale),
    tools: toolCards(AREA_RECIPE.tools),
    articles: articleCards([...(schools ? [schools] : []), ...AREA_RECIPE.articles]),
    areas: areaCards(slug),
    projects: projectCards(slug),
  };
}

/**
 * A project page points at its suburb's guide and flats for sale page, the two
 * calculators a buyer of a new flat needs, and the new project booking service.
 */
/** Guides in the /guides series, as article cards. Only those whose file exists. */
function guideCards(slugs: string[]): LinkCard[] {
  return slugs
    .map((s) => getGuide(s))
    .filter((g): g is NonNullable<typeof g> => !!g)
    .map((g) => ({
      kind: "article" as const,
      href: `/guides/${g.slug}`,
      title: g.title,
      hook: g.answer ?? "",
      englishOnly: true,
    }));
}

export function interlinksForProject(slug: string, locale: string): Interlinks {
  const area = getProjectLink(slug)?.area;
  const guide = area ? areaCards().filter((c) => c.href === `/areas/${area}`) : [];
  const forSale = area ? listingCards("sale").filter((c) => c.href.startsWith(`/areas/${area}/`)) : [];
  return {
    tools: toolCards(["stamp-duty-calculator-mumbai", "home-loan-emi-calculator"]),
    areas: [...guide, ...forSale],
    // The Borivali West launches get the new projects guide first (16 Nov 2026).
    articles: [
      ...(area === "borivali-west" ? guideCards(["new-projects-borivali-west"]) : []),
      ...articleCards(["buy-first-flat-in-mumbai", "under-construction-vs-ready-to-move-flat", "stamp-duty-and-registration-charges-mumbai"]),
    ],
    services: serviceCards(["new-project-bookings"], locale),
  };
}

export function interlinksForTool(slug: string, locale: string): Interlinks {
  const r = TOOL_MAP[slug] ?? { services: [], articles: [] };
  return {
    services: serviceCards(r.services, locale),
    areas: areaCards(),
    articles: articleCards(r.articles),
    tools: [],
  };
}

/**
 * Buyer articles whose reader is choosing a flat: their suburb cards point
 * at the flats for sale pages, which is the next step for that reader, not
 * the area guides.
 */
const BUYER_ARTICLES = new Set([
  "1-bhk-price-borivali-kandivali-malad",
  "buy-first-flat-in-mumbai",
  "buy-flat-in-mumbai-from-abroad",
  "can-nri-buy-property-in-india",
  "carpet-area-vs-built-up-area",
  "rent-or-buy-borivali-kandivali-malad",
  "under-construction-vs-ready-to-move-flat",
]);

/**
 * Which flats pages an article's suburb cards point at. Readers of buying,
 * paperwork, MHADA and investing posts are often about to buy or sell, so
 * they see the flats for sale pages; renting readers see the flats for rent
 * pages. Interiors readers keep the area guides.
 */
const SALE_CATEGORIES = new Set(["Buying", "Paperwork", "MHADA", "Investing"]);

function listingIntentForArticle(post: { slug: string; category?: string }): LinkCard[] {
  if (BUYER_ARTICLES.has(post.slug) || SALE_CATEGORIES.has(post.category ?? "")) return listingCards("sale");
  if (post.category === "Renting") return listingCards("rent");
  return areaCards();
}

export function interlinksForArticle(post: { slug: string; category?: string }, locale: string): Interlinks {
  const r = CATEGORY_MAP[post.category ?? ""] ?? { services: [], tools: [] };
  const own = ARTICLE_TOOL[post.slug];
  return {
    services: serviceCards(r.services, locale),
    tools: toolCards([...(own ? [own] : []), ...r.tools]).slice(0, 2),
    areas: listingIntentForArticle(post),
    articles: [],
  };
}
