/**
 * 1, 2 and 3 BHK flats for sale, one page per size per suburb:
 * /areas/{area}/{n}-bhk-flats-for-sale. Batch 3 of the buying and selling
 * leads work (17 November 2026).
 *
 * WHY THESE PAGES. "3 bhk flat in borivali west" runs about 260 searches a
 * month in Mumbai, "1 bhk flat in kandivali west" and "3 bhk flat in kandivali
 * west" about 170 each, and all nine size and suburb pairs together about
 * 1,200 (DataForSEO, 17 November 2026). The results are portal listing pages.
 * The flats for sale page answers all three sizes at once; a buyer who typed
 * one size wants that size, pocket by pocket, and a shortlist for it.
 *
 * NOTHING NEW IS STATED HERE. Every figure is derived from the sourced data
 * in flats.ts (pocket rates, size bands, rents) or from the stamp duty rules
 * the site already publishes, so a correction there corrects these pages too.
 */

import { BHK_SIZES, FLAT_LISTINGS, bhkBudget, listingPath, type EstimatorPocket, type FlatListing } from "@/lib/flats";

export type BhkSize = "1 BHK" | "2 BHK" | "3 BHK";

export type BhkPage = {
  area: string;
  place: string;
  size: BhkSize;
  /** "2-bhk-flats-for-sale" */
  segment: string;
  path: string;
  salePath: string;
  rentPath: string | null;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** 40 to 60 words, the same sentence the flats for sale page gives for this size. */
  answer: string;
  intro: string;
  /** The headline asking figure, for example "about ₹2.15 crore". */
  quickFigure: string;
  quickBasis: string;
  quickNote: string;
  sizeLabel: string;
  sizeLow: number;
  sizeHigh: number;
  /** The published band for this size, with its source. */
  band: { figure: string | null; note?: string };
  suits: string;
  check: string;
  checks: string[];
  /** Each pocket's asking budget for this size. */
  pocketRows: { label: string; rate: string; note: string; budget: string }[];
  /** Stamp duty and registration on the headline figure. */
  cashOnTop: { priceLow: number; priceHigh: number; dutyLow: number; dutyHigh: number; registration: number };
  rentLine: string | null;
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  updatedOn: string;
};

export const BHK_LIST: BhkSize[] = ["1 BHK", "2 BHK", "3 BHK"];

export function bhkSegment(size: BhkSize): string {
  return `${size[0]}-bhk-flats-for-sale`;
}

/** Stamp duty for most buyers (a man alone, or a couple jointly), metro cess included. */
const DUTY_PCT = 6;
/** Registration is 1 percent, capped at 30,000 rupees. */
const REG_CAP = 30_000;

export function lakhOrCrore(n: number): string {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} crore`;
  return `₹${(n / 1e5).toFixed(1)} lakh`;
}

function rateText(p: EstimatorPocket): string {
  const lo = p.low.toLocaleString("en-IN");
  return p.low === p.high ? `₹${lo}` : `₹${lo} to ₹${p.high.toLocaleString("en-IN")}`;
}

function build(sale: FlatListing, size: BhkSize): BhkPage {
  const rent = FLAT_LISTINGS.find((x) => x.area === sale.area && x.intent === "rent");
  const dims = BHK_SIZES.find((s) => s.size === size)!;
  const n = size[0];
  const segment = bhkSegment(size);
  const path = `/areas/${sale.area}/${segment}`;
  const pockets = sale.pockets ?? [];
  const avg = pockets[0];
  const quick = sale.quick.find((q) => q.size === size)!;
  const sizeEntry = sale.sizes.find((s) => s.size === size)!;

  const priceLow = avg.low * dims.low;
  const priceHigh = avg.high * dims.high;
  const cashOnTop = {
    priceLow,
    priceHigh,
    dutyLow: Math.round((priceLow * DUTY_PCT) / 100),
    dutyHigh: Math.round((priceHigh * DUTY_PCT) / 100),
    registration: REG_CAP,
  };

  const costFaq = sale.bhkCostFaqs!.find((f) => f.size === size)!;
  const rentFaq = rent?.faqs.find((f) => f.q.startsWith(`What is the rent of a ${size}`));

  const dutyText =
    cashOnTop.dutyLow === cashOnTop.dutyHigh
      ? `about ${lakhOrCrore(cashOnTop.dutyLow)}`
      : `about ${lakhOrCrore(cashOnTop.dutyLow)} to ${lakhOrCrore(cashOnTop.dutyHigh)}`;

  const lowest = [...pockets.slice(1)].sort((a, b) => a.low - b.low)[0];
  const highest = [...pockets.slice(1)].sort((a, b) => b.high - a.high)[0];

  const budgetIn = (p: EstimatorPocket) => {
    const lo = lakhOrCrore(p.low * dims.low);
    const hi = lakhOrCrore(p.high * dims.high);
    return lo === hi ? lo : `${lo} to ${hi}`;
  };
  const the = (label: string) => (/(stretch|belt)/i.test(label) ? `the ${label}` : label);
  const rupees = (v: string) => (/^\d/.test(v) ? `₹${v}` : v);
  const lowerFirst = (t: string) => (/^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);
  const KEYS = ["mhada", "carpet area", "occupancy certificate", "maintenance", "rules on letting", "realistic"];
  const others = sale.checks
    .filter((c) => !KEYS.some((k) => c.toLowerCase().includes(k) && sizeEntry.check.toLowerCase().includes(k)))
    .map(lowerFirst)
    .slice(0, 3);
  const othersText = others.length > 1 ? `${others.slice(0, -1).join("; ")}; and ${others[others.length - 1]}` : others.join("");

  const faqs: { q: string; a: string }[] = [
    { q: costFaq.q, a: costFaq.a },
    {
      q: `What extra cash does a ${size} in ${sale.place} need?`,
      a: `Plan for ${dutyText} in stamp duty at 6 percent, plus registration capped at 30,000 rupees, on the average asking figure of ${quick.figure}. That is for a man buying alone or a couple buying jointly; where the only buyers are women the duty is 5 percent. A home loan does not cover either, so both come from your own cash with the down payment.`,
    },
    {
      q: `How big is a ${size} flat in ${sale.place}?`,
      a: `A ${size} in ${sale.place} is ${dims.label} of carpet in the prices we quote. ${
        size === "1 BHK"
          ? "That is the 1 BHK carpet size our resale service quotes."
          : `That is the ${size} size in the new projects on this site.`
      } Older buildings and newer towers differ, so each price should be worked out on the carpet area printed on the listing.`,
    },
    {
      q: `What does a ${size} cost across ${sale.place}'s pockets?`,
      a: `In ${the(lowest.label)}, at ${rateText(lowest)} per sq ft, a ${size} of ${dims.label} asks about ${budgetIn(lowest)}. In ${the(highest.label)}, at ${rateText(highest)}, it asks about ${budgetIn(highest)}. At the suburb average of ${rateText(avg)}, it asks ${quick.figure}. These are asking figures, not prices paid.`,
    },
    {
      q: `Who is a ${size} in ${sale.place} right for?`,
      a: `A ${size} in ${sale.place} suits ${lowerFirst(sizeEntry.suits)} The published band for a ${size} runs ${rupees(sizeEntry.figure ?? "")}${sizeEntry.figureNote ? ` (${sizeEntry.figureNote.replace(/^About /, "about ")})` : ""}, so the pocket you choose matters as much as the size.`,
    },
    {
      q: `What do I check before buying a ${size} in ${sale.place}?`,
      a: `A few checks matter before buying a ${size} in ${sale.place}. ${sizeEntry.check} Every purchase here also needs these checked: ${othersText}.`,
    },
  ];

  const intro = `${sizeEntry.suits} Below is what a ${size} asks in each pocket of ${sale.place}, from ${lowest.label} at the low end to ${highest.label} at the top, with the source and month on every row. Tell us your budget and we send the ${size} flats that fit, usually the same day.`;

  const metaDescription = trimTo(
    `${size} flats for sale in ${sale.place} ask ${quick.figure.replace(/^about /, "about ")} for ${dims.label}. Prices by pocket, checked ${sale.updatedOn.replace(/^\d+ /, "")}, and a same day shortlist.`,
    150,
  );

  return {
    area: sale.area,
    place: sale.place,
    size,
    segment,
    path,
    salePath: listingPath(sale),
    rentPath: rent ? listingPath(rent) : null,
    h1: `${size} flats for sale in ${sale.place}`,
    metaTitle: `${n} BHK flats in ${sale.place}: prices 2026`,
    metaDescription,
    // The answer box wants 40 to 60 words. The shared FAQ is shorter for one
    // size, so the page's own promise completes it.
    answer:
      costFaq.a.split(/\s+/).length < 40
        ? `${costFaq.a} Tell us your budget and we send the ${size} flats that fit, usually the same day.`
        : costFaq.a,
    intro,
    quickFigure: quick.figure,
    quickBasis: quick.basis ?? dims.label,
    quickNote: sale.quickNote,
    sizeLabel: dims.label,
    sizeLow: dims.low,
    sizeHigh: dims.high,
    band: { figure: sizeEntry.figure, note: sizeEntry.figureNote },
    suits: sizeEntry.suits,
    check: sizeEntry.check,
    checks: sale.checks,
    pocketRows: pockets.map((p) => ({
      label: p.label,
      rate: rateText(p),
      note: p.note,
      budget: bhkBudget(p.low, p.high, dims.low, dims.high),
    })),
    cashOnTop,
    rentLine: rentFaq ? rentFaq.a : null,
    faqs,
    sources: [...sale.sources, ...(rent ? rent.sources.filter((s) => !sale.sources.some((x) => x.url === s.url)) : [])],
    updatedOn: sale.updatedOn,
  };
}

function trimTo(s: string, max: number): string {
  if (s.length <= max) return s;
  return s.replace(", and a same day shortlist.", ".").slice(0, max);
}

export const BHK_PAGES: BhkPage[] = FLAT_LISTINGS.filter((l) => l.intent === "sale" && l.pockets && l.pockets.length > 1).flatMap(
  (l) => BHK_LIST.map((size) => build(l, size)),
);

export function getBhkPage(area: string, segment: string): BhkPage | undefined {
  return BHK_PAGES.find((p) => p.area === area && p.segment === segment);
}

export function bhkPagesFor(area: string): BhkPage[] {
  return BHK_PAGES.filter((p) => p.area === area);
}

export function bhkPagePath(area: string, size: BhkSize): string {
  return `/areas/${area}/${bhkSegment(size)}`;
}
