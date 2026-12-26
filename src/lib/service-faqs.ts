/**
 * Questions and answers for the seven service pages.
 *
 * WHY THIS IS IN THE REPO AND NOT IN SANITY
 *
 * The service pages draw their body from Sanity, which is fine for prose the
 * owner may want to edit. The questions are different: each answer carries a
 * figure or a legal point that is sourced and dated in a blog post, and the
 * two have to move together. Keeping them here means a price refreshed in the
 * carpet area article is refreshed here in the same commit, and a test can
 * hold the two to the same numbers.
 *
 * WHICH QUESTIONS
 *
 * Each service's keyword was run through Google's People Also Ask on
 * 8 September 2026 (DataForSEO). Where a question people actually type could
 * be answered from a source the site already cites, it is here in their
 * words. Where it could not (expected returns, "best builders"), it is not,
 * rather than answered with a guess.
 *
 * 7 November 2026: answers cut to short sentences for the readability batch,
 * same facts. The interiors cost answer quotes the sourced Mumbai market
 * range on the interiors page (service-content-core.ts), not a price list.
 *
 * 27 November 2026: every question rewritten to the FAQ bar (answer first,
 * 40 to 80 words, one question per topic across the site). Topics owned by
 * a blog post or guide were replaced with questions about this service.
 *
 * English only. The service routes exist in four locales, but these answers
 * quote English sources and English article titles, so the page shows them
 * and marks them up only on the English route.
 */

export type ServiceFaq = { q: string; a: string; href?: string; hrefLabel?: string };

export const SERVICE_FAQS: Record<string, ServiceFaq[]> = {
  "resale-flats": [
    {
      q: "What does a resale flat in Borivali West cost right now?",
      a: "Resale flats in Borivali West asked a median of 36,228 rupees per square foot of carpet in the week ending 15 November 2026 (Mumbai Property Exchange), against 34,157 for new projects. A 650 square foot 2 BHK at the resale median is roughly 2.35 crore. Square Yards' September 2026 average across all listings is lower, at 30,750. Older buildings and upper floors sit either side.",
      href: "/blog/carpet-area-vs-built-up-area",
      hrefLabel: "What flats cost per carpet foot across the six sub localities",
    },
    {
      q: "What are the charges for buying a resale flat in Mumbai?",
      a: "Buying a resale flat in Mumbai costs the agreed price plus stamp duty of 6 percent, or 5 percent for a woman buying in her sole name, both including the metro cess. Registration is 1 percent, capped at 30,000 rupees. Then come the society's transfer charges. Brokerage is agreed in writing before we start.",
      href: "/tools/stamp-duty-calculator-mumbai",
      hrefLabel: "Stamp duty and registration calculator",
    },
    {
      q: "What documents should I check before buying a resale flat in Mumbai?",
      a: "Before buying a resale flat in Mumbai, check the chain of title over thirty years: the past sale deeds, with the Index 2 for each. Then the society share certificate and its no objection letter, the latest property tax bill in the seller's name and the occupancy certificate. If the seller had a loan, ask for the lender's closure letter. An encumbrance search is one item in that stack, never the whole of it.",
      href: "/blog/encumbrance-certificate",
      hrefLabel: "What we pull alongside the encumbrance certificate",
    },
    {
      q: "What is the process of buying a resale flat in Mumbai?",
      a: "Buying a resale flat in Mumbai runs in this order: shortlist and site visits, negotiation, a document check, the agreement, then stamp duty and registration. We verify the seller's title deeds, share certificate, society NOC and tax receipts before you pay any token amount, and Shree Giriraj stays with the deal through registration.",
    },
    {
      q: "Does Shree Giriraj give a free price opinion before I list my flat?",
      a: "Yes. The first price opinion is free. Send the building, floor, size and pocket on WhatsApp, and we reply with a fair listing price, usually the same day. It is a market opinion from current asking rates and the buildings we know, not a formal valuation report for a bank or a court.",
      href: "/blog/ready-reckoner-rate-mumbai",
      hrefLabel: "What the ready reckoner rate is, and what it is not",
    },
    {
      q: "What helps a flat in Borivali, Kandivali or Malad sell faster?",
      a: "A flat sells faster when it is priced at the going rate for its building and its papers are ready before the first viewing. Shree Giriraj Real Estate prepares the file first and brings buyers it has already met. The buyer's bank and lawyer then find everything in order, and an offer moves to registration without a pause.",
    },
    {
      q: "Which papers does a buyer's bank ask for when I sell my flat?",
      a: "To sell a flat in Mumbai you need the documents a buyer's bank and lawyer ask for: the share certificate, the past sale deeds with their Index 2, and the society's no objection letter. Add the latest maintenance and property tax receipts. If the flat had a loan, add the lender's closure letter. We list what your file has and what it still needs before the flat is shown.",
      href: "/blog/society-noc-for-sale-of-flat-mumbai",
      hrefLabel: "How the society NOC for a sale works",
    },
  ],
  rentals: [
    {
      q: "What documents do I need to rent a flat in Borivali, Kandivali or Malad?",
      a: "To rent a flat in Borivali, Kandivali or Malad you need identity and address proof, and proof of income, such as salary slips or an employer letter. Then the deposit and the first month's rent. Tenant police verification is compulsory in Maharashtra, and most societies ask for it before the keys change hands. We tell you the society's own requirements before the visit.",
    },
    {
      q: "Does a tenant pay Shree Giriraj anything to find a flat?",
      a: "No. A tenant pays Shree Giriraj Real Estate nothing until the tenancy actually completes. Tell us the budget and the move in date, and we show you only flats where the owner is verified and the society will register you.",
    },
    {
      q: "How does Shree Giriraj let an owner's flat on rent?",
      a: "Letting a flat with Shree Giriraj Real Estate gets the owner a verified tenant, a registered agreement and fewer vacant months. The owner gives the rent and the date the flat is free. We bring tenants we have met, with documents we have checked, and handle the agreement through registration.",
    },
    {
      q: "Is the rent agreement Shree Giriraj drafts registered?",
      a: "Yes. Every rent agreement Shree Giriraj Real Estate drafts is a registered leave and licence agreement. Maharashtra requires it in writing and registered under Section 55 of the Rent Control Act, and the duty to register sits with the landlord. Stamp duty is 0.25 percent of the rent for the term plus deposit interest, with a minimum of 100 rupees.",
      href: "/blog/leave-and-licence-agreement-mumbai",
      hrefLabel: "Leave and licence agreement in Mumbai, and what it costs",
    },
  ],
  "new-project-bookings": [
    {
      q: "What do new launches cost per square foot in Kandivali and Borivali?",
      a: "New projects in Kandivali and Borivali ask a median of about 29,000 to 34,000 rupees per square foot of carpet. In the week ending 15 November 2026, Mumbai Property Exchange put Borivali West at 34,157 and Borivali East at 31,265, Kandivali West at 29,721 and Kandivali East at 32,590. Malad West was 29,691 and Malad East 28,939. These are asking rates, not registered prices.",
      href: "/blog/carpet-area-vs-built-up-area",
      hrefLabel: "The full table, with the quoted range in each sub locality",
    },
    {
      q: "What should I check before booking a new flat?",
      a: "Before booking a new flat, check the project's MahaRERA registration number and its project page. The page shows the carpet area, the promised possession date and any loan or claim on the land. Then check the title report and the approvals the project holds today. Compare the carpet area on the MahaRERA page with the area you are quoted.",
    },
    {
      q: "How much can a developer take before the agreement for sale?",
      a: "A developer may not take more than 10 percent of the price before a registered agreement for sale, under Section 13 of RERA. A larger demand is your cue to ask why. Keep that 10 percent ready for the booking, along with the stamp duty and registration money, which fall due when the agreement is signed.",
      href: "/blog/stamp-duty-and-registration-charges-mumbai",
      hrefLabel: "Stamp duty and registration charges in Mumbai",
    },
    {
      q: "What is early access to a new launch?",
      a: "Early access means Shree Giriraj Real Estate receives floor plans and launch prices from developers it knows before the public launch, and passes them on to clients who have told us their budget and suburb. You choose from the full inventory rather than what is left. The same RERA checks apply to a launch as to a resale.",
    },
    {
      q: "Is the sample flat the same as the flat I will get?",
      a: "No. A sample flat shows the finish and the layout, but not your floor, your view or your carpet area as the law defines it. So we take you to the floors you are considering. We read the carpet area on the MahaRERA page with you, and compare the two before you book.",
    },
    {
      q: "Is a new project cheaper than a resale flat in Borivali West?",
      a: "Yes, on asking rates. In Borivali West, new projects asked a median of 34,157 rupees per square foot of carpet in the week ending 15 November 2026, while resale flats asked 36,228 (Mumbai Property Exchange). These are asking rates, not registered prices, and the floor, the building's age and its amenities move each flat either side.",
    },
  ],
  "investment-advisory": [
    {
      q: "How does Shree Giriraj judge whether an investment flat is worth buying?",
      a: "Shree Giriraj Real Estate works out the rent a flat can realistically earn, and what that is on the price asked. We check the building and the paperwork. If it does not add up, we say so and help you find one that does. Advice is only useful if it can say no.",
    },
    {
      q: "Does Shree Giriraj publish an expected return for a flat?",
      a: "No. Shree Giriraj Real Estate publishes no expected return for Borivali, Kandivali or Malad, because yields vary by building, floor, pocket and the price you negotiate. A figure for a whole suburb tells you little about the flat in front of you. We do the sums on the specific property, and the rental yield calculator shows gross and net yield.",
      href: "/tools/rental-yield-calculator",
      hrefLabel: "Work out the gross yield on a flat you are considering",
    },
    {
      q: "What is the 2% rule for properties?",
      a: "The 2% rule is an American rule of thumb: monthly rent should be about two percent of the purchase price. It does not translate to Mumbai, where prices are high next to rents. Applied here, it would rule out almost every flat in the city. Judge a property on its own sums instead.",
    },
    {
      q: "How do I compare two investment flats?",
      a: "Compare two flats on the rate per carpet foot, not the quoted rate, because the quoted rate is per super built up foot and the share you can use differs. Then compare net rental yield: rent after maintenance, property tax, repairs and vacancy, divided by the price plus stamp duty, registration, brokerage and fit out.",
    },
    {
      q: "Does Shree Giriraj also find a tenant for an investment flat?",
      a: "Yes. Shree Giriraj Real Estate also lets the flat. We bring tenants we have met, with documents we have checked, and handle the registered leave and licence agreement. The rent the flat can realistically earn is worked out before you buy, so the yield on the price asked is known from the start.",
    },
  ],
  "commercial-plots": [
    {
      q: "Can I buy a shop or office in Borivali, Kandivali or Malad?",
      a: "Yes. Shree Giriraj Real Estate finds shops and offices to buy or take on leave and licence in Borivali, Kandivali and Malad. Before you buy, we check that the use is approved for the premises, what the society's rules say about business use and signage, and that the title is clear. Then we take the sale deed through registration.",
    },
    {
      q: "Can a residential flat be used as a shop or office in Mumbai?",
      a: "Generally no. A flat is approved for living in, and running a shop or general office from it changes that use. Some professionals may use part of their own home for their practice, if the society's bye laws allow it. That does not stretch to a shop, or to a business bringing customers through a residential lobby.",
    },
    {
      q: "How much is GST on commercial property in Mumbai?",
      a: "Rent on a shop or office in Mumbai carries GST at 18 percent once the landlord must register, which happens when yearly turnover passes 20 lakh rupees. A commercial unit sold after its completion certificate carries no GST on the sale. An under construction one does. Ask whether a quoted rent includes GST before you compare two units.",
    },
    {
      q: "Is stamp duty different on commercial property?",
      a: "Stamp duty on a shop or office in Mumbai is charged at the same base rate as on a home, but the 1 percent concession for a woman buyer applies only to homes, so a shop or office pays the full rate whoever buys it. Duty is still charged on the agreement value or the ready reckoner value, whichever is higher.",
      href: "/tools/stamp-duty-calculator-mumbai",
      hrefLabel: "Stamp duty and registration calculator",
    },
    {
      q: "Can a shop or office be taken on leave and licence?",
      a: "Yes. A shop or office in Mumbai is usually taken on a leave and licence agreement, which must be registered under Section 55 of the Rent Control Act, exactly like a home. Deposits on commercial premises are negotiated and often run higher than on flats. Maharashtra has no legal cap on either.",
    },
    {
      q: "Are there plots for sale in Borivali, Kandivali or Malad?",
      a: "Plots for sale in Borivali, Kandivali and Malad are rare, and rarely small. Most plots here are old bungalow plots or society plots heading for redevelopment. Others are land whose building potential depends on its reservation in the city's development plan. We tell you what genuinely exists at any time, and list nothing that does not.",
    },
    {
      q: "What is the BMC property tax on a shop or office?",
      a: "BMC property tax on a shop or office is 1.90 percent of capital value a year, against 0.775 percent for a home. The 500 sq ft carpet exemption applies to homes only, so a small shop pays too. The bill issued by the BMC is the authority, and the BMC property tax calculator gives an estimate.",
      href: "/tools/bmc-property-tax-calculator",
      hrefLabel: "BMC property tax calculator",
    },
  ],
  "mhada-paperwork": [
    {
      q: "Do I need a MHADA consultant to get a NOC?",
      a: "No, a flat owner can apply for a MHADA NOC directly, and the rent application is open to anyone on the Aaple Sarkar portal. A MHADA consultant helps when the file has several parts, such as a sale with a loan, a transfer to heirs or a missing allotment letter. The Estate Manager of the Mumbai Board decides either way.",
    },
    {
      q: "Which MHADA paperwork does Shree Giriraj handle?",
      a: "Shree Giriraj Real Estate handles every MHADA permission a flat owner needs: transfer of tenement, and the no objection certificates for sale, rent and a loan. Also transfer on the death of the original allottee, regularisation, and the society's lease and land transfer papers. Tell us what you hold and we will tell you which of these you need.",
      href: "/blog/mhada-flat-transfer",
      hrefLabel: "MHADA transfer fees and the steps",
    },
    {
      q: "Does Shree Giriraj handle MHADA paperwork outside the western suburbs?",
      a: "Yes. Shree Giriraj Real Estate handles MHADA paperwork for any Mumbai address, because every Mumbai Board file goes to the same office in Bandra East. Finding a buyer or tenant stays in Borivali, Kandivali and Malad. The application to file depends on the permission you need.",
    },
    {
      q: "Who decides a MHADA NOC application at the Mumbai Board?",
      a: "The Estate Manager of the Mumbai Board is the officer responsible for a MHADA NOC. A NOC for rent is a notified public service with an eight day time limit, and in our experience it comes through in about eight days. A sale or a loan is a separate application to the same officer, with its own documents.",
      href: "/blog/mhada-noc-online",
      hrefLabel: "How a MHADA NOC works online",
    },
    {
      q: "Can a MHADA flat that changed hands without permission be regularised?",
      a: "Yes, through regularisation, the process for a flat that changed hands without the Board's permission. Shree Giriraj Real Estate handles it alongside the transfer of tenement and the no objection certificates for sale, rent and a loan, so a flat with a gap in its papers can be brought in order before it is sold or let.",
    },
    {
      q: "Can Shree Giriraj find a buyer or tenant for my MHADA flat?",
      a: "Yes, if the flat is in Borivali, Kandivali or Malad. Shree Giriraj Real Estate finds the buyer or tenant and handles the Board's permissions alongside. On a sale, the buyer must fall in the scheme's income group, and all dues must be paid, with the written permission of the Board and the society.",
    },
  ],
  interiors: [
    {
      q: "How does an interior designer in Borivali charge?",
      a: "An interior designer in Borivali, as across Mumbai, charges in one of two ways. The large organised firms fold the design fee into the package price. Independent designers charge per square foot or a percentage of the project value, and the spread is wide. We quote design and execution together, itemised, before any work starts.",
      href: "/blog/choosing-an-interior-designer-in-borivali",
      hrefLabel: "What to ask an interior designer before you pay an advance",
    },
    {
      q: "How much advance should I pay an interior designer?",
      a: "The largest organised firms take about 10 percent to book. The large payments should fall only after the design and quantities are signed off and a works contract exists, tied to delivered stages rather than dates. Shree Giriraj takes no advance until the scope is agreed in writing.",
    },
    {
      q: "Do I need society permission for interior work?",
      a: "Yes. Interior work in a Mumbai housing society needs the society's written permission before it starts, under bye law 46 of the model bye laws. Structural work also needs the BMC's permission, which includes touching a column or beam, merging flats, moving a bathroom or kitchen, or enclosing a balcony. We handle the society application and its rules on hours, lift use and debris.",
    },
    {
      q: "What is the 70/30 rule in interior design?",
      a: "The 70/30 rule is a designer's rule of thumb, not a regulation. Keep about 70 percent of a room in one main style or a neutral palette, and use the other 30 percent for accent, colour and contrast. It stops a flat looking like a showroom of everything at once.",
    },
    {
      q: "How do I plan my interior scope before asking for a quote?",
      a: "Our free interior scope builder lets you go room by room and note what you want done, in quantities. That way the estimate you receive is for the right job. We then walk through the flat with you and give an itemised estimate before any work begins.",
      href: "/tools/interior-scope-builder",
      hrefLabel: "Open the interior scope builder",
    },
    {
      q: "Does Shree Giriraj do interiors in Kandivali and Malad?",
      a: "Yes. Shree Giriraj does interiors across Borivali, Kandivali and Malad, on both the west and east sides. Our office is in Chikoowadi, Borivali West, so a first walk through anywhere in the three suburbs is easy to arrange. Send 3 photos of your flat on WhatsApp and we will set a time.",
    },
    {
      q: "Does Shree Giriraj do interiors only for flats it sold?",
      a: "No. Shree Giriraj does interiors for any flat in Borivali, Kandivali and Malad, not only flats it sold. Interiors began because our resale clients kept asking whom to trust once the keys were theirs. Today it is a service of its own, for new and resale flats alike.",
    },
  ],
};

export function getServiceFaqs(slug: string): ServiceFaq[] {
  return SERVICE_FAQS[slug] ?? [];
}
