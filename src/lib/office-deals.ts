// Deals closed by our office, supplied by the owner on 8 December 2026.
// Prices are the final agreed price, each flat with one parking.
// No dates, buildings, societies or client names are published: the set is
// labelled only by the period it covers.

export const OFFICE_DEALS_PERIOD = "June to December 2026";

export type OfficeDeal = {
  area: "borivali-west" | "kandivali" | "malad";
  pocket: string;
  pocketSlug: string;
  bhk: 2 | 3;
  sqft: number;
  priceLakh: number;
  parking: 1;
};

export const OFFICE_DEALS: OfficeDeal[] = [
  { area: "borivali-west", pocket: "Yogi Nagar", pocketSlug: "yogi-nagar", bhk: 2, sqft: 723, priceLakh: 222, parking: 1 },
  { area: "borivali-west", pocket: "Yogi Nagar", pocketSlug: "yogi-nagar", bhk: 3, sqft: 1400, priceLakh: 360, parking: 1 },
  { area: "borivali-west", pocket: "I.C. Colony", pocketSlug: "ic-colony", bhk: 2, sqft: 600, priceLakh: 170, parking: 1 },
  { area: "borivali-west", pocket: "I.C. Colony", pocketSlug: "ic-colony", bhk: 3, sqft: 900, priceLakh: 280, parking: 1 },
  { area: "borivali-west", pocket: "MHB Colony", pocketSlug: "mhb-colony", bhk: 2, sqft: 680, priceLakh: 225, parking: 1 },
  { area: "borivali-west", pocket: "MHB Colony", pocketSlug: "mhb-colony", bhk: 3, sqft: 930, priceLakh: 275, parking: 1 },
  { area: "kandivali", pocket: "Thakur Village", pocketSlug: "thakur-village", bhk: 2, sqft: 655, priceLakh: 160, parking: 1 },
  { area: "kandivali", pocket: "Thakur Village", pocketSlug: "thakur-village", bhk: 3, sqft: 950, priceLakh: 225, parking: 1 },
  { area: "kandivali", pocket: "Charkop", pocketSlug: "charkop", bhk: 2, sqft: 640, priceLakh: 175, parking: 1 },
  { area: "kandivali", pocket: "Charkop", pocketSlug: "charkop", bhk: 3, sqft: 922, priceLakh: 270, parking: 1 },
  { area: "malad", pocket: "Evershine Nagar", pocketSlug: "evershine-nagar", bhk: 2, sqft: 745, priceLakh: 230, parking: 1 },
  { area: "malad", pocket: "Evershine Nagar", pocketSlug: "evershine-nagar", bhk: 3, sqft: 1259, priceLakh: 350, parking: 1 },
  { area: "malad", pocket: "Orlem", pocketSlug: "orlem", bhk: 2, sqft: 660, priceLakh: 200, parking: 1 },
  { area: "malad", pocket: "Orlem", pocketSlug: "orlem", bhk: 3, sqft: 900, priceLakh: 280, parking: 1 },
];

// Current asking rates per sq ft the office quotes, December 2026.
export const POCKET_ASKING_RATES: Record<string, { from: number; to?: number; negotiable?: boolean }> = {
  "yogi-nagar": { from: 35000, negotiable: true },
  "ic-colony": { from: 32000, negotiable: true },
  "mhb-colony": { from: 30000, to: 32000 },
  "thakur-village": { from: 28000 },
  charkop: { from: 30000 },
  "evershine-nagar": { from: 36000 },
  orlem: { from: 30000 },
};

export function perSqft(d: OfficeDeal): number {
  return Math.round((d.priceLakh * 100000) / d.sqft);
}

export function formatPrice(lakh: number): string {
  const cr = lakh / 100;
  return `${Number.isInteger(cr) ? cr : cr.toFixed(2).replace(/0$/, "")} crore`;
}

export function dealsForArea(area: string): OfficeDeal[] {
  return OFFICE_DEALS.filter((d) => d.area === area);
}

export function dealsForPocket(pocketSlug: string): OfficeDeal[] {
  return OFFICE_DEALS.filter((d) => d.pocketSlug === pocketSlug);
}

/** Area shown as "about N sq ft", rounded to the nearest 10 so a flat is harder to identify. */
export function roundedSqft(d: OfficeDeal): number {
  return Math.round(d.sqft / 10) * 10;
}

/** Price per sq ft shown as "about", rounded to the nearest 100. */
export function roundedPerSqft(d: OfficeDeal): number {
  return Math.round(perSqft(d) / 100) * 100;
}

/** "₹2.22 crore", always two decimals, like the rest of the site. */
export function formatCrore(lakh: number): string {
  return `₹${(lakh / 100).toFixed(2)} crore`;
}

/** The pocket guide under /blog for each pocket. */
export const POCKET_GUIDE_SLUGS: Record<string, string> = {
  "yogi-nagar": "yogi-nagar-borivali-west",
  "ic-colony": "ic-colony-borivali-west",
  "mhb-colony": "mhb-colony-borivali-west",
  "thakur-village": "thakur-village-kandivali-east",
  charkop: "charkop-kandivali-west",
  "evershine-nagar": "evershine-nagar-malad-west",
  orlem: "orlem-malad-west",
};

export function askingRateText(pocketSlug: string): string {
  const r = POCKET_ASKING_RATES[pocketSlug];
  if (!r) return "";
  const n = (x: number) => x.toLocaleString("en-IN");
  const base = r.to ? `₹${n(r.from)} to ₹${n(r.to)}` : `from ₹${n(r.from)}`;
  return r.negotiable ? `${base} per sq ft, negotiable` : `${base} per sq ft`;
}

/** The wording that must sit beside every figure. Shared so every page says the same. */
export const DEALS_NOTE =
  "These are final agreed prices, each including one parking. Every flat differs: the amenities in the building, where it sits in the pocket, its facing (east, west and so on), the floor and the age of the building all move the price. They are a record of what closed, not a quote or a promise.";

export const DEALS_ASKING_NOTE =
  "Asking rates are where talks start, so agreed prices per sq ft often sit below them. A flat with a strong building or position can close at or above a starting rate. Portals and agreements measure area in different ways, so compare the flat prices, not the per foot figures.";

export const DEALS_SOURCE_NOTE =
  "Where these figures come from: our own office's deal records, June to December 2026, shared with the owners' details removed and refreshed as more deals close.";
