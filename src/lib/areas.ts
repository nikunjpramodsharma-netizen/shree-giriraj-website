import { AREA_PANELS, type AreaPanel } from "@/lib/homepage-content";
import type { AreaMapSpec } from "@/components/motion/LitMap";

/**
 * Area pages: /areas/[slug].
 *
 * These are the core of the local SEO plan. A national portal can out rank us
 * on "flats in Borivali" forever, but it cannot say which side of the station
 * floods, so that is what these pages are for.
 *
 * WRITTEN 16 SEPTEMBER 2026
 *
 * The three pages were researched and written on the owner's instruction that
 * day ("do a deep research on these and figure out yourself"). Every place
 * fact, date, distance and figure below was collected with a source URL first
 * and written second; the sources are listed on each page under the text,
 * the way the articles do it, and the market figures carry the month and the
 * portal they came from because they go stale. Where a figure came from a
 * listing portal's own summary it is described as an asking rate, not a
 * price paid. Nothing about the firm's own dealings is invented: the checks
 * described are the ones on the homepage and the service pages.
 *
 * The photographs are Pexels, chosen for the place they show (the national
 * park, Mumbai's suburban roofscape, the western line, the beach at sunset)
 * and named for it; real photographs of the three suburbs should replace
 * them when the owner has them.
 *
 * WHAT A SECTION CAN CARRY
 *
 * Paragraphs, an optional photograph with a caption, and an optional
 * invitation: a hook sentence and a WhatsApp button with a pre written
 * message. The owner asked for "cliff hangers so that people would go ahead
 * and leave a lead". Each is placed where the reader has just learnt
 * something they would want the answer to for their own case, and each
 * offers that answer free, which is the honest version of a cliff hanger.
 *
 * The NEEDS_INPUT block type stays exported for the sitemap test and any
 * future page that is still being written; no page carries one today.
 */

export const NEEDS_INPUT = "NEEDS YOUR INPUT" as const;

/** A block only the user can write. `prompts` are the questions to answer. */
export type InputBlock = {
  kind: typeof NEEDS_INPUT;
  heading: string;
  prompts: string[];
};

export type AreaImage = { src: string; alt: string; caption?: string };

export type AreaInvite = {
  /** The sentence that makes somebody want the answer for their own case. */
  hook: string;
  /** Button label. */
  button: string;
  /** The WhatsApp message, pre written so the first message is easy. */
  message: string;
};

export type ProseSection = {
  heading: string;
  body: string[];
  /** A short list shown after `body`. Used instead of comma chained sentences. */
  bullets?: string[];
  /** Paragraphs shown after the bullets. */
  after?: string[];
  image?: AreaImage;
  invite?: AreaInvite;
  /** A motion scene rendered after this section. */
  scene?: "map" | "pockets" | "landmarks" | "rents" | "redevelopment";
  /** Onward links shown under the section (English only pages, plain anchors). */
  links?: { href: string; label: string }[];
};

export type AreaSection = ProseSection | InputBlock;

export function isInputBlock(s: AreaSection): s is InputBlock {
  return (s as InputBlock).kind === NEEDS_INPUT;
}

/**
 * The motion data for an area page: the hero clip, the pocket bars, the pocket scenes that
 * change on their own, the landmark strip and the rent bars. All figures are
 * the ones in the prose and sources below; the scenes show them moving.
 */
export type AreaMotion = {
  video: { src: string; poster: string };
  /** The schematic that lights up under "The lie of the land". */
  map: AreaMapSpec;
  pockets: { label: string; value: number; note?: string }[];
  pocketsNote: string;
  pocketScenes: { kicker?: string; title: string; text: string; image?: { src: string; alt: string; credit?: string } }[];
  landmarks: { kicker?: string; title: string; text: string; image?: { src: string; alt: string; credit?: string } }[];
  rents: { label: string; value: number; note: string }[];
  rentsNote: string;
};

export type AreaPage = {
  slug: string;
  name: string;
  motion: AreaMotion;
  /** Full name for headings and title tags, where the panel name is short. */
  longName: string;
  /** The page heading, in the searcher's words; defaults to longName. */
  h1?: string;
  /** The West side's name, for cards, schema and labels ("Borivali West"). */
  place: string;
  /** The day the figures were last read against their sources, shown on the page. */
  updatedOn: string;
  metaTitle: string;
  metaDescription: string;
  /** The search result snippet, kept near 155 characters. The longer metaDescription is shown on the page. */
  seoDescription?: string;
  hero?: AreaImage;
  answer: string;
  intro: string[];
  sections: AreaSection[];
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  /** The month the figures on the page were read. */
  figuresAsOf: string;
};

const PAGES: Record<string, Omit<AreaPage, "slug" | "name">> = {
  "borivali-west": {
    longName: "Borivali",
    h1: "Borivali West property rates and area guide",
    place: "Borivali West",
    updatedOn: "16 November 2026",
    metaTitle: "Borivali West property rates per sq ft 2026",
    seoDescription:
      "Borivali West property rates per sq ft, checked November 2026, pocket by pocket, with what a 1, 2 or 3 BHK costs, rents and what we check first.",
    metaDescription:
      "Borivali West and East, pocket by pocket: Chikoowadi, Shimpoli, I.C. Colony, Yogi Nagar, Eksar, Magathane and Kulupwadi. With 2026 asking rates, the metro lines and the national park. Plus what a local agency in real estate since 1996 checks before you buy or rent.",
    hero: {
      src: "/areas/borivali-aerial.jpg",
      alt: "Mumbai's suburban rooftops and towers with trees between them, seen from above at sunset",
    },
    motion: {
      video: { src: "/areas/video/borivali.mp4", poster: "/areas/video/borivali-poster.jpg" },
      map: {
        station: { label: "Borivali station", y: 330 },
        edges: { west: "creek", east: "forest" },
        metroWest: { label: "Metro Line 2A", stops: [{ label: "Mandapeshwar", y: 120 }, { label: "Eksar", y: 210 }, { label: "Borivali West", y: 330 }, { label: "Shimpoli", y: 470 }, { label: "Kandivali West", y: 585 }] },
        metroEast: { label: "Metro Line 7", stops: [{ label: "Ovaripada", y: 120 }, { label: "Rashtriya Udyan", y: 230 }, { label: "Devipada", y: 330 }, { label: "Magathane", y: 470 }, { label: "Poisar", y: 585 }] },
        pockets: [
          { label: "Chikoowadi", x: 300, y: 520, here: true },
          { label: "Shimpoli", x: 400, y: 470 },
          { label: "I.C. Colony", x: 320, y: 130 },
          { label: "Yogi Nagar", x: 300, y: 400 },
          { label: "Eksar", x: 330, y: 240 },
          { label: "Babhai Naka", x: 310, y: 268, muted: true },
          { label: "L.T. Road belt", x: 430, y: 235, muted: true },
          { label: "Gorai stretch", x: 125, y: 390, muted: true },
          { label: "Kulupwadi", x: 690, y: 170 },
          { label: "Rajendra Nagar", x: 640, y: 330 },
          { label: "Magathane", x: 700, y: 480 },
        ],
      },
      pockets: [
        { label: "Yogi Nagar", value: 30400, note: "27,000 to 33,800" },
        { label: "Shimpoli", value: 29000, note: "27,500 to 30,500" },
        { label: "Chikoowadi", value: 25500, note: "25,000 to 26,000" },
        { label: "I.C. Colony", value: 25250, note: "19,000 to 31,500, by building age" },
        { label: "Eksar Road", value: 19500, note: "13,000 to 26,000" },
        { label: "Gorai stretch", value: 17050, note: "10,900 to 23,200" },
      ],
      pocketsNote: "Midpoints of asking rate ranges per square foot, NoBroker, May 2026. Asking is not the registered price.",
      pocketScenes: [
        { kicker: "West · our own pocket", title: "Chikoowadi", text: "Older cooperative societies sit beside newer towers. It is near the Shimpoli metro and a little further from the station. Quiet, established, and the pocket we know best.", image: { src: "/premium/u/complex-04.jpg", alt: "A marble entrance hall with a chandelier and a curved stair" } },
        { kicker: "West · East Indian heart", title: "I.C. Colony", text: "It has a parish from 1547, Mount Poinsur, St. Francis school, the Mandapeshwar caves and a Christmas market on Brother Cyprian Street. Prices vary more with building age here than anywhere else in Borivali.", image: { src: "/premium/u/tower-11.jpg", alt: "A grand tower in a classical style against a dramatic sky" } },
        { kicker: "West · the station belt", title: "L.T. Road and Chandavarkar Road", text: "The old commercial heart of Borivali. It has the municipal market, the shopping lanes and Veer Savarkar Udyan's 1.5 kilometre track. A colony built by MHADA, the state housing board, stands by the Borivali West metro.", image: { src: "/premium/metro-elevated.jpg", alt: "A modern train arriving on elevated tracks" } },
        { kicker: "East · against the forest", title: "Kulupwadi and Dattapada Road", text: "It is ten minutes from the national park gate. Raheja Estate's societies are here, and Oberoi Sky City is rising on 25 acres with possession declared for December 2027.", image: { src: "/premium/u/tower-01.jpg", alt: "The city skyline lit at night across still water" } },
      ],
      landmarks: [
        { kicker: "Borivali East", title: "Sanjay Gandhi National Park", text: "103.84 square kilometres, with more than two million visitors a year. Three to five thousand people walk there each morning. The 109 Kanheri caves are inside.", image: { src: "/premium/forest-mist.jpg", alt: "Dense green forest with mist over the hills" } },
        { kicker: "Borivali West", title: "Mandapeshwar caves", text: "A Shiva shrine cut from Buddhist viharas (monks' halls) near Mount Poinsur. The ruins of a 1544 Portuguese church stand above it.", image: { src: "/premium/cave-carvings.jpg", alt: "Ancient figures carved into a rock cut cave wall" } },
        { kicker: "Across the creek", title: "Gorai and the pagoda", text: "A ten to fifteen minute ferry from Gorai jetty to the village and the 99 metre Global Vipassana Pagoda, inaugurated in 2009.", image: { src: "/premium/pagoda-gold.jpg", alt: "The golden spire of the pagoda against a clear sky" } },
        { kicker: "Inside the park", title: "Kanheri caves", text: "109 caves cut into the rock between the first and tenth centuries. They are a short drive in from the Borivali East gate.", image: { src: "/areas/borivali-sgnp.jpg", alt: "A path and old trees beside the rock cut caves in the national park" } },
      ],
      rents: [
        { label: "1 BHK", value: 31000, note: "22,000 to 40,000 a month" },
        { label: "2 BHK", value: 50000, note: "35,000 to 65,000" },
        { label: "3 BHK", value: 77500, note: "55,000 to 1 lakh" },
      ],
      rentsNote: "Midpoints of asking rents, NoBroker 2026. Deposits run two to three months in newer societies.",
    },
    figuresAsOf: "mid 2026",
    answer:
      "As of September 2026, Square Yards puts the Borivali West average asking rate at 30,750 rupees per sq ft. By pocket, NoBroker's May 2026 figures put Chikoowadi at 25,000 to 26,000 and Yogi Nagar at 27,000 to 33,800. Borivali East averaged about 35,200 in September 2026. These are asking rates, not prices paid.",
    intro: [
      "We have worked Borivali since 1996, and from our office in Chikoowadi since 2005.",
      "This guide covers the Borivali we walk every week, pocket by pocket. Every figure carries its date and source. For a specific building, ask us. No page can do that part.",
    ],
    sections: [
      {
        heading: "The lie of the land",
        scene: "map",
        body: [
          "The Western Railway splits Borivali in two.",
          "The West runs from the station down to Gorai Creek along S.V. Road and Link Road. It holds the shopping, the older societies and most of the new towers.",
          "The East runs up to the highway and the gates of Sanjay Gandhi National Park. It has more room and a quieter feel.",
        ],
      },
      {
        heading: "Property rates in Borivali West, pocket by pocket",
        scene: "pockets",
        body: [
          "Borivali West averaged 30,750 rupees per sq ft in September 2026 on Square Yards' figures. On NoBroker's May 2026 figures the pockets run from about 10,900 on the Gorai stretch to 33,800 in Yogi Nagar.",
          "So the same budget buys a very different flat two lanes apart.",
        ],
        bullets: [
          "Yogi Nagar and Shimpoli ask the most in the West.",
          "Chikoowadi sits in the middle.",
          "I.C. Colony swings with the age of the building.",
        ],
        after: [
          "In the East, asking rates averaged about 35,200 rupees per square foot in September 2026, on Square Yards' figures. Older ready buildings on either side ask below the average, so we price the building, not the suburb.",
        ],
        invite: {
          hook: "Two of these pockets trade at the same rate and behave very differently for a family with a school run. Tell us your budget and we will tell you which two to see this month.",
          button: "Ask which pocket fits",
          message: "Hi Shree Giriraj, I am looking at Borivali. My budget is about ___ and I want to know which pocket fits us. Can you help?",
        },
      },
      {
        heading: "What a 1, 2 or 3 BHK costs in Borivali West",
        body: [
          "At the September 2026 average of 30,750 rupees per sq ft, here is what each size asks. The pocket moves the figure more than the size does.",
        ],
        bullets: [
          "1 BHK, 400 to 450 sq ft: about ₹1.23 to ₹1.38 crore. NoBroker's May 2026 band starts at ₹74.6 lakh in Gorai 1 and 2.",
          "2 BHK, about 700 sq ft: about ₹2.15 crore, or ₹1.75 to ₹1.82 crore in Chikoowadi.",
          "3 BHK, about 950 sq ft: about ₹2.92 crore. NoBroker's band runs from ₹2.29 crore in Gorai and Eksar Road to ₹4.04 crore.",
        ],
        after: [
          "These are asking figures, not prices paid. Stamp duty adds 6 percent for most buyers, and registration up to 30,000 rupees. The flats for sale page has the full table, pocket by pocket.",
        ],
        links: [
          { href: "/areas/borivali-west/flats-for-sale", label: "Flats for sale in Borivali West, by pocket and size" },
          { href: "/blog/1-bhk-price-borivali-kandivali-malad", label: "1 BHK price, down payment and EMI" },
          { href: "/blog/buy-first-flat-in-mumbai", label: "Buying your first flat in Mumbai, step by step" },
          { href: "/guides/new-projects-borivali-west", label: "New projects in Borivali West: what to check" },
          { href: "/projects#borivali-west", label: "New projects in Borivali West, compared" },
        ],
        invite: {
          hook: "Tell us the size, the budget and the pocket. We send the Borivali West flats that fit, usually the same day.",
          button: "Get matching flats",
          message: "Hi Shree Giriraj, I am looking to buy a ___ BHK in Borivali West. My budget is about ___. Can you send me what fits?",
        },
      },
      {
        heading: "Green, and why it matters to the price",
        scene: "landmarks",
        body: [
          "The national park is Borivali's back wall. The creek is its front door.",
          "Buildings that back onto the park hold their value across cycles, because families choose them on purpose. So do lanes within a walk of Veer Savarkar Udyan.",
        ],
      },
      {
        heading: "What we check before you buy here",
        body: [
          "Before a price is agreed, we check these:",
        ],
        bullets: [
          "Water pressure on the upper floors at seven in the morning.",
          "The parking the society will allot, in writing.",
          "The society's no objection certificate (NOC), which is its written consent to the sale.",
          "Carpet area as RERA defines it. This is the usable floor area inside the flat.",
          "In an older building, the stage its redevelopment has really reached. Redevelopment means the old building is being rebuilt. The stage changes what the flat is worth.",
        ],
        after: [
          "Stamp duty and registration go in front of you in rupees before you commit.",
        ],
        invite: {
          hook: "Looking at a flat in a building that is \"going into redevelopment\"? Send us the building's name. We will tell you what stage it is at, free, usually the same day.",
          button: "Check a building",
          message: "Hi Shree Giriraj, I am looking at a flat in ___ society in Borivali. Can you tell me where its redevelopment really stands?",
        },
      },
      {
        heading: "Renting in Borivali",
        scene: "rents",
        body: [
          "Borivali is a family rental market. Its societies are particular about registering tenants, and we settle that before your first visit.",
          "Deposits are two to three months' rent in the newer societies. For a landlord, the rent is steady rather than spectacular, and the tenant usually stays.",
        ],
        invite: {
          hook: "If you are renting, the society's answer matters more than the listing. Tell us the budget and the move in date, and we will show you only the buildings that will register you.",
          button: "Find a flat that will take me",
          message: "Hi Shree Giriraj, I am looking to rent in Borivali from ___ with a budget of about ___. Can you help?",
        },
      },
    ],
    faqs: [
      {
        q: "What is the property rate in Borivali West per sq ft?",
        a: "Borivali West averaged 30,750 rupees per sq ft in September 2026, on Square Yards' figures. By pocket, NoBroker's May 2026 figures put Yogi Nagar at 27,000 to 33,800, Shimpoli at 27,500 to 30,500 and Chikoowadi at 25,000 to 26,000. Borivali East averaged about 35,200. These are asking rates, not prices paid.",
      },
      {
        q: "Which pocket of Borivali West asks the least, and which the most?",
        a: "Yogi Nagar asks the most of the main Borivali West pockets, at 27,000 to 33,800 rupees per sq ft on NoBroker's May 2026 figures. The Gorai stretch asks the least, at 10,900 to 23,200, followed by Eksar Road at 13,000 to 26,000. Chikoowadi sits between at 25,000 to 26,000, and I.C. Colony swings from 19,000 to 31,500 with the age of the building.",
      },
      {
        q: "Are Borivali West's rates what flats actually sell for?",
        a: "No. Square Yards' 30,750 rupees per sq ft (September 2026) and NoBroker's pocket ranges (May 2026) are asking rates, which show what sellers want. The price a flat registers at is usually lower, and it moves with the building's age, the floor and how the society is run. Tell us the building and we will say what similar flats in it have really gone for.",
      },
      {
        q: "Is Borivali West costly?",
        a: "Borivali West costs less than Borivali East, which averaged about 35,200 rupees per sq ft in September 2026 against 30,750 for the West on Square Yards' figures. Kandivali West apartments ask 27,200 and Malad West 28,250 to 30,800. Inside Borivali West the pocket decides: the Gorai stretch starts near 10,900 and Yogi Nagar reaches 33,800 on NoBroker's May 2026 figures.",
      },
      {
        q: "Which pocket of Borivali West is best for a family?",
        a: "Shimpoli and Yogi Nagar suit families who want newer towers near the metro. Chikoowadi suits a quieter, established society, and I.C. Colony offers larger flats and a strong community. The right one depends on the school run and the commute. Chikoowadi, our own pocket, is near the Shimpoli metro and a little further from the station.",
      },
      {
        q: "How far is Borivali West from Andheri and the airport?",
        a: "Borivali is about 23 minutes from Andheri by local train. By road, the airport is roughly 12 kilometres from Borivali East along the Western Express Highway. Metro Line 7's airport extension is due in December 2026, and Metro Line 2A serves Borivali West itself.",
      },
      {
        q: "Which schools and hospitals are near Borivali West?",
        a: "St. Francis D'Assisi High School at Mount Poinsur, founded in 1908, and St. Francis Institute of Technology in I.C. Colony are the best known, with Don Bosco, Rustomjee Cambridge and Ryan also in Borivali. For hospitals, the BMC's Bhagwati Hospital in the West is being rebuilt to more than 370 beds, Karuna Hospital is in Jeevan Bima Nagar and Apex Hospital is on Chandavarkar Road.",
      },
      {
        q: "Which metro lines serve Borivali West?",
        a: "Metro Line 2A serves Borivali West, with stops at Mandapeshwar, Eksar, Borivali West and Shimpoli before it reaches Kandivali West. Metro Line 7 runs on the East side, with stops at Ovaripada, Rashtriya Udyan, Devipada, Magathane and Poisar. Line 2A continues south through Kandivali West to Malad West.",
      },
    ],
    sources: [
      { label: "Wikipedia, Borivali: the villages, the name and the population mix", url: "https://en.wikipedia.org/wiki/Borivali" },
      { label: "Wikipedia, Borivali railway station: platforms, terminus status and daily footfall", url: "https://en.wikipedia.org/wiki/Borivali_railway_station" },
      { label: "Free Press Journal, 17 July 2026, on the station's redevelopment plan", url: "https://www.freepressjournal.in/fpj-shorts/borivali-railway-station-set-for-massive-redevelopment-as-peak-hour-passenger-traffic-to-rise-fourfold-2" },
      { label: "Wikipedia, Mumbai Metro Line 2A and Line 7: stations and opening dates", url: "https://en.wikipedia.org/wiki/Line_2A_(Mumbai_Metro)" },
      { label: "Wikipedia, Sanjay Gandhi National Park: area, visitors, Kanheri caves", url: "https://en.wikipedia.org/wiki/Sanjay_Gandhi_National_Park" },
      { label: "Free Press Journal, 1 May 2026, on the park's morning walkers", url: "https://www.freepressjournal.in/mumbai/sgnps-10000-annual-morning-walk-fee-sparks-outrage-among-borivali-residents-regular-visitors" },
      { label: "Wikipedia, Our Lady of Immaculate Conception Church, Borivali", url: "https://en.wikipedia.org/wiki/Our_Lady_of_Immaculate_Conception_Church,_Borivali" },
      { label: "NoBroker, property rates in Borivali West by pocket and 1, 2 and 3 BHK price bands, 25 May 2026 (still live 16 November 2026)", url: "https://www.nobroker.in/blog/property-rates-in-borivali-west" },
      { label: "Square Yards, Kandivali East property rates page, listing Borivali East at 35,200 rupees per sq ft, September 2026 (read 16 November 2026)", url: "https://www.squareyards.com/property-rates/kandivali-east-mumbai" },
      { label: "Square Yards, Borivali West property rates: average 30,750 rupees per sq ft, September 2026 (read 16 November 2026)", url: "https://www.squareyards.com/property-rates/borivali-west-mumbai" },
      { label: "Construction World, 9 April 2025, Arkade's Shreepal Nagar cluster redevelopment", url: "https://www.constructionworld.in/latest-construction-news/real-estate-news/arkade-secures-rs-8.65-bn-cluster-redevelopment-project-in-borivali/71720" },
      { label: "The Tribune, 17 June 2025, Madhumilan Society redevelopment", url: "https://www.tribuneindia.com/news/business/redevelopment-of-borivalis-madhumilan-society-in-limbo-senior-citizen-demands-gbr" },
      { label: "Free Press Journal, 3 October 2025, Bhagwati Hospital redevelopment", url: "https://www.freepressjournal.in/mumbai/mumbai-500-crore-bhagwati-hospital-in-borivali-to-open-by-december-after-delays" },
    ],
  },

  kandivali: {
    longName: "Kandivali",
    h1: "Kandivali West property rates and area guide",
    place: "Kandivali West",
    updatedOn: "16 November 2026",
    metaTitle: "Kandivali West property rates per sq ft 2026",
    seoDescription:
      "Kandivali West property rates per sq ft, October 2026, from Mahavir Nagar to Charkop, with 1, 2 and 3 BHK prices, rents and the new projects.",
    metaDescription:
      "Kandivali West and East, pocket by pocket: Mahavir Nagar, Charkop's sectors, Dahanukarwadi, Thakur Village, Lokhandwala and Akurli Road. With 2026 asking rates, the two metro lines, and how to buy a new launch here well.",
    hero: {
      src: "/premium/p/p8.jpg",
      alt: "A white terraced apartment tower against a deep blue sky",
    },
    motion: {
      video: { src: "/areas/video/kandivali.mp4", poster: "/areas/video/kandivali-poster.jpg" },
      map: {
        station: { label: "Kandivali station", y: 330 },
        edges: { west: "creek", east: "forest" },
        metroWest: { label: "Metro Line 2A", stops: [{ label: "Shimpoli", y: 120 }, { label: "Kandivali West", y: 330 }, { label: "Dahanukarwadi", y: 470 }, { label: "Valnai", y: 585 }] },
        metroEast: { label: "Metro Line 7", stops: [{ label: "Magathane", y: 120 }, { label: "Poisar", y: 230 }, { label: "Akurli", y: 330 }, { label: "Kurar", y: 470 }, { label: "Dindoshi", y: 585 }] },
        pockets: [
          { label: "Charkop sectors", x: 150, y: 230 },
          { label: "Dahanukarwadi", x: 320, y: 250 },
          { label: "Mahavir Nagar", x: 300, y: 420 },
          { label: "Link Road towers", x: 310, y: 545, muted: true },
          { label: "Poisar", x: 440, y: 470, muted: true },
          { label: "Thakur Village", x: 740, y: 170 },
          { label: "Samata Nagar", x: 640, y: 300 },
          { label: "Akurli Road", x: 620, y: 420, muted: true },
          { label: "Lokhandwala, East", x: 700, y: 520 },
        ],
      },
      pockets: [
        { label: "Lokhandwala, East", value: 43700, note: "HomeBazaar, May 2026" },
        { label: "Mahavir Nagar, West", value: 36450, note: "Square Yards, 2026" },
        { label: "Thakur Village, East", value: 33050, note: "HomeBazaar, May 2026" },
        { label: "Samata Nagar, East", value: 29554, note: "HomeBazaar, May 2026" },
        { label: "Dahanukarwadi, West", value: 27750, note: "Square Yards, 2026" },
        { label: "Charkop Sectors 2 and 4, West", value: 26050, note: "25,950 to 26,150, Square Yards, October 2026" },
      ],
      pocketsNote: "Asking rates per square foot as reported, with the portal and month. Asking is not the registered price.",
      pocketScenes: [
        { kicker: "West · Gujarati heart", title: "Mahavir Nagar", text: "It is about 450 metres from the Kandivali West metro. It has the MCA gymkhana, good schools and a vegetarian Khau Galli across several lanes. The highest asking rate in the West.", image: { src: "/premium/metro-entrance.jpg", alt: "The concourse of a modern metro station" } },
        { kicker: "West · the MHADA grid", title: "Charkop", text: "Sectors have been cut by twelve metre roads and six metre lanes since 1986, with mangroves at Sector 8. Elsewhere in Kandivali West, in Ekta Nagar, the 53 society Chhatrapati Shivaji Raje Complex, another MHADA layout, is heading for cluster redevelopment, where several societies are rebuilt together. It would take most homes from about 225 to about 610 sq ft.", image: { src: "/premium/mumbai-aerial-green.jpg", alt: "Towers of the western suburbs among trees, with the creek and mangroves beyond" } },
        { kicker: "East · against the forest", title: "Thakur Village and Lokhandwala", text: "Thakur Village has about 50,000 people over two square kilometres, with wide internal roads and Thakur College since 1992. Lokhandwala Township beside it is the East's premium gated address.", image: { src: "/premium/u/tower-03.jpg", alt: "The city's towers glowing at night, seen from above" } },
        { kicker: "East · the new Kandivali", title: "Akurli Road", text: "Mahindra's plant has stood here since 1948. Beside it are Mahindra Vista, Godrej Reserve on 18.5 acres, Kalpataru and Lodha, with Growel's 101 at the highway end.", image: { src: "/premium/u/tower-14.jpg", alt: "A large residential complex with its windows lit at night" } },
      ],
      landmarks: [
        { kicker: "Kandivali East", title: "Growel's 101", text: "The East's mall on Akurli Road off the highway, with a PVR and more than a hundred brands.", image: { src: "/premium/towers-night-aerial.jpg", alt: "Residential towers lit at night beside the glowing line of the highway" } },
        { kicker: "Kandivali West", title: "Raghuleela Mega Mall", text: "Behind Poisar depot since 2009, with 800 shops and an INOX. It is the West's mall.", image: { src: "/premium/u/commercial-04.jpg", alt: "A bright modern office with rows of desks" } },
        { kicker: "Kandivali East", title: "The national park's edge", text: "Sanjay Gandhi National Park forms the East's boundary, and Thakur Village and Lokhandwala back straight onto it.", image: { src: "/premium/towers-dusk-aerial.jpg", alt: "Towers and societies rising out of dense green cover at dusk" } },
      ],
      rents: [
        { label: "1 BHK", value: 26500, note: "18,000 to 35,000 a month, West" },
        { label: "2 BHK", value: 50000, note: "35,000 to 65,000" },
        { label: "3 BHK", value: 77500, note: "60,000 to 95,000" },
      ],
      rentsNote: "Midpoints of asking rents, NoBroker 2026. Gross yield 3.81 percent in Kandivali West, Square Yards, October 2026.",
    },
    figuresAsOf: "mid 2026",
    answer:
      "As of October 2026, Square Yards puts Kandivali West's average asking rate at 26,800 rupees per sq ft, or 27,200 for apartments. Mahavir Nagar asks near 36,450 and Charkop Sectors 2 and 4 ask 25,950 to 26,150. Kandivali East averaged about 31,750 in September 2026. These are asking rates, not prices paid.",
    intro: [
      "Kandivali is where most of the new launch activity in our patch sits. It is also home to some of the most settled family pockets in the western suburbs.",
      "We have worked both sides of the tracks since 1996. This guide shows the place as we know it, with the figures dated.",
    ],
    sections: [
      {
        heading: "The lie of the land",
        scene: "map",
        body: [
          "Kandivali sits between Malad and Borivali, divided by the railway.",
          "The West runs past S.V. Road and New Link Road to the Charkop sectors and the creek.",
          "The East runs to the highway and on to the edge of the national park. Thakur Village and Lokhandwala Township sit against the forest there.",
        ],
      },
      {
        heading: "Property rates in Kandivali West, pocket by pocket",
        scene: "pockets",
        body: [
          "Kandivali West averaged 26,800 rupees per sq ft in October 2026 on Square Yards' figures, and 27,200 for apartments. Charkop Sector 2 asked 25,950 and Mahavir Nagar near 36,450.",
          "Mahavir Nagar is the West's best known address and its highest asking rate. The metro is 450 metres away. Its Khau Galli, a street of food stalls, is one people cross suburbs for.",
        ],
        bullets: [
          "Charkop's MHADA sectors cost about 30 percent less than Mahavir Nagar.",
          "Thakur Village in the East is the planned suburb, with wide roads and its own schools.",
          "Lokhandwala is the East's premium gated address.",
          "Akurli Road is where the new towers are rising.",
        ],
        invite: {
          hook: "Mahavir Nagar and Charkop are twenty minutes apart and about 30 percent apart in price. If you are choosing between a smaller flat in one and a larger one in the other, we have that conversation every week.",
          button: "Talk through the pockets",
          message: "Hi Shree Giriraj, I am looking at Kandivali with a budget of about ___. Which pockets should I be seeing?",
        },
      },
      {
        heading: "What a 1, 2 or 3 BHK costs in Kandivali West",
        body: [
          "At Square Yards' October 2026 apartment average of 27,200 rupees per sq ft, here is what each size asks. Charkop sits below these figures and Mahavir Nagar above.",
        ],
        bullets: [
          "1 BHK, 400 to 450 sq ft: about ₹1.09 to ₹1.22 crore, or ₹1.04 to ₹1.18 crore in Charkop Sectors 2 and 4.",
          "2 BHK, about 700 sq ft: about ₹1.90 crore, rising to about ₹2.55 crore in Mahavir Nagar.",
          "3 BHK, about 950 sq ft: about ₹2.58 crore, rising to about ₹3.46 crore in Mahavir Nagar.",
        ],
        after: [
          "These are asking figures, not prices paid. Stamp duty adds 6 percent for most buyers, and registration up to 30,000 rupees. For a launch, Jaswanti Jewel off M. G. Road starts from ₹2.92 crore as of October 2026.",
        ],
        links: [
          { href: "/areas/kandivali/flats-for-sale", label: "Flats for sale in Kandivali West, by pocket and size" },
          { href: "/projects#kandivali-west", label: "New projects in Kandivali West, compared" },
          { href: "/blog/1-bhk-price-borivali-kandivali-malad", label: "1 BHK price, down payment and EMI" },
          { href: "/blog/buy-first-flat-in-mumbai", label: "Buying your first flat in Mumbai, step by step" },
        ],
        invite: {
          hook: "Tell us the size, the budget and the pocket. We send the Kandivali West flats that fit, usually the same day.",
          button: "Get matching flats",
          message: "Hi Shree Giriraj, I am looking to buy a ___ BHK in Kandivali West. My budget is about ___. Can you send me what fits?",
        },
      },
      {
        heading: "Green, shopping and daily life",
        scene: "landmarks",
        body: [
          "The national park forms the East's boundary. Charkop's mangroves form the West's.",
          "Each side has its own mall, schools and hospitals. That is why families who settle in Kandivali tend to stay.",
        ],
      },
      {
        heading: "Buying a new launch in Kandivali, well",
        body: [
          "Most of our new project bookings happen in Kandivali. Here is what we do for you:",
        ],
        bullets: [
          "We check the drawing against the sanctioned plan, which is the plan the municipality approved.",
          "We check the promise against the MahaRERA registration, which carries the declared possession date.",
          "We show you the view from your floor, not the sample flat's. In a tall tower the floor band moves the price more than the carpet area does.",
        ],
        invite: {
          hook: "Comparing two launches on brochure price? The floor, the payment plan and the possession date on the RERA page change the real number. Send us the two project names and we will do the comparison, free.",
          button: "Compare two launches",
          message: "Hi Shree Giriraj, I am comparing new launches in Kandivali: ___ and ___. Can you help me judge them?",
        },
      },
      {
        heading: "Renting in Kandivali",
        scene: "rents",
        body: [
          "The West rents to families and to professionals working along the metro. The East rents to families who want Thakur Village's roads and schools.",
          "Deposits are two to three months' rent in the newer societies. We settle the society's answer first. We also register the leave and licence agreement, the standard Mumbai rent agreement, as part of every tenancy.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the property rate in Kandivali West per sq ft?",
        a: "Kandivali West averaged 26,800 rupees per sq ft in October 2026 on Square Yards' figures, and 27,200 for apartments. Mahavir Nagar is near 36,450, Dahanukarwadi about 27,750 and Charkop Sectors 2 and 4 are 25,950 to 26,150. The government's registration rate for the West was 18,450. Asking is not the registered price.",
      },
      {
        q: "Which pocket of Kandivali West asks the least, and which the most?",
        a: "Mahavir Nagar asks the most in Kandivali West, near 36,450 rupees per sq ft on Square Yards' figures read in September 2026. Charkop Sector 2 asks the least of the main pockets, at 25,950 in October 2026, which is about 30 percent less. Dahanukarwadi, near 27,750, and Charkop Sector 3, near 27,700, sit in between.",
      },
      {
        q: "Are Kandivali West's rates what flats actually sell for?",
        a: "No. Square Yards' 26,800 rupees per sq ft (27,200 for apartments, October 2026) and Mahavir Nagar's 36,450 are asking rates. The price a flat registers at is usually lower, and it moves with the building's age, the floor and how the society is run. The government's registration rate for the West, 18,450, is a separate figure that stamp duty is checked against.",
      },
      {
        q: "Is Mahavir Nagar in Kandivali West worth the higher price?",
        a: "For many families, yes. Mahavir Nagar is about 450 metres from the Kandivali West metro, with good schools, the MCA gymkhana and a vegetarian Khau Galli across several lanes. It asks near 36,450 rupees per sq ft, while Charkop's MHADA sectors cost about 30 percent less. If the budget is tighter, Dahanukarwadi and Charkop give more space for the money a short ride away.",
      },
      {
        q: "Is Kandivali West good for a first home?",
        a: "Yes, for many first time buyers. Kandivali is where most new launch activity in our patch sits, so there is the most to compare, and settled older pockets like Charkop cost less. A new build needs different checks from a resale, mostly the MahaRERA registration and what is committed in writing.",
      },
      {
        q: "Does Kandivali West have a metro?",
        a: "Yes, Kandivali has two metro lines. Metro Line 2A along New Link Road stops at Kandivali West and Dahanukarwadi. Metro Line 7 along the highway stops at Poisar and Akurli in the East. Both opened in April 2022 and connect to Line 1 for Andheri and the airport route.",
      },
      {
        q: "Is Charkop in Kandivali West?",
        a: "Yes. Charkop is a planned MHADA layout on the western side of Kandivali, with sectors cut by twelve metre roads and six metre lanes since 1986, and mangroves at Sector 8. Sectors 2 and 4 ask 25,950 to 26,150 rupees per sq ft and Sector 3 about 27,700. Charkop's row houses sit in the same MHADA layout, and their resale follows the Board's transfer rules.",
      },
      {
        q: "How do I check a new launch in Kandivali West?",
        a: "Check the drawing against the sanctioned plan, which is the plan the municipality approved. Then check the promise against the MahaRERA registration, which carries the declared possession date. When comparing two launches, look at the payment plan and the possession date on the RERA page as well as the brochure price, because they change the real number.",
      },
    ],
    sources: [
      { label: "Wikipedia, Kandivali: origins, name, pockets and roads", url: "https://en.wikipedia.org/wiki/Kandivali" },
      { label: "Wikipedia, Kandivli railway station, opened 1907", url: "https://en.wikipedia.org/wiki/Kandivli_railway_station" },
      { label: "Wikipedia, Mahavir Nagar", url: "https://en.wikipedia.org/wiki/Mahavir_Nagar" },
      { label: "Charkop sites and services scheme, 1986, MHADA layout", url: "https://www.slideshare.net/slideshow/charkop-sector-1-sites-services-scheme-1/33065368" },
      { label: "Dwello, 28 January 2026, Chhatrapati Shivaji Raje Complex: 53 MHADA societies, 3,488 families, 225 sq ft homes, about 610 sq ft proposed", url: "https://dwello.in/news/kandivalis-big-upgrade-53-residential-societies-eye-cluster-redevelopment-plans" },
      { label: "Housing.com, Chatrapati Shivaji Raje Complex, Ekta Nagar, Kandivali West", url: "https://www.housing.com/in/buy/projects/page/237046-chatrapati-shivaji-raje-complex-by-reputed-builder-in-kandivali-west" },
      { label: "Thakur Group, about the company and Thakur Village", url: "https://www.thakurgroupofcos.com/about/index.html" },
      { label: "Wikipedia, Yellow Line (Metro 2A) stations and dates", url: "https://en.wikipedia.org/wiki/Yellow_Line_(Mumbai_Metro)" },
      { label: "Wikipedia, Line 7 (Mumbai Metro) stations and dates", url: "https://en.wikipedia.org/wiki/Line_7_(Mumbai_Metro)" },
      { label: "Square Yards, Kandivali West property rates: average 26,800 rupees per sq ft (27,200 for apartments), Charkop sectors and registration rate, October 2026 (read 16 November 2026)", url: "https://www.squareyards.com/property-rates/kandivali-west-mumbai" },
      { label: "Square Yards, Kandivali East property rates: average 31,750 rupees per sq ft, September 2026 (read 16 November 2026)", url: "https://www.squareyards.com/property-rates/kandivali-east-mumbai" },
      { label: "HomeBazaar, property rates in Kandivali by pocket, 28 May 2026", url: "https://www.homebazaar.com/knowledge/latest-property-rates-in-kandivali/" },
      { label: "NoBroker, Kandivali West locality report, rents", url: "https://www.nobroker.in/locality-iq/kandivali-west-mumbai-liqlt" },
      { label: "Business Standard, 13 February 2025, Mahindra Vista phase 2 launch", url: "https://www.business-standard.com/content/press-releases-ani/mahindra-lifespaces-announces-phase-2-launch-of-mahindra-vista-in-kandivali-east-125021300912_1.html" },
      { label: "Realty and More, 27 May 2026, Arkade's Ashok Nagar cluster redevelopment", url: "https://realtynmore.com/arkade-developers-secure-project-in-kandivali-east/" },
      { label: "Mumbai Live, 16 September 2026, Shatabdi Hospital rebuild", url: "https://www.mumbailive.com/en/health/kandivali-shatabdi-hospital-will-be-a-super-speciality-60319" },
    ],
  },

  malad: {
    longName: "Malad",
    h1: "Malad West property rates and area guide",
    place: "Malad West",
    updatedOn: "16 November 2026",
    metaTitle: "Malad West property rates per sq ft 2026",
    seoDescription:
      "Malad West property rates per sq ft, checked November 2026, pocket by pocket from Evershine Nagar to Orlem, with 1, 2 and 3 BHK prices and rents.",
    metaDescription:
      "Malad West and East, pocket by pocket: Mindspace, Evershine Nagar, Orlem, Marve Road, Rani Sati Marg, Kurar and Dindoshi. With 2026 asking rates and rents, the metro, the coastal road plans, and who really rents here.",
    hero: {
      src: "/areas/malad-towers.jpg",
      alt: "Modern high rise towers in Mumbai seen from a railway platform with greenery in the foreground",
    },
    motion: {
      video: { src: "/areas/video/malad.mp4", poster: "/areas/video/malad-poster.jpg" },
      map: {
        station: { label: "Malad station", y: 330 },
        edges: { west: "sea", east: "hills" },
        metroWest: { label: "Metro Line 2A", stops: [{ label: "Dahanukarwadi", y: 120 }, { label: "Valnai", y: 230 }, { label: "Malad West", y: 330 }, { label: "Lower Malad", y: 450 }, { label: "Bangur Nagar", y: 580 }] },
        metroEast: { label: "Metro Line 7", stops: [{ label: "Akurli", y: 120 }, { label: "Kurar", y: 230 }, { label: "Dindoshi", y: 400 }, { label: "Aarey", y: 560 }] },
        pockets: [
          { label: "Mindspace", x: 215, y: 250 },
          { label: "Link Road belt", x: 260, y: 340 },
          { label: "Evershine Nagar", x: 320, y: 460 },
          { label: "Orlem", x: 300, y: 140 },
          { label: "Marve Road", x: 130, y: 385, muted: true },
          { label: "Jankalyan Nagar", x: 135, y: 500, muted: true },
          { label: "Malad East", x: 630, y: 330 },
          { label: "Kurar", x: 700, y: 200, muted: true },
          { label: "Dindoshi", x: 720, y: 470 },
        ],
      },
      pockets: [
        { label: "Evershine Nagar, West", value: 32000, note: "Dwello, 2026" },
        { label: "Malad West average", value: 30800, note: "Square Yards, September 2026; 28,250 on its overview, November 2026" },
        { label: "Malad West resale, carpet", value: 27000, note: "Mumbai Property Exchange and PropertyPistol, July and September 2026" },
        { label: "Malad East average", value: 30400, note: "Square Yards, 2026" },
        { label: "Dindoshi, East", value: 37500, note: "25,000 to 50,000, NoBroker" },
        { label: "Jankalyan Nagar, West", value: 14543, note: "10,666 to 23,846, NoBroker" },
      ],
      pocketsNote: "Asking rates per square foot as reported, with the portal and month. Asking is not the registered price.",
      pocketScenes: [
        { kicker: "West · the office district", title: "Mindspace and the Link Road belt", text: "Paradigm Mindspace has stood here since 2004. It has 0.8 million square feet leased to JP Morgan, Tech Mahindra and Concentrix, 100 percent committed at 30 September 2026, with Inorbit and Infiniti beside it. Its workforce is Malad's largest source of tenants.", image: { src: "/premium/u/commercial-05.jpg", alt: "A minimalist showroom behind a full glass front" } },
        { kicker: "West · the premium pocket", title: "Evershine Nagar", text: "Lodha Raj Infinia, Narang Vivenda and Arkade Eden stand near New Link Road and the Malad West metro. Asking rates run around 32,000 rupees per square foot.", image: { src: "/premium/apartments-palms.jpg", alt: "An elegant residential building with balconies and palm trees" } },
        { kicker: "West · the village heart", title: "Orlem and Marve Road", text: "Once Valnai, the village on the curving path. It has the largest parish in the archdiocese by a 2004 census, and St. Anne's since 1916. Hockey and football are big here, and 15,000 people come to the Christmas midnight mass.", image: { src: "/premium/highrise-clear.jpg", alt: "High rise towers on the skyline under a clear sky" } },
        { kicker: "East · at the park's edge", title: "Rani Sati Marg and Dindoshi", text: "The main road from the station to the highway, now a metro hotspot. Dindoshi has the Infinity IT Park, the civil court and one of BEST's largest bus depots.", image: { src: "/premium/u/commercial-06.jpg", alt: "A domed glass commercial building in landscaped grounds" } },
      ],
      landmarks: [
        { kicker: "Marve Road", title: "Aksa Beach", text: "One of Mumbai's cleanest beaches, with about 15,000 visitors on a weekend and INS Hamla at one end. For sunsets, not swimming.", image: { src: "/areas/malad-beach.jpg", alt: "A purple sunset over a quiet Mumbai beach" } },
        { kicker: "Madh Island", title: "Madh Fort and the Versova ferry", text: "A seventeenth century Portuguese watchtower under Air Force control. A five minute ferry runs to Versova, and a bridge was cleared in September 2026 for 2029.", image: { src: "/premium/boats-harbour.jpg", alt: "Brightly painted fishing boats moored in a harbour under a blue sky" } },
        { kicker: "Marve Road", title: "Marve and Manori", text: "Marve is the quieter beach, with the ferry across the creek to Manori.", image: { src: "/premium/palms-shore.jpg", alt: "Surf running up a quiet beach lined with coconut palms" } },
      ],
      rents: [
        { label: "1 BHK", value: 37500, note: "25,000 to 50,000 a month, East" },
        { label: "2 BHK", value: 63500, note: "45,000 to 82,000, East" },
        { label: "3 BHK", value: 80000, note: "60,000 to 1 lakh, West" },
      ],
      rentsNote: "Midpoints of asking rents, NoBroker April 2026 and Broker Network July 2026. Yields reported at 3 to 4 percent gross.",
    },
    figuresAsOf: "September to November 2026",
    answer:
      "Malad West asks 28,250 to 30,800 rupees per sq ft on Square Yards' figures: 30,800 in its September 2026 table and 28,250 on its overview page, read 16 November 2026. Resale flats alone ask about 27,000 per sq ft of carpet. Evershine Nagar is near 32,000. These are asking rates, not prices paid.",
    intro: [
      "Malad is the most investor driven of the three suburbs we work in. That is not a warning. It is a different market.",
      "You are more often buying alongside people who will never live in the flat. That shows in how quickly good stock moves and how the price is set.",
      "We have worked here since 1996, and the tenant profile is the thing we know best.",
    ],
    sections: [
      {
        heading: "The lie of the land",
        scene: "map",
        body: [
          "The railway divides Malad.",
          "The West stretches from the station past Link Road to Mindspace, then down Marve Road to the beaches and Madh Island.",
          "The East climbs from the station to the highway and Dindoshi at the park's edge.",
        ],
      },
      {
        heading: "Property rates in Malad West, pocket by pocket",
        scene: "pockets",
        body: [
          "Square Yards listed Malad West at 30,800 rupees per sq ft for September 2026, and its overview page showed 28,250 on 16 November 2026. Resale listings alone ask about 27,000 per sq ft of carpet, on Mumbai Property Exchange and PropertyPistol in July and September 2026. Each portal measures its own way, so we show all three, named.",
          "Mindspace is the reason Malad rents. It is an office district that was 100 percent committed at 30 September 2026, on Mindspace Business Parks REIT's own figures. Its workforce wants to live a short auto ride away.",
        ],
        bullets: [
          "Evershine Nagar is the premium pocket beside it.",
          "The Link Road belt carries the large newer complexes.",
          "In the East, Rani Sati Marg and Dindoshi have become metro hotspots.",
        ],
        invite: {
          hook: "Buying to let near Mindspace? The tenant is usually a specific kind of person, and the rent they pay is a specific number. Tell us the building and we will tell you who rents there and at what, before you commit.",
          button: "Ask who rents here",
          message: "Hi Shree Giriraj, I am looking at a flat to let out in Malad West, near ___. Who is the realistic tenant and what would it rent for?",
        },
      },
      {
        heading: "What a 1, 2 or 3 BHK costs in Malad West",
        body: [
          "At Square Yards' 28,250 to 30,800 rupees per sq ft, here is what each size asks. Resale buildings sit below these figures and Evershine Nagar above.",
        ],
        bullets: [
          "1 BHK, 400 to 450 sq ft: about ₹1.13 to ₹1.39 crore.",
          "2 BHK, about 700 sq ft: about ₹1.98 to ₹2.16 crore, or about ₹2.24 crore in Evershine Nagar.",
          "3 BHK, about 950 sq ft: about ₹2.68 to ₹2.93 crore, or about ₹3.04 crore in Evershine Nagar.",
        ],
        after: [
          "These are asking figures, not prices paid. Square Yards listed 10 newly launched and 17 under construction projects in Malad West on 16 November 2026. Send us your budget and we share the ones that fit, each with its MahaRERA registration checked.",
        ],
        links: [
          { href: "/areas/malad/flats-for-sale", label: "Flats for sale in Malad West, by pocket and size" },
          { href: "/blog/1-bhk-price-borivali-kandivali-malad", label: "1 BHK price, down payment and EMI" },
          { href: "/blog/buy-first-flat-in-mumbai", label: "Buying your first flat in Mumbai, step by step" },
          { href: "/projects", label: "New projects in Kandivali West and Borivali West" },
        ],
        invite: {
          hook: "Tell us the size, the budget and whether it is to live in or to let. We send the Malad West flats that fit, usually the same day.",
          button: "Get matching flats",
          message: "Hi Shree Giriraj, I am looking to buy a ___ BHK in Malad West, to live in / to let. My budget is about ___. Can you send me what fits?",
        },
      },
      {
        heading: "Orlem, Marve Road and the coast",
        scene: "landmarks",
        body: [
          "Orlem is Malad's East Indian heart. Marve Road runs on past it to Aksa, Marve and Madh Island.",
          "The Bombay High Court cleared the Madh to Versova bridge in September 2026, and it is targeted for 2029. It would turn a 21 kilometre drive into a few minutes.",
        ],
      },
      {
        heading: "Who really rents here, and what that means for a landlord",
        scene: "rents",
        body: [
          "Vacancy stays low across the Link Road belt. Gross yields of three to four percent on 2026 figures are among the better in this belt. Gross yield is the yearly rent as a share of the price.",
          "The number to plan on is the net one. That is after society charges, property tax and a month of vacancy at tenant changes.",
          "Our rental yield calculator does the first pass. We do the second with the building's real outgoings.",
        ],
        invite: {
          hook: "In Malad, a flat that rents in a week and one that sits for two months usually differ by lane and floor, not by price. Tell us what you are looking at and we will tell you which it is.",
          button: "Check a flat's rentability",
          message: "Hi Shree Giriraj, I am considering a flat in ___ in Malad as an investment. How quickly would it rent and to whom?",
        },
      },
      {
        heading: "What we check before you buy here",
        body: [
          "Before a price is agreed, we check these:",
        ],
        bullets: [
          "Title, which shows who legally owns the flat.",
          "The society's no objection certificate (NOC).",
          "The conveyance position, which is whether the land has been transferred to the society.",
          "The occupancy certificate, which is the municipality's permission to live in the building.",
          "Carpet area as RERA defines it.",
          "Stamp duty and registration, in rupees.",
        ],
        after: [
          "For a landlord, we also check what a tenant asks about. That means water timing, parking, the society's rules on tenants, and the walk to the office or the metro.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the property rate in Malad West per sq ft?",
        a: "Malad West asks 28,250 to 30,800 rupees per sq ft on Square Yards' figures, read 16 November 2026. Resale flats alone ask about 27,000 per sq ft of carpet, on Mumbai Property Exchange and PropertyPistol listings. Evershine Nagar is near 32,000 on Dwello's figures. These are asking rates, not prices paid.",
      },
      {
        q: "Which pocket of Malad West asks the least, and which the most?",
        a: "Evershine Nagar asks the most of the main Malad West pockets, near 32,000 rupees per sq ft on Dwello's 2026 figures. Jankalyan Nagar asks the least, at 10,666 to 23,846 on NoBroker's figures. Broker Network's July 2026 guide puts resale flats at 14,000 to 24,000 and new flats at 18,000 to 30,000, so the age of the building matters as much as the pocket.",
      },
      {
        q: "Are Malad West's rates what flats actually sell for?",
        a: "No. They are asking rates, and each portal measures them its own way: Square Yards shows 30,800 rupees per sq ft in its September 2026 table and 28,250 on its overview page, while resale listings alone ask about 27,000 per sq ft of carpet. The price a flat registers at is usually lower and moves with the building's age, the floor and how the society is run.",
      },
      {
        q: "Is Malad West dearer than Borivali West?",
        a: "No, the two are level. On Square Yards' figures, Malad West asks 28,250 to 30,800 rupees per sq ft and Borivali West averaged 30,750 in September 2026. Malad East averaged about 30,400, in the same band. The pocket and the building's age matter far more than the suburb name.",
      },
      {
        q: "Is Malad West a good rental investment?",
        a: "The Mindspace corridor keeps demand steady, so vacancy is usually not the problem. Gross yields of three to four percent on 2026 figures are among the better in this belt. Gross yield is the yearly rent as a share of the price. The thing to check is who the realistic tenant is and what they will pay over three years, net of outgoings.",
      },
      {
        q: "What is Mindspace in Malad West?",
        a: "Mindspace is an office district in Malad West on the Goregaon Malad Link Road. Paradigm Mindspace Malad is part of Mindspace Business Parks REIT. It has about 0.8 million square feet leased to firms including JP Morgan, Tech Mahindra and Concentrix, with Inorbit and Infiniti malls beside it. Its workforce is the largest single source of tenants in Malad.",
      },
      {
        q: "Which metro stations serve Malad West?",
        a: "Metro Line 2A serves Malad West, with stops at Dahanukarwadi, Valnai, Malad West, Lower Malad and Bangur Nagar. The Malad West station is near New Link Road and the Evershine Nagar buildings. Across the tracks, Metro Line 7 serves Malad East along Rani Sati Marg, with stops at Kurar and Dindoshi.",
      },
      {
        q: "What is Orlem in Malad West known for?",
        a: "Orlem is Malad's East Indian heart, once the village of Valnai. It has the largest parish in the archdiocese by a 2004 census, St. Anne's since 1916, and a strong hockey and football culture. Marve Road runs on past it to Aksa Beach and Madh Island, where a bridge to Versova was cleared in September 2026 and is targeted for 2029.",
      },
    ],
    sources: [
      { label: "Wikipedia, Malad: ward, pin codes and communities", url: "https://en.wikipedia.org/wiki/Malad" },
      { label: "Wikipedia, Orlem: origins, parish and community", url: "https://en.wikipedia.org/wiki/Orlem" },
      { label: "Our Lady of Lourdes Church, Orlem, parish history", url: "https://www.ourladyoflourdeschurchorlem.com/history" },
      { label: "Mindspace Business Parks REIT, Paradigm Mindspace Malad", url: "https://www.mindspacereit.com/portfolio/mumbai-paradigm-mindspace-malad" },
      { label: "Wikipedia, Inorbit Mall and Infiniti Mall", url: "https://en.wikipedia.org/wiki/Inorbit_Mall" },
      { label: "Wikipedia, Aksa Beach", url: "https://en.wikipedia.org/wiki/Aksa_Beach" },
      { label: "Free Press Journal, 9 September 2026, Bombay High Court clears the Madh Versova bridge", url: "https://www.freepressjournal.in/mumbai/versova-madh-island-bridge-bombay-hc-clears-way-21-km-journey-to-shrink-to-15-km" },
      { label: "Free Press Journal, Coastal Road North: route, cost and timeline", url: "https://www.freepressjournal.in/mumbai/mumbai-coastal-road-north-project-bmc-fast-tracks-vdblr-land-acquisition-work-to-begin-outside-crz-zones" },
      { label: "Wikipedia, Line 2A (Mumbai Metro) and Malad West metro station", url: "https://en.wikipedia.org/wiki/Malad_West_metro_station" },
      { label: "Square Yards, Malad West overview: average sale price 28,250 rupees per sq ft, 10 new launches and 17 projects under development (read 16 November 2026)", url: "https://www.squareyards.com/malad-west-in-mumbai-overview-924" },
      { label: "Square Yards, Kandivali East property rates page, listing Malad West at 30,800 and Malad East at 30,400 rupees per sq ft, September 2026", url: "https://www.squareyards.com/property-rates/kandivali-east-mumbai" },
      { label: "Square Yards, Malad East overview and rates, 2026", url: "https://www.squareyards.com/malad-east-in-mumbai-overview-892" },
      { label: "Broker Network, Malad West rates and locality guide: new flats 18,000 to 30,000 and resale 14,000 to 24,000 rupees per sq ft, 2 and 3 BHK rents, July 2026 (read 16 November 2026)", url: "https://brokernetwork.in/malad-west-mumbai-property-rates-locality-guide-pros-cons-2026/" },
      { label: "NoBroker, Malad East locality report, April 2026", url: "https://www.nobroker.in/locality-iq/malad-east-malad-mumbai-liqlt" },
      { label: "Ruparel, is Malad West still a good location to buy in 2026, citing 99acres data", url: "https://ruparel.in/blog/is-malad-west-still-a-good-location-to-buy-a-flat-in-2026-or-has-it-peaked" },
      { label: "Dwello, Evershine Nagar overview and rents", url: "https://dwello.in/locations/evershine-nagar-malad-west-mumbai-overview" },
      { label: "MHADA, Gaikwad Nagar Malvani transit camp redevelopment", url: "https://www.mhada.gov.in/en/node/1582" },
      { label: "LBB, Orlem church at Christmas", url: "https://lbb.in/mumbai/orlem-church-malad-9f3405/" },
    ],
  },
};

export const AREAS: AreaPage[] = AREA_PANELS.map((p: AreaPanel) => ({
  slug: p.slug,
  name: p.name,
  ...PAGES[p.slug],
}));

export const AREA_SLUGS = AREAS.map((a) => a.slug);

export function getArea(slug: string): AreaPage | undefined {
  return AREAS.find((a) => a.slug === slug);
}

export function getAreaPanel(slug: string): AreaPanel | undefined {
  return AREA_PANELS.find((p) => p.slug === slug);
}

/**
 * A page with no outstanding input block is finished and may be indexed.
 * Anything still carrying one is served noindex, so a half written page can be
 * reviewed on a preview without competing for the query it is aimed at.
 */
export function areaIsComplete(a: AreaPage): boolean {
  return !a.sections.some(isInputBlock);
}
