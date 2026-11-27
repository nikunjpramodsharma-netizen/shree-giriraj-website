/**
 * Flats by size, for sale and for rent, in the three West side markets.
 *
 * WHY THESE PAGES EXIST
 *
 * The DataForSEO audit of 19 September 2026 found that people in this market
 * search by flat size and suburb ("2 bhk in borivali west" 480 a month,
 * "1 bhk in borivali west" 390, "rental flats in malad west" 390, "1 bhk
 * kandivali west" 320) far more than by any phrase the service pages used,
 * over 20,000 searches a month across the three suburbs, and that no page on
 * the site answered them. These six pages do. The audit of 16 November 2026
 * added the Mumbai volumes the sale pages now lead with: "3 bhk flat in
 * borivali west" 260, "flats for sale in kandivali west" 210, "1 bhk flat in
 * kandivali" 170, "flats for sale in borivali west" 140, "2 bhk flat in
 * kandivali west" 140, "flats for sale in malad west" 110.
 *
 * WHY SIX AND NOT THIRTY SIX
 *
 * One page per suburb per intent, each covering 1, 2 and 3 BHK. A page per
 * size per side would be thin and near identical, which is what Google calls
 * a doorway page. Six pages with real, different content are worth more.
 *
 * THE FIGURES (read again 16 November 2026)
 *
 * Every rate is a portal's published asking rate, with the portal and month
 * named next to it. Square Yards' Borivali West page (September 2026) and
 * Kandivali West page (October 2026) were read on 16 November 2026, as were
 * its Malad West overview (28,250) and its Kandivali East page, which lists
 * Malad West at 30,800 for September 2026. NoBroker's Borivali West rates
 * page, published 25 May 2026, was still live with the same pocket figures
 * and the 1, 2 and 3 BHK price bands quoted here. Mahavir Nagar and
 * Dahanukarwadi are Square Yards figures read in September 2026 for the area
 * guide. Nothing is estimated beyond one multiplication: a rate times a size.
 *
 * THE SIZES
 *
 * 1 BHK: 400 to 450 sq ft carpet, the size the resale flats service page and
 * the 1 BHK price article already use. 2 BHK about 700 sq ft and 3 BHK about
 * 950 sq ft, the sizes of 2 and 3 BHK homes in the new projects on this site.
 * Portals do not always quote on the same area basis, so the pages say so.
 */

export type ListingIntent = "sale" | "rent";

export type FlatSize = {
  size: "1 BHK" | "2 BHK" | "3 BHK";
  /** The sourced figure, written out, or null where none is published. */
  figure: string | null;
  /** Qualifies the figure: which side, which source. */
  figureNote?: string;
  suits: string;
  check: string;
};

export type EstimatorPocket = { label: string; low: number; high: number; note: string };

export type FlatListing = {
  area: string;
  intent: ListingIntent;
  place: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  answer: string;
  intro: string;
  /** The day the figures on the page were last read against their sources. */
  updatedOn: string;
  /** The figure for each size, shown in the first lines of the page. */
  quick: { size: string; figure: string; basis?: string }[];
  /** What the quick figures are, with the source and date. */
  quickNote: string;
  image: { src: string; alt: string };
  sizes: FlatSize[];
  figuresNote: string;
  /** For sale pages: asking rates by pocket, fed to the estimator and the BHK table. */
  pockets?: EstimatorPocket[];
  checks: string[];
  faqs: { q: string; a: string }[];
  /** Sale pages only: the cost of each size, which the size pages own and the sale page does not show. */
  bhkCostFaqs?: { size: "1 BHK" | "2 BHK" | "3 BHK"; q: string; a: string }[];
  waMessage: string;
  sources: { label: string; url: string }[];
};

/** The sizes the BHK by pocket table multiplies the rates by. */
export const BHK_SIZES: { size: "1 BHK" | "2 BHK" | "3 BHK"; low: number; high: number; label: string }[] = [
  { size: "1 BHK", low: 400, high: 450, label: "400 to 450 sq ft" },
  { size: "2 BHK", low: 700, high: 700, label: "about 700 sq ft" },
  { size: "3 BHK", low: 950, high: 950, label: "about 950 sq ft" },
];

function money(rupees: number): string {
  if (rupees >= 1e7) return `₹${(rupees / 1e7).toFixed(2)} Cr`;
  return `₹${Math.round(rupees / 1e5)} L`;
}

/** A rate range times a size range, written the way the page shows prices. */
export function bhkBudget(rateLow: number, rateHigh: number, sizeLow: number, sizeHigh: number): string {
  const lo = money(rateLow * sizeLow);
  const hi = money(rateHigh * sizeHigh);
  return lo === hi ? lo : `${lo} to ${hi}`;
}

const UPDATED = "16 November 2026";

const BORIVALI_SOURCES = [
  { label: "Square Yards, Borivali West property rates: average asking rate 30,750 rupees per sq ft and average rents by size, September 2026 (read 16 November 2026)", url: "https://www.squareyards.com/property-rates/borivali-west-mumbai" },
  { label: "NoBroker, property rates in Borivali West by pocket and 1, 2 and 3 BHK price bands, published 25 May 2026 (still live 16 November 2026)", url: "https://www.nobroker.in/blog/property-rates-in-borivali-west" },
];
const KANDIVALI_SOURCES = [
  { label: "Square Yards, Kandivali West property rates: average 26,800 rupees per sq ft (27,200 for apartments), Charkop sectors and average rents by size, October 2026 (read 16 November 2026)", url: "https://www.squareyards.com/property-rates/kandivali-west-mumbai" },
  { label: "NoBroker, Kandivali West locality report, rents, 2026", url: "https://www.nobroker.in/locality-iq/kandivali-west-mumbai-liqlt" },
];
const MALAD_SOURCES = [
  { label: "Square Yards, Malad West overview: average sale price 28,250 rupees per sq ft and average rent 93 rupees per sq ft a month (read 16 November 2026)", url: "https://www.squareyards.com/malad-west-in-mumbai-overview-924" },
  { label: "Square Yards, Kandivali East property rates page, which lists Malad West at 30,800 and Malad East at 30,400 rupees per sq ft, September 2026", url: "https://www.squareyards.com/property-rates/kandivali-east-mumbai" },
  { label: "Broker Network, Malad West property rates and locality guide: new and resale rates per sq ft, 2 and 3 BHK rents, July 2026 (read 16 November 2026)", url: "https://brokernetwork.in/malad-west-mumbai-property-rates-locality-guide-pros-cons-2026/" },
  { label: "NoBroker, Malad East locality report, April 2026", url: "https://www.nobroker.in/locality-iq/malad-east-malad-mumbai-liqlt" },
];

export const FLAT_LISTINGS: FlatListing[] = [
  {
    area: "borivali-west",
    intent: "sale",
    place: "Borivali West",
    metaTitle: "Flats for sale in Borivali West: 1, 2, 3 BHK",
    metaDescription:
      "Flats for sale in Borivali West: 1, 2 and 3 BHK prices by pocket, checked November 2026. Send size and budget on WhatsApp for a same day shortlist.",
    h1: "Flats for sale in Borivali West: 1, 2 and 3 BHK",
    answer:
      "A 2 BHK of about 700 sq ft in Borivali West asks about ₹2.15 crore, and a 3 BHK of about 950 sq ft about ₹2.92 crore. A 1 BHK of 400 to 450 sq ft asks ₹1.23 to ₹1.38 crore. That is Square Yards' September 2026 average of 30,750 rupees per sq ft. Chikoowadi and Gorai ask less.",
    intro:
      "We have sold flats in Borivali West since 1996, from our office in Chikoowadi since 2005. Every flat we send comes with what the society is like to live in.",
    updatedOn: UPDATED,
    quick: [
      { size: "1 BHK", figure: "₹1.23 to ₹1.38 crore", basis: "400 to 450 sq ft" },
      { size: "2 BHK", figure: "about ₹2.15 crore", basis: "about 700 sq ft" },
      { size: "3 BHK", figure: "about ₹2.92 crore", basis: "about 950 sq ft" },
    ],
    quickNote: "Asking figures, not prices paid. Each is Square Yards' Borivali West average of 30,750 rupees per sq ft (September 2026) times the size shown.",
    image: {
      src: "/premium/flats/borivali-west-towers.jpg",
      alt: "A residential tower rising above tree covered Borivali West, with the creek and the pagoda on the horizon",
    },
    sizes: [
      {
        size: "1 BHK",
        figure: "74.6 lakh to ₹1.85 crore",
        figureNote: "NoBroker, May 2026: Gorai 1 and 2 at the low end, premium societies at the top",
        suits: "First homes, single buyers, and buyers who may let the flat out later.",
        check: "The society's no objection for a sale. And whether the building is heading for redevelopment, because that changes what the flat is worth.",
      },
      {
        size: "2 BHK",
        figure: "1.50 crore to ₹2.72 crore",
        figureNote: "NoBroker, May 2026: Shimpoli and Gorai from ₹1.50 crore, high end societies to ₹2.72 crore",
        suits: "The usual family size. Yogi Nagar and Shimpoli ask the most; in I.C. Colony the rate varies most with the age of the building.",
        check: "Carpet area as RERA defines it against the area on the listing, and the parking the society will allot in writing.",
      },
      {
        size: "3 BHK",
        figure: "2.29 crore to ₹4.04 crore",
        figureNote: "NoBroker, May 2026: Gorai and Eksar Road from ₹2.29 crore, luxury towers to ₹4.04 crore",
        suits: "Larger families and buyers upgrading within Borivali, often in the newer buildings on the Link Road side.",
        check: "Water pressure on the upper floors in the morning and the monthly maintenance, which rises with the amenities.",
      },
    ],
    figuresNote: "Price bands by size from NoBroker's Borivali West rates page, published 25 May 2026 and still live on 16 November 2026. Asking is not the registered price.",
    pockets: [
      { label: "Borivali West average", low: 30750, high: 30750, note: "Square Yards, September 2026" },
      { label: "Yogi Nagar", low: 27000, high: 33800, note: "NoBroker, May 2026" },
      { label: "Shimpoli", low: 27500, high: 30500, note: "NoBroker, May 2026" },
      { label: "Chikoowadi", low: 25000, high: 26000, note: "NoBroker, May 2026" },
      { label: "I.C. Colony", low: 19000, high: 31500, note: "NoBroker, May 2026, by building age" },
      { label: "Eksar Road", low: 13000, high: 26000, note: "NoBroker, May 2026" },
      { label: "Gorai stretch", low: 10900, high: 23200, note: "NoBroker, May 2026" },
    ],
    checks: [
      "The title chain and the Index 2 of every earlier sale",
      "The society's no objection and its dues, before a price is agreed",
      "Carpet area as RERA defines it",
      "Where any redevelopment has really reached",
      "The occupancy certificate, for anything built in the last twenty years",
    ],
    bhkCostFaqs: [
      {
        size: "1 BHK",
        q: "How much does a 1 BHK flat cost in Borivali West?",
        a: "A 1 BHK of 400 to 450 sq ft in Borivali West asks about ₹1.23 to ₹1.38 crore at the September 2026 average. NoBroker's May 2026 band starts at ₹74.6 lakh in Gorai 1 and 2. Our 1 BHK price guide adds the down payment, the EMI and the income a bank looks for.",
      },
      {
        size: "2 BHK",
        q: "How much does a 2 BHK flat cost in Borivali West?",
        a: "A 2 BHK of about 700 sq ft in Borivali West asks about ₹2.15 crore at the September 2026 average of 30,750 rupees per sq ft. In Chikoowadi, at 25,000 to 26,000 per sq ft, the same flat asks about ₹1.75 to ₹1.82 crore. NoBroker's May 2026 bands run from ₹1.50 crore to ₹2.72 crore.",
      },
      {
        size: "3 BHK",
        q: "How much does a 3 BHK flat cost in Borivali West?",
        a: "A 3 BHK of about 950 sq ft in Borivali West asks about ₹2.92 crore at Square Yards' September 2026 average of 30,750 rupees per sq ft. NoBroker's May 2026 bands run from ₹2.29 crore in Gorai and Eksar Road to ₹4.04 crore in luxury towers. Stamp duty and registration come on top.",
      },
    ],
    faqs: [
      {
        q: "Where can I find resale flats in Borivali West?",
        a: "Resale flats in Borivali West sit in its established societies. Chikoowadi and I.C. Colony have the older ones, asking 25,000 to 26,000 and 19,000 to 31,500 rupees per sq ft on NoBroker's May 2026 figures, while Shimpoli and Yogi Nagar have the newer towers near the metro. The station belt of L.T. Road and Chandavarkar Road suits buyers who commute by train.",
      },
      {
        q: "Can I buy a resale flat in an older Borivali West society safely?",
        a: "Yes, and many good value flats in Borivali West are older society resales. What makes it safe is reading the title chain and the Index 2 of every earlier sale, the society's no objection and its dues, carpet area as RERA defines it, and where any redevelopment has really reached. For anything built in the last twenty years, add the occupancy certificate.",
      },
      {
        q: "Do older buildings cost less than new towers in Borivali West?",
        a: "Yes, older ready buildings in Borivali West generally ask below Square Yards' average of 30,750 rupees per sq ft (September 2026), and new towers ask above it. I.C. Colony shows the swing, from 19,000 to 31,500 on NoBroker's May 2026 figures, depending on the age of the building. So the price is set for the building, not the suburb.",
      },
      {
        q: "Is Chikoowadi a good pocket to buy a flat in?",
        a: "Yes, for buyers who want a quiet, established society. Chikoowadi has older cooperative societies beside newer towers, near the Shimpoli metro and a little further from the station. It asks 25,000 to 26,000 rupees per sq ft on NoBroker's May 2026 figures, so a 2 BHK of about 700 sq ft asks about ₹1.75 to ₹1.82 crore. It is our own pocket, and the one we know best.",
      },
      {
        q: "Should I buy near the metro or near the station in Borivali West?",
        a: "Choose the station belt of L.T. Road and Chandavarkar Road if you commute by train and want the market and the shopping lanes close. Choose Shimpoli or Yogi Nagar, near the metro, if you want newer towers. They ask the most in the West, at 27,500 to 30,500 and 27,000 to 33,800 rupees per sq ft on NoBroker's May 2026 figures.",
      },
      {
        q: "How quickly will I get a shortlist of Borivali West flats?",
        a: "Usually the same day. Send the size, the budget and the pocket, whether Chikoowadi, Shimpoli, Yogi Nagar or I.C. Colony, on WhatsApp. We reply with the Borivali West flats that fit, each with its asking price and a word on the society, and line up the viewings for one visit.",
      },
    ],
    waMessage: "Hi Shree Giriraj, I am looking to buy a ___ BHK in Borivali West. My budget is about ___. Can you send me what fits?",
    sources: BORIVALI_SOURCES,
  },
  {
    area: "borivali-west",
    intent: "rent",
    place: "Borivali West",
    metaTitle: "Flats for rent in Borivali West: 1, 2, 3 BHK",
    metaDescription:
      "Flats for rent in Borivali West: 1, 2 and 3 BHK rents checked November 2026, with deposits. WhatsApp your size and budget for flats that fit today.",
    h1: "Flats for rent in Borivali West: 1, 2 and 3 BHK",
    answer:
      "A 1 BHK in Borivali West rents for about ₹32,800 a month on average, a 2 BHK ₹49,600 and a 3 BHK ₹73,850, on Square Yards' September 2026 figures. NoBroker's 2026 asking ranges run from ₹22,000 for a 1 BHK to ₹1 lakh for a 3 BHK. Deposits in newer societies run two to three months.",
    intro:
      "We have let flats in Borivali West since 1996. We know which societies welcome tenants, what their rules are, and which owners keep their flats well. We shortlist around your commute, so you only visit flats that work for your day.",
    updatedOn: UPDATED,
    quick: [
      { size: "1 BHK", figure: "₹22,000 to ₹40,000 a month", basis: "average ₹32,800 (Square Yards, September 2026)" },
      { size: "2 BHK", figure: "₹35,000 to ₹65,000 a month", basis: "average ₹49,600" },
      { size: "3 BHK", figure: "₹55,000 to ₹1 lakh a month", basis: "average ₹73,850" },
    ],
    quickNote: "Ranges are NoBroker's 2026 asking rents for Borivali; averages are Square Yards, Borivali West, September 2026. Deposit: two to three months' rent in newer societies.",
    image: {
      src: "/premium/u/interior-05.jpg",
      alt: "A large white kitchen with an island and a marble floor",
    },
    sizes: [
      {
        size: "1 BHK",
        figure: "22,000 to 40,000 a month",
        figureNote: "Borivali, NoBroker 2026",
        suits: "Working professionals and couples who want the station or the metro within a walk.",
        check: "Whether the society allows the tenant profile you are, and the water timing.",
      },
      {
        size: "2 BHK",
        figure: "35,000 to 65,000 a month",
        figureNote: "Borivali, NoBroker 2026",
        suits: "Families, often moving for the schools.",
        check: "The society's move in rules and charges, and the parking that comes with the flat.",
      },
      {
        size: "3 BHK",
        figure: "55,000 to 1 lakh a month",
        figureNote: "Borivali, NoBroker 2026",
        suits: "Larger families and company leases, often in the newer buildings on the Link Road side.",
        check: "What is included in the rent, from the furniture to the club house, written into the agreement.",
      },
    ],
    figuresNote: "Asking rent ranges for Borivali as a whole, NoBroker 2026. Deposits run two to three months in newer societies.",
    checks: [
      "That the person letting the flat is the owner, or holds a registered power of attorney",
      "The society's rules for tenants, before you visit",
      "A registered leave and licence agreement",
      "Tenant police verification, filed with the agreement",
      "The deposit and the refund date, in writing",
    ],
    faqs: [
      {
        q: "What is the rent of a 1 BHK in Borivali West?",
        a: "A 1 BHK in Borivali West rents for about ₹32,800 a month on average, on Square Yards' September 2026 figures. NoBroker's 2026 asking range for Borivali is ₹22,000 to ₹40,000. Flats near the station or the metro cost more, and they suit working professionals and couples who want either within a walk.",
      },
      {
        q: "What is the rent of a 2 BHK in Borivali West?",
        a: "A 2 BHK in Borivali West rents for about ₹49,600 a month on average, on Square Yards' September 2026 figures. NoBroker's 2026 asking range is ₹35,000 to ₹65,000, with newer towers at the top. Families often rent a 2 BHK for the schools, so ask about the society's move in rules and charges and the parking that comes with the flat.",
      },
      {
        q: "What is the rent of a 3 BHK in Borivali West?",
        a: "A 3 BHK in Borivali West rents for about ₹73,850 a month on average, on Square Yards' September 2026 figures. NoBroker's 2026 asking range is ₹55,000 to ₹1 lakh. A 3 BHK suits larger families and company leases, often in the newer buildings on the Link Road side, and what is included in the rent, from the furniture to the club house, is written into the agreement.",
      },
      {
        q: "Which part of Borivali West is best for renting?",
        a: "It depends on how you travel. Near the station and Chandavarkar Road suits train commuters, and Shimpoli and the Link Road side suit those who use the metro or drive. Chikoowadi or I.C. Colony suit a quieter lane. Tell us where you work and we will narrow it down.",
      },
      {
        q: "Are Borivali West societies strict about tenants?",
        a: "Many are particular about registering tenants, so the society's answer matters more than the listing. Borivali is a family rental market where the rent is steady rather than spectacular and the tenant usually stays. We settle the society's rules before your first visit, so you only see buildings that will register you.",
      },
      {
        q: "How soon can I move into a rented flat in Borivali West?",
        a: "Often within a week of choosing the flat, once the leave and licence agreement is registered and the society has the paperwork it needs. The agreement, the police verification and the society's move in rules are lined up in parallel, so nothing waits on anything else.",
      },
    ],
    waMessage: "Hi Shree Giriraj, I am looking to rent a ___ BHK in Borivali West. My budget is about ___ a month and I work near ___. Can you help?",
    sources: BORIVALI_SOURCES,
  },
  {
    area: "kandivali",
    intent: "sale",
    place: "Kandivali West",
    metaTitle: "Flats for sale in Kandivali West, 1 to 3 BHK",
    metaDescription:
      "Flats for sale in Kandivali West: 1, 2 and 3 BHK prices from Mahavir Nagar to Charkop, checked November 2026. WhatsApp for a same day shortlist.",
    h1: "Flats for sale in Kandivali West: 1, 2 and 3 BHK",
    answer:
      "A 1 BHK of 400 to 450 sq ft in Kandivali West asks about ₹1.09 to ₹1.22 crore. A 2 BHK of about 700 sq ft asks about ₹1.90 crore, and a 3 BHK of about 950 sq ft about ₹2.58 crore. That is Square Yards' October 2026 apartment average of 27,200 rupees per sq ft. Mahavir Nagar asks more.",
    intro:
      "Kandivali West is a market we have worked since 1996, from the Gujarati heart of Mahavir Nagar to Charkop's MHADA sectors. Every building we send comes with an honest word on its society.",
    updatedOn: UPDATED,
    quick: [
      { size: "1 BHK", figure: "₹1.09 to ₹1.22 crore", basis: "400 to 450 sq ft" },
      { size: "2 BHK", figure: "about ₹1.90 crore", basis: "about 700 sq ft" },
      { size: "3 BHK", figure: "about ₹2.58 crore", basis: "about 950 sq ft" },
    ],
    quickNote: "Asking figures, not prices paid. Each is Square Yards' Kandivali West apartment average of 27,200 rupees per sq ft (October 2026) times the size shown.",
    image: {
      src: "/premium/towers-night-water.jpg",
      alt: "Residential towers lit at night, reflected in still water",
    },
    sizes: [
      {
        size: "1 BHK",
        figure: "1.04 crore to ₹1.64 crore",
        figureNote: "400 to 450 sq ft, from Charkop Sectors 2 and 4 to Mahavir Nagar, Square Yards rates",
        suits: "First buyers and investors. In Charkop's MHADA sectors, the Board's permissions are part of every purchase.",
        check: "For a MHADA flat, the transfer history and the Board's permissions, which we check before anything is signed.",
      },
      {
        size: "2 BHK",
        figure: "1.82 crore to ₹2.55 crore",
        figureNote: "About 700 sq ft, from Charkop Sectors 2 and 4 to Mahavir Nagar, Square Yards rates",
        suits: "Families who want Mahavir Nagar's schools and food lanes, or more space for the money in Dahanukarwadi.",
        check: "Carpet area as RERA defines it, and the floor, which moves the price more than the size does in a tall tower.",
      },
      {
        size: "3 BHK",
        figure: "2.47 crore to ₹3.46 crore",
        figureNote: "About 950 sq ft, from Charkop Sectors 2 and 4 to Mahavir Nagar, Square Yards rates",
        suits: "Upgrading families, mostly in the newer towers on the Link Road side.",
        check: "The occupancy certificate and the society's maintenance, before the price is agreed.",
      },
    ],
    figuresNote: "Pocket rates from Square Yards: Charkop October 2026, Mahavir Nagar and Dahanukarwadi read September 2026. Rate times size. Asking is not the registered price.",
    pockets: [
      { label: "Kandivali West average, apartments", low: 27200, high: 27200, note: "Square Yards, October 2026" },
      { label: "Mahavir Nagar", low: 36450, high: 36450, note: "Square Yards, read September 2026" },
      { label: "Dahanukarwadi", low: 27750, high: 27750, note: "Square Yards, read September 2026" },
      { label: "Charkop Sector 3", low: 27700, high: 27700, note: "Square Yards, October 2026" },
      { label: "Charkop Sectors 2 and 4", low: 25950, high: 26150, note: "Square Yards, October 2026" },
    ],
    checks: [
      "The title chain and the Index 2 of every earlier sale",
      "For MHADA layouts, the transfer and permissions history",
      "Carpet area as RERA defines it",
      "The occupancy certificate on newer towers",
      "Where any cluster redevelopment in Charkop has really reached",
    ],
    bhkCostFaqs: [
      {
        size: "1 BHK",
        q: "How much does a 1 BHK flat cost in Kandivali West?",
        a: "A 1 BHK of 400 to 450 sq ft in Kandivali West asks about ₹1.09 to ₹1.22 crore. That is Square Yards' October 2026 apartment average of 27,200 rupees per sq ft. In Charkop Sectors 2 and 4, at 25,950 to 26,150, it asks about ₹1.04 to ₹1.18 crore. A Charkop MHADA flat needs the Board's permissions, which we handle.",
      },
      {
        size: "2 BHK",
        q: "How much does a 2 BHK flat cost in Kandivali West?",
        a: "A 2 BHK of about 700 sq ft in Kandivali West asks about ₹1.90 crore at the October 2026 average of 27,200 rupees per sq ft. In Mahavir Nagar, near 36,450 per sq ft, it asks about ₹2.55 crore. In Charkop Sectors 2 and 4 it asks about ₹1.82 to ₹1.83 crore.",
      },
      {
        size: "3 BHK",
        q: "How much does a 3 BHK flat cost in Kandivali West?",
        a: "A 3 BHK of about 950 sq ft in Kandivali West asks about ₹2.58 crore at the October 2026 average of 27,200 rupees per sq ft. Mahavir Nagar takes the same flat to about ₹3.46 crore. Stamp duty and registration come on top.",
      },
    ],
    faqs: [
      {
        q: "Where can I find resale flats in Kandivali West?",
        a: "Kandivali West's resale flats sit in its settled family pockets. Mahavir Nagar asks near 36,450 rupees per sq ft, Dahanukarwadi about 27,750, and Charkop's MHADA sectors 25,950 to 27,700, on Square Yards' 2026 figures. The Link Road towers are the newer buildings, where the occupancy certificate and the maintenance are checked first.",
      },
      {
        q: "Can I buy a MHADA flat in Charkop?",
        a: "Yes, with the Board's permissions in order. Charkop is a MHADA layout dating from 1986, and a 1 BHK of 400 to 450 sq ft in Sectors 2 and 4 asks about ₹1.04 to ₹1.18 crore. We check the transfer history and the society's position before a token is paid, and handle the MHADA paperwork as part of the purchase.",
      },
      {
        q: "Which Kandivali West pocket gives more space for the money?",
        a: "Dahanukarwadi and Charkop give more space for the money, a short ride from Mahavir Nagar. On Square Yards' rates a 2 BHK of about 700 sq ft asks about ₹1.82 to ₹1.83 crore in Charkop Sectors 2 and 4, against about ₹2.55 crore in Mahavir Nagar, where the rate is near 36,450 rupees per sq ft.",
      },
      {
        q: "Does the floor change the price of a flat in Kandivali West?",
        a: "Yes. In a tall Kandivali West tower the floor band moves the price more than the carpet area does, so two flats of the same size can ask quite different amounts. Look at the view from your own floor, not the sample flat's, and check carpet area as RERA defines it against the area on the listing.",
      },
      {
        q: "What do I check before buying a Link Road tower in Kandivali West?",
        a: "Start with the occupancy certificate and the society's maintenance, before the price is agreed. Then check carpet area as RERA defines it, and the title chain and the Index 2 of every earlier sale. The Link Road towers are the newer buildings, where many upgrading families buy a 3 BHK.",
      },
      {
        q: "How quickly will I get a shortlist of Kandivali West flats?",
        a: "Usually the same day. Send the size, the budget and the pocket, whether Mahavir Nagar, Dahanukarwadi, Charkop or the Link Road towers, on WhatsApp. We reply with the Kandivali West flats that fit, each with its asking price and a word on the society, and line up the viewings for one visit.",
      },
    ],
    waMessage: "Hi Shree Giriraj, I am looking to buy a ___ BHK in Kandivali West. My budget is about ___. Can you send me what fits?",
    sources: KANDIVALI_SOURCES,
  },
  {
    area: "kandivali",
    intent: "rent",
    place: "Kandivali West",
    metaTitle: "Flats for rent in Kandivali West, 1 to 3 BHK",
    metaDescription:
      "Flats for rent in Kandivali West: 1, 2 and 3 BHK rents checked November 2026, with deposits. WhatsApp your size and budget for flats that fit today.",
    h1: "Flats for rent in Kandivali West: 1, 2 and 3 BHK",
    answer:
      "A 1 BHK in Kandivali West rents for about ₹35,200 a month on average, a 2 BHK ₹52,850 and a 3 BHK ₹82,200, on Square Yards' October 2026 figures. NoBroker's 2026 asking range for a 1 BHK is ₹18,000 to ₹35,000. Deposits in newer societies run two to three months.",
    intro:
      "We have let flats across Kandivali since 1996, from Mahavir Nagar's family societies to the Link Road towers and Charkop's quieter sectors. We shortlist around your commute, so every visit is worth the trip.",
    updatedOn: UPDATED,
    quick: [
      { size: "1 BHK", figure: "₹18,000 to ₹35,000 a month", basis: "average ₹35,200 (Square Yards, October 2026)" },
      { size: "2 BHK", figure: "₹35,000 to ₹65,000 a month", basis: "average ₹52,850" },
      { size: "3 BHK", figure: "₹60,000 to ₹95,000 a month", basis: "average ₹82,200" },
    ],
    quickNote: "Ranges are NoBroker's 2026 asking rents: the 1 BHK for the West, the 2 and 3 BHK for Kandivali as a whole. Averages are Square Yards, Kandivali West, October 2026. Deposit: two to three months' rent in newer societies.",
    image: {
      src: "/premium/u/interior-06.jpg",
      alt: "A modular kitchen with dark glass upper cabinets and under cabinet lighting",
    },
    sizes: [
      {
        size: "1 BHK",
        figure: "18,000 to 35,000 a month",
        figureNote: "Kandivali West, NoBroker 2026",
        suits: "Professionals and couples, especially near the Kandivali West and Dahanukarwadi metro stations.",
        check: "The society's rules for tenants and the water timing.",
      },
      {
        size: "2 BHK",
        figure: "35,000 to 65,000 a month",
        figureNote: "Kandivali, NoBroker 2026",
        suits: "Families, often for the schools around Mahavir Nagar and Charkop.",
        check: "Move in charges, parking, and what the maintenance covers.",
      },
      {
        size: "3 BHK",
        figure: "60,000 to 95,000 a month",
        figureNote: "Kandivali, NoBroker 2026",
        suits: "Larger families and company leases in the newer Link Road towers.",
        check: "What is included in the rent, written into the agreement.",
      },
    ],
    figuresNote: "Asking rent ranges, NoBroker 2026. The 1 BHK figure is for the West; the 2 and 3 BHK figures are for Kandivali as a whole.",
    checks: [
      "That the person letting the flat is the owner, or holds a registered power of attorney",
      "The society's rules for tenants, before you visit",
      "A registered leave and licence agreement",
      "Tenant police verification, filed with the agreement",
      "The deposit and the refund date, in writing",
    ],
    faqs: [
      {
        q: "What is the rent of a 1 BHK in Kandivali West?",
        a: "A 1 BHK in Kandivali West rents for about ₹35,200 a month on average, on Square Yards' October 2026 figures. NoBroker's 2026 asking range is ₹18,000 to ₹35,000. Flats near the Kandivali West and Dahanukarwadi metro stations ask more, and they suit professionals and couples who want a short walk to the metro.",
      },
      {
        q: "What is the rent of a 2 BHK in Kandivali West?",
        a: "A 2 BHK in Kandivali West rents for about ₹52,850 a month on average, on Square Yards' October 2026 figures. NoBroker's 2026 asking range for Kandivali is ₹35,000 to ₹65,000. Families often rent a 2 BHK for the schools around Mahavir Nagar and Charkop, so move in charges and parking are worth asking about.",
      },
      {
        q: "What is the rent of a 3 BHK in Kandivali West?",
        a: "A 3 BHK in Kandivali West rents for about ₹82,200 a month on average, on Square Yards' October 2026 figures. NoBroker's 2026 asking range for Kandivali is ₹60,000 to ₹95,000. A 3 BHK suits larger families and company leases in the newer Link Road towers, and what is included in the rent is written into the agreement.",
      },
      {
        q: "Which part of Kandivali West is best for renting?",
        a: "Mahavir Nagar is best for schools and food within a walk. The Link Road towers are best for newer buildings and parking, and Charkop for quieter lanes and more space for the rent. Tell us where you work and we will narrow it down.",
      },
      {
        q: "Where in Kandivali West can I rent near the metro?",
        a: "Mahavir Nagar is about 450 metres from the Kandivali West metro, and Dahanukarwadi has its own station on Metro Line 2A. Kandivali West rents to families and to professionals working along the metro, and flats near these two stations ask more than the ₹18,000 to ₹35,000 range for a 1 BHK on NoBroker's 2026 figures.",
      },
    ],
    waMessage: "Hi Shree Giriraj, I am looking to rent a ___ BHK in Kandivali West. My budget is about ___ a month and I work near ___. Can you help?",
    sources: KANDIVALI_SOURCES,
  },
  {
    area: "malad",
    intent: "sale",
    place: "Malad West",
    metaTitle: "Flats for sale in Malad West: 1, 2, 3 BHK",
    metaDescription:
      "Flats for sale in Malad West: 1, 2 and 3 BHK prices from Evershine Nagar to Orlem, checked November 2026. WhatsApp for a same day shortlist.",
    h1: "Flats for sale in Malad West: 1, 2 and 3 BHK",
    answer:
      "A 1 BHK of 400 to 450 sq ft in Malad West asks about ₹1.13 to ₹1.39 crore. A 2 BHK of about 700 sq ft asks ₹1.98 to ₹2.16 crore, and a 3 BHK of about 950 sq ft ₹2.68 to ₹2.93 crore. That uses Square Yards' 28,250 to 30,800 rupees per sq ft. Resale flats ask less.",
    intro:
      "Malad West is the most investor driven of the three suburbs we work in, and we have sold here since 1996. Whether you are buying to live in or to let, every building we send comes with the rent it realistically earns.",
    updatedOn: UPDATED,
    quick: [
      { size: "1 BHK", figure: "₹1.13 to ₹1.39 crore", basis: "400 to 450 sq ft" },
      { size: "2 BHK", figure: "₹1.98 to ₹2.16 crore", basis: "about 700 sq ft" },
      { size: "3 BHK", figure: "₹2.68 to ₹2.93 crore", basis: "about 950 sq ft" },
    ],
    quickNote: "Asking figures, not prices paid. Square Yards lists Malad West at 30,800 rupees per sq ft (September 2026) and 28,250 on its overview (read 16 November 2026). Resale flats alone ask about 27,000 per sq ft carpet (Mumbai Property Exchange and PropertyPistol, July and September 2026).",
    image: {
      src: "/premium/u/complex-05.jpg",
      alt: "A polished lobby with artwork and warm lighting",
    },
    sizes: [
      {
        size: "1 BHK",
        figure: "56 lakh to ₹1.44 crore",
        figureNote: "400 to 450 sq ft, from resale at 14,000 per sq ft (Broker Network, July 2026) to Evershine Nagar at 32,000 (Dwello)",
        suits: "Investors buying to let to Mindspace professionals, and first buyers who work nearby.",
        check: "The realistic tenant and rent for the building, before the purchase, so the yield is real.",
      },
      {
        size: "2 BHK",
        figure: "98 lakh to ₹2.24 crore",
        figureNote: "About 700 sq ft, from resale at 14,000 per sq ft to Evershine Nagar at 32,000",
        suits: "Families and investors alike, in Evershine Nagar, Orlem and along Link Road.",
        check: "Carpet area as RERA defines it, and the society's rules on letting if you plan to rent it out.",
      },
      {
        size: "3 BHK",
        figure: "1.33 crore to ₹3.04 crore",
        figureNote: "About 950 sq ft, from resale at 14,000 per sq ft to Evershine Nagar at 32,000",
        suits: "Families upgrading into the larger newer complexes on the Link Road belt.",
        check: "The occupancy certificate and the maintenance, which rises with the amenities.",
      },
    ],
    figuresNote: "Asking rates per square foot as reported, with the source and month, times the size shown. Asking is not the registered price.",
    pockets: [
      { label: "Malad West average", low: 28250, high: 30800, note: "Square Yards, September to November 2026" },
      { label: "Resale, per sq ft carpet", low: 27000, high: 27000, note: "Mumbai Property Exchange and PropertyPistol, July and September 2026" },
      { label: "Evershine Nagar", low: 32000, high: 32000, note: "Dwello, 2026" },
      { label: "New flats, Malad West", low: 18000, high: 30000, note: "Broker Network, July 2026" },
      { label: "Resale flats, Malad West", low: 14000, high: 24000, note: "Broker Network, July 2026" },
      { label: "Jankalyan Nagar", low: 10666, high: 23846, note: "NoBroker, undated" },
    ],
    checks: [
      "The title chain and the Index 2 of every earlier sale",
      "The society's rules on letting, for investors",
      "The realistic rent, net of maintenance and property tax",
      "Carpet area as RERA defines it",
      "The occupancy certificate on newer towers",
    ],
    bhkCostFaqs: [
      {
        size: "1 BHK",
        q: "How much does a 1 BHK flat cost in Malad West?",
        a: "A 1 BHK of 400 to 450 sq ft in Malad West asks about ₹1.13 to ₹1.39 crore, at Square Yards' 28,250 to 30,800 rupees per sq ft. Resale buildings ask less: Broker Network's July 2026 resale range of 14,000 to 24,000 per sq ft puts a 1 BHK at about ₹56 lakh to ₹1.08 crore.",
      },
      {
        size: "2 BHK",
        q: "How much does a 2 BHK flat cost in Malad West?",
        a: "A 2 BHK of about 700 sq ft in Malad West asks about ₹1.98 to ₹2.16 crore at Square Yards' 28,250 to 30,800 rupees per sq ft. In Evershine Nagar, near 32,000 per sq ft on Dwello's figures, it asks about ₹2.24 crore. It is an asking figure, not a price paid.",
      },
      {
        size: "3 BHK",
        q: "How much does a 3 BHK flat cost in Malad West?",
        a: "A 3 BHK of about 950 sq ft in Malad West asks about ₹2.68 to ₹2.93 crore at Square Yards' 28,250 to 30,800 rupees per sq ft. Evershine Nagar takes it to about ₹3.04 crore, and a resale building at 14,000 per sq ft asks about ₹1.33 crore. Stamp duty and registration come on top.",
      },
    ],
    faqs: [
      {
        q: "Are new or resale flats cheaper in Malad West?",
        a: "Resale flats are cheaper in Malad West. Broker Network's July 2026 guide puts resale flats at 14,000 to 24,000 rupees per square foot and new flats at 18,000 to 30,000. A resale flat is ready to move into, and buying one needs the usual title and society checks, which we do for you.",
      },
      {
        q: "Is Evershine Nagar or Orlem better to buy in?",
        a: "Evershine Nagar suits buyers who want newer premium buildings near New Link Road and the Malad West metro, at around 32,000 rupees per sq ft on Dwello's figures. Orlem suits buyers who want a settled community with its own character, and often more space for the money. The right one depends on the building you want.",
      },
      {
        q: "What do I check before buying a Malad West flat to let out?",
        a: "Check who the realistic tenant is and what they will pay, then work out the net rent after society charges, property tax and a month of vacancy at tenant changes. Check the society's rules on letting, and what a tenant asks about: water timing, parking and the walk to the office or the metro.",
      },
      {
        q: "Is the Link Road belt a good place to buy in Malad West?",
        a: "Yes, especially for upgrading families and buyers who plan to let. The Link Road belt carries Malad West's large newer complexes, and the Mindspace office district keeps a large, steady population of renters close by. Check the occupancy certificate and the maintenance, which rises with the amenities.",
      },
      {
        q: "How quickly will I get a shortlist of Malad West flats?",
        a: "Usually the same day. Send the size, the budget and the pocket, and whether you will live in the flat or let it, on WhatsApp. We reply with the Malad West flats that fit, each with its asking price and a word on the society, and line up the viewings for one visit.",
      },
    ],
    waMessage: "Hi Shree Giriraj, I am looking to buy a ___ BHK in Malad West, to live in / to let. My budget is about ___. Can you send me what fits?",
    sources: MALAD_SOURCES,
  },
  {
    area: "malad",
    intent: "rent",
    place: "Malad West",
    metaTitle: "Flats for rent in Malad West: 1, 2, 3 BHK",
    metaDescription:
      "Flats for rent in Malad West near Mindspace: 1, 2 and 3 BHK rents checked November 2026, with deposits. WhatsApp your size and budget today.",
    h1: "Flats for rent in Malad West: 1, 2 and 3 BHK",
    answer:
      "A 2 BHK in Malad West asks about ₹42,000 to ₹65,000 a month and a 3 BHK ₹60,000 to ₹1 lakh, on Broker Network's July 2026 figures. A 1 BHK works out near ₹37,000 to ₹42,000 at Square Yards' average rent of ₹93 per sq ft. Deposits run two to three months.",
    intro:
      "Malad West's tenants are the part of this market we know best. We have let flats here since 1996, to Mindspace professionals, families and company leases. We shortlist around where you work, so the commute is settled before you visit.",
    updatedOn: UPDATED,
    quick: [
      { size: "1 BHK", figure: "about ₹37,000 to ₹42,000 a month", basis: "400 to 450 sq ft at ₹93 per sq ft (Square Yards, read 16 November 2026)" },
      { size: "2 BHK", figure: "₹42,000 to ₹65,000 a month" },
      { size: "3 BHK", figure: "₹60,000 to ₹1 lakh a month" },
    ],
    quickNote: "2 and 3 BHK: asking rents for Malad West, Broker Network, July 2026. 1 BHK: Square Yards' average rent per sq ft times the size. Deposit: two to three months' rent in newer societies.",
    image: {
      src: "/premium/u/handover-06.jpg",
      alt: "Two people at a window looking out at the city at dusk",
    },
    sizes: [
      {
        size: "1 BHK",
        figure: "37,000 to 42,000 a month",
        figureNote: "400 to 450 sq ft at Square Yards' Malad West average of ₹93 per sq ft, read 16 November 2026",
        suits: "Mindspace professionals and couples who want to walk or take a short auto ride to work.",
        check: "The society's rules for tenants, and the walk to the office or the metro.",
      },
      {
        size: "2 BHK",
        figure: "42,000 to 65,000 a month",
        figureNote: "Malad West, Broker Network, July 2026",
        suits: "Families and sharing professionals, in Evershine Nagar, Orlem and along Link Road.",
        check: "Move in charges, parking, and what the maintenance covers.",
      },
      {
        size: "3 BHK",
        figure: "60,000 to 1 lakh a month",
        figureNote: "Malad West, Broker Network, July 2026",
        suits: "Larger families and company leases in the Link Road complexes.",
        check: "What is included in the rent, written into the agreement.",
      },
    ],
    figuresNote: "Asking rents, Broker Network July 2026 for Malad West, and Square Yards' average rent per sq ft for the 1 BHK.",
    checks: [
      "That the person letting the flat is the owner, or holds a registered power of attorney",
      "The society's rules for tenants, before you visit",
      "A registered leave and licence agreement",
      "Tenant police verification, filed with the agreement",
      "The deposit and the refund date, in writing",
    ],
    faqs: [
      {
        q: "What is the rent of a 1 BHK in Malad West?",
        a: "A 1 BHK of 400 to 450 sq ft in Malad West works out near ₹37,000 to ₹42,000 a month. That uses Square Yards' average rent of ₹93 per sq ft, read 16 November 2026. Malad East asks ₹25,000 to ₹50,000 on NoBroker's April 2026 figures. A 1 BHK suits Mindspace professionals and couples.",
      },
      {
        q: "What is the rent of a 2 BHK in Malad West?",
        a: "A 2 BHK in Malad West asks about ₹42,000 to ₹65,000 a month on Broker Network's July 2026 figures. Flats within a short ride of Mindspace let fastest. A 2 BHK suits families and sharing professionals in Evershine Nagar, Orlem and along Link Road, so move in charges, parking and what the maintenance covers are worth asking about.",
      },
      {
        q: "What is the rent of a 3 BHK in Malad West?",
        a: "A 3 BHK in Malad West asks about ₹60,000 to ₹1 lakh a month on Broker Network's July 2026 figures. A 3 BHK suits larger families and company leases in the Link Road complexes, and what is included in the rent is written into the agreement.",
      },
      {
        q: "How close to Mindspace can I rent?",
        a: "Evershine Nagar and the Link Road belt are the closest residential pockets to Mindspace, a short auto ride away. Orlem and Marve Road are a little further and often give more space for the rent. Check the society's rules for tenants and the walk to the office or the metro before you visit.",
      },
      {
        q: "Can a company lease a flat in Malad West?",
        a: "Yes. Company leases are a regular part of the Malad West rental market, and 3 BHK flats in the Link Road complexes suit them best. We work with the company's requirements on the agreement, the deposit and the documents, and with the owner on the terms. The lease is then registered in the right name.",
      },
    ],
    waMessage: "Hi Shree Giriraj, I am looking to rent a ___ BHK in Malad West. My budget is about ___ a month and I work near ___. Can you help?",
    sources: MALAD_SOURCES,
  },
];

export const LISTING_SEGMENT: Record<ListingIntent, string> = {
  sale: "flats-for-sale",
  rent: "flats-for-rent",
};

export function listingPath(l: Pick<FlatListing, "area" | "intent">): string {
  return `/areas/${l.area}/${LISTING_SEGMENT[l.intent]}`;
}

export function getListing(area: string, segment: string): FlatListing | undefined {
  const intent = (Object.keys(LISTING_SEGMENT) as ListingIntent[]).find((k) => LISTING_SEGMENT[k] === segment);
  return intent ? FLAT_LISTINGS.find((l) => l.area === area && l.intent === intent) : undefined;
}

export function listingsFor(intent: ListingIntent): FlatListing[] {
  return FLAT_LISTINGS.filter((l) => l.intent === intent);
}
