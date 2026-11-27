import { JJ } from "@/lib/projects/jaswanti-jewel";

/**
 * Plain facts about each project, for the at a glance block, the FAQs and the
 * comparison table on /projects.
 *
 * Every line below restates something the project's own page already says
 * (the CMS entry for the four CMS projects, src/lib/projects/jaswanti-jewel.ts
 * for Jewel). Nothing is added from outside. Where the page does not say
 * something, the table says "Ask us" rather than guess.
 *
 * Prices are rough "from about" figures built from the masked values, as the
 * owner decided on 7 November 2026. Jewel's price is exact and stays exact.
 *
 * Blissful Living and Luxury Living are NOT on MahaRERA (owner, 7 November
 * 2026). They carry no booking, EOI booking, price or base rate language
 * anywhere. They are "register your interest for updates" pages.
 */

export type MahaReraState = "registered" | "awaited" | "ask";

export type ProjectFacts = {
  slug: string;
  name: string;
  suburb: "Kandivali West" | "Borivali West";
  /** Where on the table and the cards the street is named. */
  street: string;
  bhk: string;
  /** The table cell for "from about". */
  fromAbout: string;
  /** Possession, only where the project page states it. */
  possession: string;
  rera: MahaReraState;
  reraText: string;
  /** 40 to 60 words, shown first on the project page. */
  answer: string;
  glance: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
};

export const INTEREST_NOTE =
  "MahaRERA registration awaited. Register your interest and we will send details once it is registered.";

export const INTEREST_WA = (name: string) =>
  `Hi Shree Giriraj, please register my interest in ${name} and send me the details once it is registered with MahaRERA.`;

export { registrationAwaited, REGISTRATION_AWAITED } from "@/lib/project-links";

const WITH_CMS: Record<string, ProjectFacts> = {
  "the-landmark-borivali-west": {
    slug: "the-landmark-borivali-west",
    name: "The Landmark, Borivali West",
    suburb: "Borivali West",
    street: "S.V. Road, near Vijay Sales",
    bhk: "2, 2.5, 3 BHK",
    fromAbout: "From about ₹2 Cr",
    possession: "Ask us",
    rera: "ask",
    reraText: "Ask us for the current status",
    answer:
      "The Landmark is an upcoming project of three 40 storey towers on S.V. Road, Borivali West, near Vijay Sales. It offers 2, 2.5 and 3 BHK homes from the 10th to the 40th floor, from about ₹2 Cr. Borivali station is three minutes away. Ask us for the price sheet.",
    glance: [
      { label: "Where", value: "Near Vijay Sales, S.V. Road, Borivali West" },
      { label: "Borivali station", value: "3 minutes" },
      { label: "New Link Road metro", value: "5 minutes" },
      { label: "Towers", value: "3 towers of 40 storeys on a 3 acre site" },
      { label: "Homes", value: "2, 2.5 and 3 BHK, from the 10th to the 40th floor" },
      { label: "Sizes", value: "686 to 1,181 sq ft" },
      { label: "From about", value: "₹2 Cr for a 2 BHK, ₹3 Cr for a 3 BHK" },
      { label: "Amenity deck", value: "9th level, 1,25,000 sq ft" },
      { label: "Also", value: "Podium parking, retail on the ground and first levels" },
    ],
    faqs: [
      {
        q: "What sizes does The Landmark in Borivali West offer?",
        a: "The Landmark offers 2, 2.5 and 3 BHK homes of 686 to 1,181 sq ft. The 2 BHK homes are 686, 704 and 746 sq ft, the 2.5 BHK is 837 sq ft, and the 3 BHK homes are 900, 950 and 1,181 sq ft. Homes run from the 10th to the 40th floor.",
      },
      {
        q: "How many towers does The Landmark have?",
        a: "The Landmark has three towers of 40 storeys each on a 3 acre site on S.V. Road, Borivali West, near Vijay Sales. Homes run from the 10th to the 40th floor, and the ground and first levels hold retail, with podium parking.",
      },
      {
        q: "What amenities does The Landmark have?",
        a: "The Landmark has an amenity deck of 1,25,000 sq ft on the 9th level of its three tower project in Borivali West. It also has podium parking, and retail on the ground and first levels, so shopping and parking sit within the same complex.",
      },
      {
        q: "How far is The Landmark from Borivali station?",
        a: "The Landmark is about three minutes from Borivali station and five minutes from the new Link Road metro. It stands on a 3 acre site on S.V. Road, Borivali West, near Vijay Sales, so the train, the metro and the main road are all close.",
      },
      {
        q: "What does a home at The Landmark cost?",
        a: "A home at The Landmark starts from about ₹2 Cr for a 2 or 2.5 BHK and from about ₹3 Cr for a 3 BHK, with the largest 3 BHK from about ₹4 Cr. These are rough figures. Message us for the price sheet.",
      },
      {
        q: "Is this the older Landmark building in Borivali West?",
        a: "No. The Landmark on this page is a new project of three 40 storey towers on S.V. Road, Borivali West. An older building called Landmark in the same suburb is a resale flat, and the Borivali West flats for sale page lists what is available in older buildings.",
      },
      {
        q: "How does The Landmark compare with a resale flat nearby?",
        a: "A resale 2 BHK of about 700 sq ft in Borivali West asks about ₹2.15 crore at Square Yards' September 2026 average of 30,750 rupees per sq ft. The Landmark's 2 BHK starts from about ₹2 Cr. Our Borivali West flats for sale page has the figures pocket by pocket.",
      },
    ],
  },
  "veena-celestia": {
    slug: "veena-celestia",
    name: "Veena Celestia",
    suburb: "Borivali West",
    street: "Chandavarkar Lane",
    bhk: "Ask us",
    fromAbout: "Base rate ₹41,000++ per sq ft",
    possession: "Ask us",
    rera: "registered",
    reraText: "RERA registered, number on request",
    answer:
      "Veena Celestia is a new residential project on Chandavarkar Lane, Borivali West. RERA registration is in place and bookings are open. The base rate is ₹41,000++ per sq ft. We can share the live price sheet, the RERA number and current availability on request.",
    glance: [
      { label: "Where", value: "Chandavarkar Lane, Borivali West" },
      { label: "Status", value: "New launch, bookings open" },
      { label: "RERA", value: "Registration in place, number on request" },
      { label: "Base rate", value: "₹41,000++ per sq ft" },
      { label: "On request", value: "Live price sheet, RERA number and availability" },
    ],
    faqs: [
      {
        q: "Where is Veena Celestia in Borivali West?",
        a: "Veena Celestia is on Chandavarkar Lane in Borivali West, Mumbai. It is a new residential project and a new launch, with RERA registration in place and bookings open. The base rate is ₹41,000++ per sq ft, and the live price sheet, the RERA number and current availability are shared on request.",
      },
      {
        q: "Is Veena Celestia registered under RERA?",
        a: "Yes. Veena Celestia has RERA registration in place. Registration gives buyers a public record of the project with its promised completion date, and the developer must keep 70 percent of buyers' money in a separate account for that project, which is the protection behind it.",
      },
      {
        q: "What is the base rate at Veena Celestia?",
        a: "The base rate at Veena Celestia is ₹41,000++ per sq ft, so every 100 sq ft adds ₹41 lakh before the further charges the plus signs stand for. The live price sheet gives the all inclusive figure for each flat.",
      },
      {
        q: "Are bookings open at Veena Celestia?",
        a: "Yes. Bookings at Veena Celestia have started, which gives early buyers a choice of floor and configuration. Availability changes, so check the current position before you plan a visit. The base rate is ₹41,000++ per sq ft, and the live price sheet gives the all inclusive figure for each flat.",
      },
      {
        q: "How does Veena Celestia compare with The Landmark?",
        a: "Veena Celestia is priced on a base rate of ₹41,000++ per sq ft with RERA registration in place. The Landmark on S.V. Road offers 2, 2.5 and 3 BHK homes from about ₹2 Cr in three 40 storey towers. Our projects page compares both side by side.",
      },
    ],
  },
  "blissful-living": {
    slug: "blissful-living",
    name: "Blissful Living",
    suburb: "Kandivali West",
    street: "Ext. Mathuradas Road",
    bhk: "To follow",
    fromAbout: "Shared once registered",
    possession: "To follow",
    rera: "awaited",
    reraText: "Registration awaited",
    answer:
      "Blissful Living is an upcoming residential project on Ext. Mathuradas Road in Kandivali West. MahaRERA registration awaited. Register your interest and we will send details once it is registered. You can also compare it with the other new projects in Kandivali West on our projects page.",
    glance: [
      { label: "Where", value: "Ext. Mathuradas Road, Kandivali West" },
      { label: "Type", value: "Upcoming residential project" },
      { label: "MahaRERA", value: "Registration awaited" },
      { label: "Next step", value: "Register your interest for updates" },
    ],
    faqs: [
      {
        q: "Where is Blissful Living in Kandivali West?",
        a: "Blissful Living is an upcoming residential project on Ext. Mathuradas Road in Kandivali West, Mumbai, and appears on this page as an upcoming project. MahaRERA registration is awaited, so details such as sizes, prices and possession follow once the project is registered, and the projects page compares it with the other new projects in Kandivali West.",
      },
      {
        q: "Is Blissful Living registered with MahaRERA?",
        a: "Not yet. MahaRERA registration for Blissful Living is awaited. Until it is registered the project carries no booking, price or base rate on this site. The details with the MahaRERA number follow once it is registered, and you can then check the number free on the MahaRERA website.",
      },
      {
        q: "Can I book a flat at Blissful Living now?",
        a: "No. Since 1 May 2017, a project of this size in Maharashtra must be registered with MahaRERA before it is sold, so Blissful Living cannot take bookings yet. Register your interest, and we send the details and the MahaRERA number once it is registered.",
      },
      {
        q: "What will MahaRERA registration give buyers at Blissful Living?",
        a: "Registration will give buyers at Blissful Living a public record of the project with its promised completion date. The developer must keep 70 percent of buyers' money in a separate account for that project. Carpet area has one legal meaning. And for five years after possession, structural defects are the developer's to fix.",
      },
      {
        q: "Which registered project can I compare with Blissful Living in Kandivali West?",
        a: "In Kandivali West, Jaswanti Jewel off M.G. Road is registered, with 2, 3, 4 and 5 BHK homes from ₹2.92 Cr as of October 2026. Our projects page compares every new project in Kandivali West and Borivali West side by side.",
      },
    ],
  },
  "luxury-living-punit-nagar": {
    slug: "luxury-living-punit-nagar",
    name: "Luxury Living (Punit Nagar)",
    suburb: "Borivali West",
    street: "Punit Nagar, Saibaba Nagar",
    bhk: "To follow",
    fromAbout: "Shared once registered",
    possession: "To follow",
    rera: "awaited",
    reraText: "Registration awaited",
    answer:
      "Luxury Living is an upcoming residential project in Punit Nagar (Saibaba Nagar), Borivali West. MahaRERA registration awaited. Register your interest and we will send details once it is registered. You can also compare it with the other new projects in Borivali West on our projects page.",
    glance: [
      { label: "Where", value: "Punit Nagar (Saibaba Nagar), Borivali West" },
      { label: "Type", value: "Upcoming residential project" },
      { label: "MahaRERA", value: "Registration awaited" },
      { label: "Next step", value: "Register your interest for updates" },
    ],
    faqs: [
      {
        q: "Where is Luxury Living in Borivali West?",
        a: "Luxury Living is an upcoming residential project in Punit Nagar, also called Saibaba Nagar, in Borivali West, Mumbai, and appears on this page as an upcoming project. MahaRERA registration is awaited, so details such as sizes, prices and possession follow once the project is registered, and the projects page compares it with the other new projects in Borivali West.",
      },
      {
        q: "Is Luxury Living registered with MahaRERA?",
        a: "Not yet. MahaRERA registration for Luxury Living is awaited. Until it is registered the project carries no booking, price or base rate on this site. The details with the MahaRERA number follow once it is registered, and you can then check the number free on the MahaRERA website.",
      },
      {
        q: "Can I book a flat at Luxury Living now?",
        a: "No. Since 1 May 2017, a project of this size in Maharashtra must be registered with MahaRERA before it is sold, so Luxury Living cannot take bookings yet. Register your interest, and we send the details and the MahaRERA number once it is registered.",
      },
      {
        q: "What will MahaRERA registration give buyers at Luxury Living?",
        a: "Registration will give buyers at Luxury Living a public record of the project with its promised completion date. The developer must keep 70 percent of buyers' money in a separate account for that project. Carpet area has one legal meaning. And for five years after possession, structural defects are the developer's to fix.",
      },
      {
        q: "Which projects can I compare with Luxury Living in Borivali West?",
        a: "The Landmark on S.V. Road has 2, 2.5 and 3 BHK homes from about ₹2 Cr, and Veena Celestia on Chandavarkar Lane is registered, with a base rate of ₹41,000++ per sq ft. Luxury Living shares sizes and prices once it is registered.",
      },
    ],
  },
};

export function getProjectFacts(slug: string): ProjectFacts | undefined {
  return WITH_CMS[slug];
}

/** Jewel's row, built from its own page data so the two cannot disagree. */
const JEWEL: ProjectFacts = {
  slug: JJ.slug,
  name: JJ.name,
  suburb: "Kandivali West",
  street: JJ.locality,
  bhk: "2, 3, 4, 5 BHK",
  fromAbout: `From ${JJ.startingPrice}`,
  possession: `From ${JJ.possession.developer} (MahaRERA date ${JJ.possession.rera})`,
  rera: "registered",
  reraText: `Registered, ${JJ.rera}`,
  answer: "",
  glance: [],
  faqs: [],
};

/** The rows of the comparison table on /projects, in suburb order. */
export const COMPARISON: ProjectFacts[] = [
  JEWEL,
  WITH_CMS["blissful-living"],
  WITH_CMS["the-landmark-borivali-west"],
  WITH_CMS["veena-celestia"],
  WITH_CMS["luxury-living-punit-nagar"],
];
