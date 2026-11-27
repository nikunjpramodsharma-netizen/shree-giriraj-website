/**
 * Copy for the homepage sections added in the 2026 rebuild.
 *
 * LOCALE NOTE. This content is deliberately English only and lives here rather
 * than in `messages/*.json`. Duplicating several hundred words of English into
 * hi, mr and gu just to keep the shape symmetrical would give three locales a
 * homepage that is half translated and hide the fact that it is untranslated.
 * Keeping it in one typed file makes the translation job a single visible
 * task later, either by moving these strings into `messages/` or into Sanity
 * so they can be edited without a deploy.
 *
 * The older sections (services intro, compare, areas headings, FAQ, lead form)
 * remain on next-intl and are translated in all four locales.
 *
 * PLACEHOLDER PHOTOGRAPHY throughout `/public/sections`. Stock images, not
 * Borivali, Kandivali or Malad. Replace before launch.
 */

export type Check = { n: string; title: string; body: string };

/** Section 02. The payoff for the hero's claim. Written to be replaced with the owner's own words. */
export const CHECKS: Check[] = [
  {
    n: "01",
    title: "Who actually owns it",
    body: "We meet the owner and see the ownership papers before you see the flat. So the person you sign with is entitled to let it.",
  },
  {
    n: "02",
    title: "Whether the society will register you",
    body: "Some older societies in Chikoowadi have their own views on tenants, single people included. We ask the society before the first visit, so the buildings you see are ones that will welcome you.",
  },
  {
    n: "03",
    title: "Water timing, not water supply",
    body: "Every building has water. Before you visit, we tell you at what hour and for how long. It is the thing you will notice every morning.",
  },
  {
    n: "04",
    title: "What the parking allotment really is",
    body: "We confirm in writing the parking the society will actually allot you. So the space in the brochure is the space you park in.",
  },
  {
    n: "05",
    title: "Where redevelopment really stands",
    body: "Every suburb has buildings where redevelopment has been next year for a while. We tell you what stage a building has really reached. It changes what the flat is worth, and what you should pay.",
  },
  {
    n: "06",
    title: "What the deposit actually means here",
    body: "Two to three months' rent is the norm in newer societies here, more in some older buildings. We tell you the going rate for the building before you negotiate. So you pay what the street pays, and not a rupee more.",
  },
];

/**
 * Route readiness gates. The homepage links into /areas/[slug] and
 * /blog/[slug] as part of its internal linking job, but those pages do not
 * exist yet and shipping links to 404s is worse than shipping no link.
 * Flip each to true in the same commit that creates the pages.
 */
// The /areas/[slug] pages exist as of 1 September 2026. Several are still
// drafts and carry noindex on the page itself, but they are real pages and
// linking to them beats the switcher going nowhere.
export const AREA_PAGES_READY = true;

export type AreaPanel = {
  slug: string;
  name: string;
  image: string;
  body: string;
  stats: { value: string; label: string }[];
  watch: string;
};

/**
 * Section 03. The tiles used to show DataForSEO search volumes and ad costs,
 * which are planning data for us and meaningless to a visitor ("140/mo,
 * searches, Borivali West" answered a question nobody on the page had). They
 * now show what a buyer actually wants at a glance: the resale asking rate
 * per square foot of carpet (Mumbai Property Exchange, resale offered
 * median, week ending 15 November 2026, refreshed 16 November 2026 to match
 * the carpet area article) and the new launch asking band
 * (Mumbai Property Exchange and PropertyPistol, September 2026). Asking, not
 * registered, and the labels say so. Every panel shows both sides of its
 * suburb; "Since 1996" was dropped from the Borivali row because the site
 * header already says it and it left East uncovered. Refresh when the blog's carpet area
 * table is refreshed; the two must agree.
 */
/** Shown under the panel figures wherever they appear, so each number carries its source and date. */
export const AREA_STATS_SOURCE =
  "Mumbai Property Exchange resale medians, week ending 15 November 2026, and PropertyPistol new launch bands, September 2026. Asking rates, not prices paid.";

export const AREA_PANELS: AreaPanel[] = [
  {
    slug: "borivali-west",
    name: "Borivali",
    image: "/premium/u/mumbai-aerial-cloudy.jpg",
    body: "Our home turf. Resale, rentals and investment advice across Borivali West and East, from Chikoowadi to the station belt. The pocket you choose matters more here than the building does.",
    stats: [
      { value: "₹36,228", label: "Resale asking, per sq ft carpet, West" },
      { value: "₹34,091", label: "Resale asking, per sq ft carpet, East" },
      { value: "₹25k to 35k", label: "New launch asking, per sq ft, both sides" },
    ],
    watch:
      "The station belt and the Link Road side are two different markets at the same price. We help you pick the one that fits how you actually live.",
  },
  {
    slug: "kandivali",
    name: "Kandivali",
    image: "/premium/u/mumbai-aerial-day.jpg",
    body: "Premium new launches and family homes off M.G. Road and Link Road, including Jaswanti Jewel. The strongest new build activity of the three, which means the widest choice for a first buyer.",
    stats: [
      { value: "₹29,201", label: "Resale asking, per sq ft carpet, West" },
      { value: "₹32,150", label: "Resale asking, per sq ft carpet, East" },
      { value: "₹24k to 45k", label: "New launch asking, per sq ft, East" },
    ],
    watch:
      "In a tall tower the floor band changes the price more than the carpet area does. We show you the view at your floor, not at the sample flat.",
  },
  {
    slug: "malad",
    name: "Malad",
    image: "/premium/p/p6.jpg",
    body: "Growing residential and commercial options near Mindspace and the Link Road corridor. More investor money here than in the other two, which moves the price differently.",
    stats: [
      { value: "₹32,546", label: "Resale asking, per sq ft carpet, West" },
      { value: "₹30,591", label: "Resale asking, per sq ft carpet, East" },
      { value: "₹24k to 33k", label: "New launch asking, per sq ft, West" },
    ],
    watch:
      "The Mindspace office district keeps rental demand steady. We tell you who the realistic tenant is and what they pay. So the rent you plan on is the rent you get.",
  },
];

export type ServicePanel = {
  n: string;
  slug: string;
  title: string;
  image: string;
  lead: string;
  body: string;
};

/**
 * Section 05. Order is commercial, not search driven: resale leads because it
 * is the main business. Rentals and interiors carry more search volume and
 * lead on the service pages and in ads instead.
 *
 * IMAGES. Each panel now carries a different photograph from the service page
 * it opens, so the click shows the reader something new rather than the same
 * picture again. See HERO_IMAGE in the service route for how the pairs were
 * chosen.
 *
 * The panel shape does the choosing as much as the subject does. The track
 * renders one open panel of roughly square proportion and six vertical strips
 * about a fifth as wide, so an image has to survive being cut to a narrow
 * centre slice. That is why the panels are the simpler, more vertical half of
 * each pair, and the page heroes carry the wider scenes.
 *
 * All seven are 1100 by 1375, four to five, which gives the open panel width to
 * show and the strips height to keep. Pexels, 8 September 2026.
 *
 * Resale took four attempts. A close crop of a facade read as a wall, blocks
 * at dusk read as tired, a facade hung with laundry was honest and unsellable,
 * and a courtyard was handsome but empty. The brief that settled it came from
 * the owner: a big building, fifteen to twenty floors, a proper garden, and
 * life in it. The panel is now a tall Indian tower at golden hour and the page
 * carries the garden.
 */
export const SERVICE_PANELS: ServicePanel[] = [
  {
    n: "01",
    slug: "resale-flats",
    title: "Resale flats",
    image: "/sections/svc-resale.jpg",
    lead: "Our main business since 1996.",
    body: "Buying or selling ready to move homes across Borivali, Kandivali and Malad. Ownership papers, the society's no objection letter and dues are checked before a price is agreed. So the deal completes on the date you planned.",
  },
  {
    n: "02",
    slug: "rentals",
    title: "Rentals",
    image: "/premium/u/handover-04.jpg",
    lead: "The busiest thing we do, and how most people meet us first.",
    body: "Tenants and owners matched across all three suburbs, with a registered leave and licence agreement handled for you. We confirm the owner and the society's welcome before your first visit.",
  },
  {
    n: "03",
    slug: "new-project-bookings",
    title: "New project bookings",
    image: "/premium/u/tower-rising.jpg",
    lead: "Early access, and the floor that is worth it.",
    body: "Launch access through developers we deal with directly. You get the current price sheet, and a straight answer on which floor and view are worth the money.",
  },
  {
    n: "04",
    slug: "interiors",
    title: "Interiors and civil work",
    image: "/sections/svc-interiors.jpg",
    lead: "After the keys, the home you actually wanted.",
    body: "Fit outs and civil work once the flat is yours. An itemised estimate before you commit, and the society's permission handled. So the design that is drawn is the one that gets built.",
  },
  {
    n: "05",
    slug: "investment-advisory",
    title: "Investment advisory",
    image: "/sections/svc-investment.jpg",
    lead: "For buying to hold, not to live in.",
    body: "Which pocket, which building, and what the flat actually earns at the price being asked. We do the arithmetic on the real property, so you buy on numbers rather than on a suburb's reputation.",
  },
  {
    n: "06",
    slug: "commercial-plots",
    title: "Commercial and plots",
    image: "/sections/svc-commercial.jpg",
    lead: "Shops, offices and the rare genuine plot.",
    body: "Commercial space across Borivali, Kandivali and Malad, for businesses that need premises here and investors buying a unit to let. Approved use, society rules and frontage checked before you commit.",
  },
  {
    n: "07",
    slug: "mhada-paperwork",
    title: "MHADA paperwork",
    image: "/sections/svc-mhada.jpg",
    lead: "Transfer, NOC, heirs, regularisation.",
    body: "The permissions a MHADA flat needs before it is sold, let, mortgaged or passed to an heir. Filed as one complete application against the Board's own rules, and followed through until it is done.",
  },
];

export type Situation = {
  key: string;
  label: string;
  heading: string;
  body: string;
  /** What we handle for the reader in this situation. Used to be a warning. */
  help: string;
};

/** Section 04. The answer to a portal search box when you have no inventory to search. */
export const SITUATIONS: Situation[] = [
  {
    key: "buy",
    label: "Buy",
    heading: "Buying in {area}",
    body: "A resale flat comes with an established society and immediate possession. We check the ownership papers and the society's position before a price is agreed. So the deal you shake on is the deal that completes.",
    help:
      "We line up the society's no objection before you agree a price, which is what keeps a good deal on track.",
  },
  {
    key: "rent",
    label: "Rent",
    heading: "Renting in {area}",
    body: "Two to three months' deposit is the norm in newer societies here. We match you with owners we know and buildings that will register you. So the first flat you see is one you can take.",
    help:
      "We verify who owns the flat and who may let it. So your agreement is with the right person from day one.",
  },
  {
    key: "sell",
    label: "Sell",
    heading: "Selling in {area}",
    body: "A flat with its paperwork ready sells faster and closer to the asking price. We get the file in order before we list, so a serious buyer can move the day they appear.",
    help:
      "Society NOC and dues sorted before listing. That is what turns an offer into a registration.",
  },
  {
    key: "invest",
    label: "Invest in property here",
    heading: "Investing in {area}",
    body: "The same rate per square foot buys very different flats in different pockets. We show you what each one actually rents for, and to whom, so the numbers work before you commit.",
    help:
      "We compare buildings on rent, resale demand and the society, not on the rate alone.",
  },
  {
    key: "interiors",
    label: "Do interiors",
    heading: "Interiors in {area}",
    body: "You get an itemised estimate before any work starts, and we handle the society permission. So the design that is drawn is the design that gets built.",
    help:
      "We check the society's rules first, so nothing is drawn that cannot be built.",
  },
];

/**
 * The middle row: what kind of property.
 *
 * Kept separate from intent on purpose. "Buy" and "Plot" are answers to two
 * different questions, and putting them in one row asked the reader to hold
 * both at once. Splitting them also means the lead that reaches us says what
 * somebody wants AND what kind of thing it is, from clicks alone.
 *
 * `phrase` exists because the WhatsApp message is a sentence. "a flat" reads,
 * "a something else" does not.
 */
export type PropertyType = {
  key: string;
  label: string;
  phrase: string;
  note: string;
};

export const PROPERTY_TYPES: PropertyType[] = [
  {
    key: "flat",
    label: "Flat",
    phrase: "a flat",
    note: "A good society is half of a good flat. We tell you about the dues, the rules and the neighbours before you decide.",
  },
  {
    key: "bungalow",
    label: "Bungalow",
    phrase: "a bungalow",
    note: "With a bungalow you are buying the land as much as the house. We check the land title first, because that is where the value is.",
  },
  {
    key: "shop",
    label: "Shop or office",
    phrase: "a shop or office",
    note: "A shop or office is priced on what it can earn. We confirm the approved use and the frontage, so the unit works for the business you have in mind.",
  },
  {
    key: "plot",
    label: "Plot",
    phrase: "a plot",
    note: "With a plot the value is in the title, the zoning and what you may build. We check all three before you pay a token.",
  },
  {
    key: "other",
    label: "Something else",
    phrase: "something else",
    note: "Godown, garage, a share in a family property, something that does not fit a box. Tell us what it is and we will tell you what to check.",
  },
];

/** Property type is only a meaningful question for these three intents. */
export const TYPED_INTENTS = ["buy", "rent", "sell"] as const;

export const SITUATION_AREAS = [
  "Borivali",
  "Kandivali",
  "Malad",
  "Not sure yet",
] as const;

export type JournalTeaser = {
  kicker: string;
  title: string;
  blurb: string;
  image: string;
  slug: string;
};

/** Section 11. Placeholders until the real posts exist. Slugs match plan/03-content-plan.md. */

/**
 * Section 08. PLACEHOLDER NAMES. Nothing renders until real names replace
 * these, because an invented team is worse than no team section.
 */
export type TeamMember = { name: string; role: string };
export const TEAM: TeamMember[] = [
  { name: "[ NAME ]", role: "Founder. In Borivali property since 1996." },
  { name: "[ NAME ]", role: "Rentals and tenant relations." },
  { name: "[ NAME ]", role: "Investment advisory and society liaison." },
];

/** True once real names are in. Gates the team list so placeholders never ship. */
export const TEAM_IS_REAL = TEAM.every((m) => !m.name.includes("["));

/**
 * The homepage FAQs, in all four languages, brand level only. Rewritten on
 * 27 November 2026 to the FAQ bar: each answer opens with the direct answer,
 * carries a checkable fact and runs 40 to 80 words. Questions owned by a
 * deeper page (documents, stamp duty, deposit, selling, pricing) were
 * dropped from the homepage so the two do not compete for the same search.
 * The old Sanity FAQ documents are no longer read by the homepage.
 */
export type HomeFaqLocale = "en" | "hi" | "mr" | "gu";
export type HomeFaq = {
  id: string;
  question: Record<HomeFaqLocale, string>;
  answer: Record<HomeFaqLocale, string>;
};

/** The shared facts, passed in so this file does not import the site config. */
export function homeFaqs(site: {
  address: string;
  rera: string;
  officeSince: string;
}): HomeFaq[] {
  return [
    {
      id: "home-suburbs",
      question: {
        en: "Which suburbs does Shree Giriraj Real Estate cover?",
        hi: "श्री गिरिराज रियल एस्टेट किन उपनगरों में काम करता है?",
        mr: "श्री गिरिराज रिअल इस्टेट कोणत्या उपनगरांत काम करते?",
        gu: "શ્રી ગિરિરાજ રિયલ એસ્ટેટ કયા ઉપનગરોમાં કામ કરે છે?",
      },
      answer: {
        en: "Shree Giriraj Real Estate covers Borivali, Kandivali and Malad, on both the west and east sides of each, from its office in Chikoowadi, Borivali West. We buy, sell and let flats in those three suburbs. MHADA paperwork we handle for any Mumbai address, because every Mumbai Board file goes to the same Bandra East office.",
        hi: "श्री गिरिराज रियल एस्टेट बोरिवली, कांदिवली और मलाड में काम करता है, हर उपनगर के पश्चिम और पूर्व दोनों तरफ़, चिकूवाड़ी, बोरिवली वेस्ट के अपने दफ़्तर से। हम इन तीनों उपनगरों में फ्लैट खरीदने, बेचने और किराये पर देने में मदद करते हैं। MHADA के कागज़ात हम मुंबई के किसी भी पते के लिए संभालते हैं, क्योंकि मुंबई बोर्ड की हर फ़ाइल बांद्रा ईस्ट के उसी दफ़्तर में जाती है।",
        mr: "श्री गिरिराज रिअल इस्टेट बोरिवली, कांदिवली आणि मलाड येथे काम करते, प्रत्येक उपनगराच्या पश्चिम आणि पूर्व दोन्ही बाजूंना, चिकूवाडी, बोरिवली पश्चिम येथील आपल्या कार्यालयातून. या तिन्ही उपनगरांत आम्ही फ्लॅट विकत घेणे, विकणे आणि भाड्याने देणे यात मदत करतो. MHADA ची कागदपत्रे आम्ही मुंबईतील कोणत्याही पत्त्यासाठी सांभाळतो, कारण मुंबई मंडळाची प्रत्येक फाइल वांद्रे पूर्व येथील एकाच कार्यालयात जाते.",
        gu: "શ્રી ગિરિરાજ રિયલ એસ્ટેટ બોરીવલી, કાંદિવલી અને મલાડમાં કામ કરે છે, દરેક ઉપનગરની પશ્ચિમ અને પૂર્વ બંને બાજુ, ચિકુવાડી, બોરીવલી વેસ્ટની પોતાની ઑફિસથી. આ ત્રણેય ઉપનગરોમાં અમે ફ્લેટ ખરીદવા, વેચવા અને ભાડે આપવામાં મદદ કરીએ છીએ. MHADA ના કાગળો અમે મુંબઈના કોઈ પણ સરનામા માટે સંભાળીએ છીએ, કારણ કે મુંબઈ બોર્ડની દરેક ફાઇલ બાંદ્રા ઈસ્ટની એક જ ઑફિસમાં જાય છે.",
      },
    },
    {
      id: "home-services",
      question: {
        en: "Does Shree Giriraj Real Estate only handle resale flats?",
        hi: "क्या श्री गिरिराज रियल एस्टेट सिर्फ़ रीसेल फ्लैट संभालता है?",
        mr: "श्री गिरिराज रिअल इस्टेट फक्त रीसेल फ्लॅट हाताळते का?",
        gu: "શું શ્રી ગિરિરાજ રિયલ એસ્ટેટ માત્ર રીસેલ ફ્લેટ સંભાળે છે?",
      },
      answer: {
        en: "No. Resale flats are the main business, but Shree Giriraj Real Estate also offers rentals, new project bookings, property investment advisory, commercial property and plots, MHADA paperwork, and interior and civil work. Five new projects are listed in Kandivali West and Borivali West, two of them registered with MahaRERA.",
        hi: "नहीं। रीसेल फ्लैट मुख्य काम है, लेकिन श्री गिरिराज रियल एस्टेट किराये के फ्लैट, नए प्रोजेक्ट की बुकिंग, प्रॉपर्टी निवेश सलाह, कमर्शियल प्रॉपर्टी और प्लॉट, MHADA के कागज़ात, और इंटीरियर व सिविल काम भी करता है। कांदिवली वेस्ट और बोरिवली वेस्ट के पाँच नए प्रोजेक्ट सूचीबद्ध हैं, जिनमें से दो MahaRERA में पंजीकृत हैं।",
        mr: "नाही. रीसेल फ्लॅट हा मुख्य व्यवसाय आहे, पण श्री गिरिराज रिअल इस्टेट भाड्याचे फ्लॅट, नवीन प्रकल्पांची बुकिंग, मालमत्ता गुंतवणूक सल्ला, व्यावसायिक मालमत्ता आणि भूखंड, MHADA ची कागदपत्रे, तसेच इंटिरियर आणि सिव्हिल काम देखील करते. कांदिवली पश्चिम आणि बोरिवली पश्चिममधील पाच नवीन प्रकल्प सूचीबद्ध आहेत, त्यापैकी दोन MahaRERA मध्ये नोंदणीकृत आहेत.",
        gu: "ના. રીસેલ ફ્લેટ મુખ્ય ધંધો છે, પણ શ્રી ગિરિરાજ રિયલ એસ્ટેટ ભાડાના ફ્લેટ, નવા પ્રોજેક્ટનું બુકિંગ, પ્રોપર્ટી રોકાણ સલાહ, કમર્શિયલ પ્રોપર્ટી અને પ્લોટ, MHADA ના કાગળો, તેમજ ઇન્ટિરિયર અને સિવિલ કામ પણ કરે છે. કાંદિવલી વેસ્ટ અને બોરીવલી વેસ્ટના પાંચ નવા પ્રોજેક્ટ યાદીમાં છે, જેમાંથી બે MahaRERA માં નોંધાયેલા છે.",
      },
    },
    {
      id: "home-start",
      question: {
        en: "How do I start looking for a flat with Shree Giriraj Real Estate?",
        hi: "श्री गिरिराज रियल एस्टेट के साथ फ्लैट की खोज कैसे शुरू करूँ?",
        mr: "श्री गिरिराज रिअल इस्टेटसोबत फ्लॅटचा शोध कसा सुरू करू?",
        gu: "શ્રી ગિરિરાજ રિયલ એસ્ટેટ સાથે ફ્લેટની શોધ કેવી રીતે શરૂ કરું?",
      },
      answer: {
        en: "Start with a WhatsApp message to 93249 74133 saying your budget, the suburb and the number of bedrooms. We reply with flats that fit, usually the same day. You can also visit the office in Chikoowadi, Borivali West, any day between 9 am and 9 pm. The first conversation is free, with no obligation.",
        hi: "WhatsApp पर 93249 74133 पर अपना बजट, उपनगर और बेडरूम की संख्या लिखकर संदेश भेजिए। हम आपके अनुकूल फ्लैट के साथ जवाब देते हैं, आमतौर पर उसी दिन। आप चिकूवाड़ी, बोरिवली वेस्ट के दफ़्तर में सुबह 9 से रात 9 बजे के बीच किसी भी दिन आ सकते हैं। पहली बातचीत मुफ़्त है, कोई बाध्यता नहीं।",
        mr: "WhatsApp वर 93249 74133 या क्रमांकावर तुमचे बजेट, उपनगर आणि बेडरूमची संख्या लिहून मेसेज पाठवा. आम्ही तुम्हाला जुळणारे फ्लॅट कळवतो, बहुधा त्याच दिवशी. तुम्ही चिकूवाडी, बोरिवली पश्चिम येथील कार्यालयात सकाळी 9 ते रात्री 9 या वेळेत कोणत्याही दिवशी येऊ शकता. पहिली चर्चा मोफत आहे, कोणतीही बंधने नाहीत.",
        gu: "WhatsApp પર 93249 74133 પર તમારું બજેટ, ઉપનગર અને બેડરૂમની સંખ્યા લખીને મેસેજ મોકલો. અમે તમને અનુકૂળ ફ્લેટ સાથે જવાબ આપીએ છીએ, સામાન્ય રીતે એ જ દિવસે. તમે ચિકુવાડી, બોરીવલી વેસ્ટની ઑફિસમાં સવારે 9 થી રાત્રે 9 વચ્ચે કોઈ પણ દિવસે આવી શકો છો. પહેલી વાતચીત મફત છે, કોઈ બંધન નથી.",
      },
    },
    {
      id: "home-sell-rent",
      question: {
        en: "Can I sell or rent out my flat through Shree Giriraj Real Estate?",
        hi: "क्या मैं श्री गिरिराज रियल एस्टेट के ज़रिए अपना फ्लैट बेच या किराये पर दे सकता हूँ?",
        mr: "श्री गिरिराज रिअल इस्टेटमार्फत मी माझा फ्लॅट विकू किंवा भाड्याने देऊ शकतो का?",
        gu: "શું હું શ્રી ગિરિરાજ રિયલ એસ્ટેટ મારફતે મારો ફ્લેટ વેચી કે ભાડે આપી શકું?",
      },
      answer: {
        en: "Yes. Shree Giriraj Real Estate sells and lets owners' flats in Borivali, Kandivali and Malad. For a sale, we give a free price opinion, prepare the papers buyers ask for and stay with the sale through registration. For a rental, we find a verified tenant and handle the registered agreement.",
        hi: "हाँ। श्री गिरिराज रियल एस्टेट बोरिवली, कांदिवली और मलाड में मालिकों के फ्लैट बेचता और किराये पर देता है। बिक्री में हम कीमत की मुफ़्त राय देते हैं, खरीदारों के माँगे कागज़ तैयार करते हैं और रजिस्ट्रेशन तक सौदे के साथ रहते हैं। किराये में हम सत्यापित किरायेदार ढूँढते हैं और रजिस्टर्ड एग्रीमेंट संभालते हैं।",
        mr: "होय. श्री गिरिराज रिअल इस्टेट बोरिवली, कांदिवली आणि मलाडमधील मालकांचे फ्लॅट विकते आणि भाड्याने देते. विक्रीसाठी आम्ही किमतीचे मोफत मत देतो, खरेदीदार मागतात ती कागदपत्रे तयार करतो आणि नोंदणीपर्यंत व्यवहारासोबत राहतो. भाड्यासाठी आम्ही पडताळलेला भाडेकरू शोधतो आणि नोंदणीकृत करार सांभाळतो.",
        gu: "હા. શ્રી ગિરિરાજ રિયલ એસ્ટેટ બોરીવલી, કાંદિવલી અને મલાડમાં માલિકોના ફ્લેટ વેચે છે અને ભાડે આપે છે. વેચાણ માટે અમે કિંમતનો મફત અભિપ્રાય આપીએ છીએ, ખરીદનાર માગે તે કાગળો તૈયાર કરીએ છીએ અને રજિસ્ટ્રેશન સુધી સોદા સાથે રહીએ છીએ. ભાડા માટે અમે ચકાસાયેલો ભાડુઆત શોધીએ છીએ અને નોંધાયેલ કરાર સંભાળીએ છીએ.",
      },
    },
    {
      id: "home-office",
      question: {
        en: "Where is Shree Giriraj Real Estate's office in Borivali West?",
        hi: "बोरिवली वेस्ट में श्री गिरिराज रियल एस्टेट का दफ़्तर कहाँ है?",
        mr: "बोरिवली पश्चिममध्ये श्री गिरिराज रिअल इस्टेटचे कार्यालय कुठे आहे?",
        gu: "બોરીવલી વેસ્ટમાં શ્રી ગિરિરાજ રિયલ એસ્ટેટની ઑફિસ ક્યાં છે?",
      },
      answer: {
        en: `Shree Giriraj Real Estate is at ${site.address}, open 9 am to 9 pm, all seven days. The complex is also known locally as Garden Groove Shopping Centre. We are a MahaRERA registered agency, number ${site.rera}, and have worked from this office since ${site.officeSince}.`,
        hi: `श्री गिरिराज रियल एस्टेट ${site.address} पर है, सुबह 9 से रात 9 बजे तक, हफ़्ते के सातों दिन खुला। इस कॉम्प्लेक्स को स्थानीय लोग गार्डन ग्रूव शॉपिंग सेंटर भी कहते हैं। हम MahaRERA पंजीकृत एजेंसी हैं, पंजीकरण संख्या ${site.rera}, और ${site.officeSince} से इसी दफ़्तर से काम कर रहे हैं।`,
        mr: `श्री गिरिराज रिअल इस्टेट ${site.address} येथे आहे, सकाळी 9 ते रात्री 9, आठवड्याचे सातही दिवस उघडे. या संकुलाला स्थानिक लोक गार्डन ग्रूव्ह शॉपिंग सेंटर असेही म्हणतात. आम्ही MahaRERA नोंदणीकृत एजन्सी आहोत, नोंदणी क्रमांक ${site.rera}, आणि ${site.officeSince} पासून याच कार्यालयातून काम करतो.`,
        gu: `શ્રી ગિરિરાજ રિયલ એસ્ટેટ ${site.address} પર છે, સવારે 9 થી રાત્રે 9, અઠવાડિયાના સાતેય દિવસ ખુલ્લી. આ કૉમ્પ્લેક્સને સ્થાનિક લોકો ગાર્ડન ગ્રૂવ શોપિંગ સેન્ટર પણ કહે છે. અમે MahaRERA નોંધાયેલ એજન્સી છીએ, નોંધણી નંબર ${site.rera}, અને ${site.officeSince} થી આ જ ઑફિસથી કામ કરીએ છીએ.`,
      },
    },
  ];
}
