/**
 * Free tools: /tools/[slug].
 *
 * A registry rather than a one off page, because plan/14-free-tools.md lists
 * six more that share this exact shell: stamp duty and registration, carpet
 * area and loading, interior cost, HRA and rent receipt, BMC property tax, and
 * capital gains. Each of those is metadata plus one component.
 *
 * A tool is not a blog post. A reader arrives wanting a number, and the moment
 * they get it is the only moment they are fully engaged with the cost of
 * buying. That is where the CTA belongs, which is why it sits directly under
 * the calculator rather than in the footer.
 *
 * NEVER GATE A TOOL. No email wall, no signup. Gating destroys the traffic
 * that justified building it.
 */

import { rentAgreementTool } from "@/lib/tool-rent-agreement";

export type ToolFaq = { q: string; a: string };

export type Tool = {
  slug: string;
  /** Which component renders. Kept as a key so the registry stays data only. */
  component:
    | "emi"
    | "stampDuty"
    | "area"
    | "hra"
    | "interiors"
    | "capitalGains"
    | "propertyTax"
    | "rentalYield"
    | "rentAgreement"
    | "flatValuation";
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** 40 to 60 words. Must answer the question even if the reader never touches the tool. */
  answer: string;
  /** The H2 above the intro, a question that matches how people search. */
  introHeading: string;
  intro: string[];
  /** What the tool deliberately does not do. Honesty here builds more trust than features. */
  limits: string[];
  faqs: ToolFaq[];
  /** Slugs of related posts or guides. Rendered only if the target exists. */
  readNext: { label: string; href: string }[];
};

const emiTool: Tool = {
  slug: "home-loan-emi-calculator",
  component: "emi",
  title: "Home loan EMI and cost of buying calculator",
  metaTitle: "Home loan EMI and total cost calculator",
  metaDescription:
    "Work out your EMI, then the part no bank calculator shows: the cash you need before you get the keys, including the costs a home loan will not cover.",
  answer:
    "Your EMI is only half the question. A home loan funds a share of the flat's price, but stamp duty, registration, brokerage and interiors cannot be added to it, so they come out of your own pocket alongside the down payment. This calculator shows both numbers together.",
  introHeading: "How much cash do I need to buy a flat with a home loan?",
  intro: [
    "A bank calculator gives you the monthly EMI from three inputs. This one gives you that and the cash needed on the day.",
    "The cash covers your down payment, stamp duty, registration, brokerage and furnishing. Seeing the total early lets you plan the purchase with confidence.",
  ],
  limits: [
    "It is an estimate for planning, not a quotation and not an offer of credit.",
    "Your lender sets your actual rate and eligibility after checking your credit history, age and the property.",
    "It assumes a fixed rate reducing balance loan. For a floating rate or an under construction purchase, ask us for a cost sheet.",
  ],
  faqs: [
    {
      q: "How is a home loan EMI calculated?",
      a: "EMI equals the loan times the monthly rate times one plus the monthly rate to the power of the number of months, divided by that same power less one. The calculator does this for you: a 96 lakh rupee loan at 8.5 percent over 20 years is about 83,300 rupees a month.",
    },
    {
      q: "How much cash do I need to buy a flat with a home loan?",
      a: "Lenders fund a proportion of the property's agreement value rather than all of it, so the rest is yours to find. The cash needed on the day is that down payment plus stamp duty, registration, brokerage and furnishing, none of which a home loan covers. The calculator shows both numbers together.",
    },
    {
      q: "Is it better to reduce the EMI or the tenure when I prepay?",
      a: "Reducing the tenure saves more interest, because interest is charged on the outstanding balance for fewer months. Reducing the EMI gives you more monthly room instead. The prepayment tab in the calculator models the tenure reduction, so you can see the interest saved before you decide.",
    },
    {
      q: "Why is so much of my early EMI going to interest?",
      a: "Interest is charged on the outstanding balance, which is at its largest at the start, so most of an early instalment is interest. In the first year of a twenty year loan the large majority of each instalment is interest, and the ratio only reverses in later years. The year by year tab shows this on your own numbers.",
    },
    {
      q: "What is the EMI on a 30 lakh home loan over 15 years?",
      a: "At 8.5 percent, the EMI on a 30 lakh rupee loan is about 29,500 rupees a month over 15 years, and about 26,000 over 20 years. The rate is the illustration, not a quote: put your bank's actual rate into the calculator and it shows the EMI, the total interest and the cash you need on top of the loan.",
    },
    {
      q: "How much EMI is there on a 50 lakh home loan?",
      a: "At 8.5 percent, the EMI on a 50 lakh rupee loan is about 43,400 rupees a month over 20 years, 49,200 over 15 years and 40,300 over 25 years. The rate is an illustration, so enter your bank's rate in the calculator. It also shows the cash you need on top of the loan.",
    },
    {
      q: "How much home loan can I get on a 40,000 rupee salary?",
      a: "Lenders usually cap the EMI at roughly 40 to 50 percent of take home pay, so on 40,000 a month the EMI ceiling is about 16,000 to 20,000. At 8.5 percent over 20 years that supports a loan of roughly 18 to 23 lakh rupees. Each bank applies its own multiplier, so treat this as the range to plan around, not an offer.",
    },
  ],
  readNext: [
    {
      label: "Property paperwork in Maharashtra",
      href: "/guides/property-paperwork-maharashtra",
    },
    { label: "Talk to us about a specific flat", href: "/contact" },
  ],
};

const stampDutyTool: Tool = {
  slug: "stamp-duty-calculator-mumbai",
  component: "stampDuty",
  title: "Stamp duty calculator Mumbai: duty and registration",
  metaTitle: "Stamp duty calculator Mumbai, Maharashtra",
  metaDescription:
    "Free stamp duty calculator for a Mumbai flat: 6 percent for men, 5 for women, 1 percent registration, on the higher of price or ready reckoner.",
  answer:
    "As of November 2026, stamp duty in Mumbai is 6 percent of the chargeable value for a male buyer and 5 percent for a woman in sole name, both including the 1 percent metro cess. Registration is 1 percent capped at 30,000 rupees. Duty is charged on the agreement value or the ready reckoner value, whichever is higher.",
  introHeading: "How is stamp duty calculated in Mumbai?",
  intro: [
    "Mumbai stamp duty has three parts: the base rate, the 1 percent metro cess, and the value the duty is charged on. A woman buying in her sole name pays a point less.",
    "If the ready reckoner value is above your agreed price, duty is charged on the reckoner value, so check it before you agree a price.",
    "A man and a woman buying jointly pay 6 percent, the same as a male buyer, because the women's concession applies only where women are the only purchasers.",
  ],
  limits: [
    "This tool covers Mumbai inside the BMC area. For Pune, Thane or Nagpur, ask us.",
    "Rates were cross checked against four sources and are dated on the page. Confirm them before you budget.",
    "It does not cover gift, lease, mortgage or commercial instruments.",
    "It is an estimate for planning, not a valuation and not a quotation.",
  ],
  faqs: [
    {
      q: "Is stamp duty charged on the agreement value or the ready reckoner value?",
      a: "Stamp duty is charged on whichever is higher, the agreement value or the ready reckoner value. If a flat sells below the government valuation for the area, duty is still charged on that valuation, so buying cheaply does not reduce the duty. You can look the value up under e-ASR on the IGR portal.",
    },
    {
      q: "How much stamp duty does a woman pay in Mumbai?",
      a: "A woman buying a residential property in Mumbai in her sole name pays 5 percent stamp duty including the metro cess, against 6 percent for a man. On ₹1 crore that is ₹1 lakh less. The concession comes from the Maharashtra government order of 31 March 2021, and a male co owner brings the rate back to 6 percent.",
    },
    {
      q: "What is the metro cess in Mumbai stamp duty?",
      a: "The metro cess is a 1 percent levy on top of the base stamp duty, used to fund the metro rail. It is why the headline stamp duty in Mumbai is 6 percent rather than the 5 percent base rate. The calculator's 6 percent and 5 percent figures already include it.",
    },
    {
      q: "What are the stamp duty rates in Maharashtra for 2026?",
      a: "In Mumbai, stamp duty is 6 percent for a male buyer and 5 percent for a woman holding in her sole name, both including the 1 percent metro cess, plus registration at 1 percent capped at 30,000 rupees. Rates elsewhere in the state differ by municipal area, and this calculator is Mumbai only. Check the year on the reckoner statement, because the values it applies to change every 1 April.",
    },
    {
      q: "Can stamp duty be reduced legally?",
      a: "The rates are fixed by the state, so the reduction on offer is the women's concession: 5 percent instead of 6 for a residential flat in a woman's sole name. Registration is already capped at ₹30,000. Paying a lower price than the ready reckoner value does not lower the duty, because the higher value is used.",
    },
    {
      q: "Do a man and a woman buying together pay 5 or 6 percent?",
      a: "A man and a woman buying a flat jointly in Mumbai pay 6 percent stamp duty, the same as a male buyer. The women's concession of one percentage point applies only where women are the only purchasers, so adding a male co owner removes it. Two women buying jointly keep the 5 percent rate.",
    },
    {
      q: "What does the stamp duty calculator not cover?",
      a: "The calculator covers a Mumbai flat inside the BMC area only. It does not cover Pune, Thane or Nagpur, nor gift, lease, mortgage or commercial instruments. Rates were cross checked against four sources and are dated on the page, and the result is an estimate for planning, not a valuation or a quotation.",
    },
  ],
  readNext: [
    { label: "Property paperwork in Maharashtra", href: "/guides/property-paperwork-maharashtra" },
    { label: "Home loan EMI and cost of buying", href: "/tools/home-loan-emi-calculator" },
    { label: "Talk to us about a specific flat", href: "/contact" },
  ],
};

const areaTool: Tool = {
  slug: "carpet-area-calculator",
  component: "area",
  title: "Carpet area to built up and super built up area calculator",
  metaTitle: "Carpet area to built up area calculator",
  metaDescription:
    "Convert carpet area to built up and super built up area in sq ft and sq m, see the loading, and learn how MOFA carpet converts to RERA carpet.",
  answer:
    "Super built up area is carpet area times one plus the loading, so 700 sq ft of carpet at 40 percent loading is 980 sq ft. To go back, divide by one plus the loading. Built up area is carpet plus walls and balcony, and prices are quoted on super built up.",
  introHeading: "What is the difference between carpet area and super built up area?",
  intro: [
    "Every flat has three areas: carpet, built up and super built up. You pay on super built up and you live on carpet.",
    "In Mumbai the gap between them is commonly 40 to 50 percent. Two flats at the same rate can therefore give you very different homes.",
    "This tool starts from whichever area you know, carpet, built up or super built up, and shows the other two. It then compares two flats on the rate per carpet foot, which is the figure you can compare fairly.",
  ],
  limits: [
    "It works from the loading figure you enter. If you do not know it, ask for the carpet area in writing: under RERA it has to be stated in the agreement for a registered project.",
    "Built up area is approximate, because the allowance for walls and balcony varies. It is an input here.",
    "It shows how your loading compares with what is normal. What the loading buys you in amenities is your call, and we are happy to talk it through.",
  ],
  faqs: [
    {
      q: "How do I convert carpet area to built up area?",
      a: "Add the walls and balcony to the carpet area. A 10 to 15 percent allowance is typical, so 700 sq ft of carpet is about 784 sq ft built up at 12 percent. Built up has no statutory definition, so enter the allowance your building uses. The calculator also converts the other way.",
    },
    {
      q: "How do I convert MOFA carpet area to RERA carpet area?",
      a: "Take the MOFA figure and subtract the balcony area where the agreement counted it, because RERA carpet area excludes exclusive balconies and MOFA era agreements included them. RERA carpet includes internal partition walls and excludes external walls. The MahaRERA project page states the RERA carpet area for a registered project.",
    },
    {
      q: "What is the carpet area of a 1,000 sq ft super built up flat?",
      a: "The carpet area of a 1,000 sq ft super built up flat is about 714 sq ft at 40 percent loading, found by dividing 1,000 by 1.40. At 30 percent loading it is about 769 sq ft, and at 50 percent about 667 sq ft. Enter your building's loading in the calculator, because it moves the answer by around 100 sq ft.",
    },
    {
      q: "How do I calculate carpet area from super built up area?",
      a: "Divide the super built up area by one plus the loading. A 1,400 sq ft flat at 40 percent loading gives 1,000 sq ft of carpet. Taking 40 percent off the super built up figure instead would give 840, which is wrong by 160 sq ft, so the division is the step to get right.",
    },
    {
      q: "Must a builder state the carpet area in the agreement?",
      a: "Yes. Under RERA a registered project has to declare the carpet area and state it in the agreement for sale. Nothing stops a price being advertised against super built up area, which is why both numbers keep appearing side by side. Ask for the carpet area in writing before you compare two flats.",
    },
    {
      q: "Why compare flats on carpet area rather than the quoted rate?",
      a: "Compare on carpet area because the quoted rate is per super built up foot, and the share of that you can actually use differs from flat to flat. Dividing the total price by the carpet area gives one number, the rate per carpet foot, that is comparable across buildings.",
    },
  ],
  readNext: [
    { label: "Stamp duty and registration, Mumbai", href: "/tools/stamp-duty-calculator-mumbai" },
    { label: "Home loan EMI and cost of buying", href: "/tools/home-loan-emi-calculator" },
    { label: "Property paperwork in Maharashtra", href: "/guides/property-paperwork-maharashtra" },
  ],
};

const hraTool: Tool = {
  slug: "hra-calculator-rent-receipts",
  component: "hra",
  title: "HRA exemption calculator and rent receipt generator",
  metaTitle: "HRA calculator and rent receipt generator",
  metaDescription:
    "Free HRA calculator for Mumbai tenants: see your exemption on the least of three rule, then print rent receipts for the year. Nothing is stored.",
  answer:
    "HRA exemption is the least of three figures: the HRA you actually receive, the rent you pay less 10 percent of basic pay, and 50 percent of basic pay in a metro such as Mumbai. It is available only under the old tax regime.",
  introHeading: "How is HRA exemption calculated?",
  intro: [
    "HRA exemption is the least of three figures, and this tool works it out for you. It then makes the rent receipts you need to claim it.",
    "The receipts are generated and printed in your browser. Nothing is stored or emailed, and no account is needed. Your name, your landlord's name and their PAN stay with you.",
  ],
  limits: [
    "HRA exemption applies only under the old tax regime.",
    "Salary here means basic pay plus dearness allowance forming part of retirement benefits, not gross pay.",
    "Your landlord's PAN is required once annual rent passes one lakh.",
    "It is an estimate to help you plan and produce paperwork. For tax advice, ask your employer or chartered accountant.",
  ],
  faqs: [
    {
      q: "What do I enter in the HRA exemption calculator?",
      a: "Enter three monthly figures: your basic pay plus dearness allowance, the HRA you receive, and the rent you pay. Then choose metro or non metro. The calculator shows the three limbs, the exemption and which limb set it. Then add your landlord's details and print the receipts.",
    },
    {
      q: "Does the rent receipt generator store my landlord's details?",
      a: "No. The rent receipt generator makes and prints the receipts in your browser, so nothing about you or your landlord is saved or sent to us. No account is needed, and your name, your landlord's name and their PAN stay with you.",
    },
    {
      q: "How is HRA exemption calculated?",
      a: "HRA exemption is the least of three figures: the HRA actually received, the rent paid less 10 percent of basic pay plus DA, and 50 percent of that salary in a metro or 40 percent elsewhere. Whichever is smallest is your exemption, and the calculator shows which of the three set it.",
    },
    {
      q: "Is Mumbai a metro for HRA?",
      a: "Yes. For HRA, Mumbai, Delhi, Kolkata and Chennai are treated as metros, so the 50 percent of salary limb applies rather than the 40 percent used elsewhere. That can raise the exemption for a Mumbai tenant, when the other two limbs allow it.",
    },
    {
      q: "Do I need my landlord's PAN to claim HRA?",
      a: "Yes, once annual rent passes one lakh rupees. If your landlord does not have a PAN, a signed declaration giving their name and address is used instead. The rent receipt generator has fields for the landlord's name and PAN, and nothing you enter is stored.",
    },
    {
      q: "Can I claim HRA under the new tax regime?",
      a: "No. The HRA exemption is available only under the old tax regime. So the calculation is worth doing only if you are on the old regime or comparing the two. Under the old regime the exemption is the least of three figures, which this calculator works out.",
    },
    {
      q: "Is HRA exemption 50 percent of basic salary?",
      a: "Not on its own. Fifty percent of basic pay plus DA is one of three limbs, and the exemption is the smallest of the three: that figure, the HRA actually received, and rent paid less 10 percent of basic. In a metro such as Mumbai the limb is 50 percent; elsewhere it is 40. The calculator works all three and shows which one binds.",
    },
  ],
  readNext: [
    { label: "Carpet area and loading", href: "/tools/carpet-area-calculator" },
    { label: "Property paperwork in Maharashtra", href: "/guides/property-paperwork-maharashtra" },
    { label: "Talk to us about renting", href: "/contact" },
  ],
};

const interiorsTool: Tool = {
  slug: "interior-scope-builder",
  component: "interiors",
  title: "Interior scope builder",
  metaTitle: "Interior cost and scope planner, Mumbai",
  metaDescription:
    "Build a room by room interior scope for your Mumbai flat in quantities, then take it to three designers for quotes you can compare. Free, no signup.",
  answer:
    "A quote you can judge has three things in it: quantities, specifications and exclusions. Twelve running feet of wardrobe in a named board, not bedroom wardrobes. This builds that list for your flat so the quotes you get back are comparable.",
  introHeading: "How do I plan the scope and cost of my flat's interiors?",
  intro: [
    "A quote you can judge lists quantities, specifications and exclusions. This tool builds that list for your flat.",
    "Take the same list to three designers and the quotes that come back can be laid side by side.",
    "There are no prices on it. Ask us what these quantities cost in Borivali right now and you will get a real answer for your flat.",
  ],
  limits: [
    "It produces a scope, not a quotation. A designer who has seen the flat can price it.",
    "Quantities are your estimate until somebody measures, so treat them as a brief.",
    "It does not cover structural work. For that, ask us.",
  ],
  faqs: [
    {
      q: "How do I use the interior scope builder?",
      a: "Pick the rooms and the items you want in each, then enter the quantities you expect: running feet, square feet or counts. The tool turns that into one list you can send to designers. Because every designer quotes against the same list, the quotes line up side by side.",
    },
    {
      q: "Can I take the same interior scope to more than one designer?",
      a: "Yes, and that is the point of it. Send the identical list to three designers and ask each to name the material and brand against every line. The differences that remain are real differences in price and specification, so the quotes can be laid side by side.",
    },
    {
      q: "Why does the interior scope builder show no price?",
      a: "The scope builder shows no price because Shree Giriraj has not published cost bands it can stand behind, and a made up range is worse than none: you would anchor on it and then be surprised. The quantities are the part that protects you, and they are what a designer needs to quote properly.",
    },
    {
      q: "What should an interior quote include?",
      a: "A quote you can judge has three things: quantities in running feet, square feet and unit counts, the specification for each item including board and hardware brands, and an explicit list of what is excluded. Without all three a quote cannot be compared with another, and a lump sum for the whole flat cannot be compared at all.",
    },
    {
      q: "Does the interior scope builder cover structural work?",
      a: "No. The interior scope builder covers items such as wardrobes, kitchens, false ceilings, painting and points, not structural work. It produces a scope, not a quotation, and the quantities are your estimate until somebody measures, so treat them as a brief. Structural changes also need the society's and the BMC's permission.",
    },
  ],
  readNext: [
    { label: "Carpet area and loading", href: "/tools/carpet-area-calculator" },
    { label: "Interiors with Shree Giriraj", href: "/services/interiors" },
    { label: "Flats for sale in Borivali West", href: "/areas/borivali-west/flats-for-sale" },
    { label: "Talk to us about interiors", href: "/contact" },
  ],
};

const capitalGainsTool: Tool = {
  slug: "capital-gains-calculator-property",
  component: "capitalGains",
  title: "Capital gains calculator for a property sale",
  metaTitle: "Capital gains calculator for property sale",
  metaDescription:
    "Work out long term capital gains on a property sale, and compare 12.5 percent without indexation against 20 percent with it where you have the choice.",
  answer:
    "Property held more than 24 months is a long term capital asset. Gains are taxed at 12.5 percent without indexation. If you are a resident individual or HUF who bought before 23 July 2024, you may instead pay 20 percent with indexation, whichever is lower.",
  introHeading: "How is capital gains tax calculated on a property sale?",
  intro: [
    "The rules changed on 23 July 2024. If you bought before that date you can take 12.5 percent without indexation, or 20 percent with indexation.",
    "Which is cheaper depends on how much inflation ran over your holding period. This tool shows both and names the cheaper one.",
  ],
  limits: [
    "This tool covers long term gains on a property sale. Confirm any figure with a chartered accountant before filing.",
    "Short term gains are taxed at your slab rate, so they are reported as a gain rather than a tax figure.",
    "The cost inflation index is filled in from the official table for the years of your dates, and you can overwrite it.",
    "Reliefs under sections 54 and 54EC are listed but not computed, because each has its own conditions and time limits.",
  ],
  faqs: [
    {
      q: "What do I need to enter in the capital gains calculator?",
      a: "Enter the sale price, the purchase price, the dates of purchase and sale, any improvement cost and the expenses of the sale such as brokerage. The cost inflation index fills in from the official table for your dates. Anything you are unsure of, leave as an estimate and confirm it with your chartered accountant.",
    },
    {
      q: "Is there a property indexation calculator?",
      a: "Yes. Where indexation still applies to your purchase, this calculator shows the indexed cost next to the figure without indexation, and names the cheaper option. Enter your purchase and sale dates and it picks up the cost inflation index for those years.",
    },
    {
      q: "How long must I hold a property for a long term gain?",
      a: "A property must be held for more than 24 months for a long term gain. At 24 months or less the gain is short term, added to your income and taxed at your slab rate, which is usually a great deal more. The calculator reports a short term gain as a gain rather than a tax figure.",
    },
    {
      q: "Is indexation still available on property?",
      a: "Only as a grandfathered choice. A resident individual or HUF who acquired the property before 23 July 2024 may choose 20 percent with indexation or 12.5 percent without, whichever gives the lower tax. For anything acquired after that date, only the 12.5 percent option applies.",
    },
    {
      q: "What can I deduct from the sale price of a flat?",
      a: "You can deduct the cost of acquisition, the cost of capital improvements, and expenses incurred wholly for the transfer, such as brokerage and legal fees. Repairs and repainting are not improvements. The calculator takes improvement cost and sale expenses as separate inputs.",
    },
    {
      q: "Can I avoid capital gains tax by buying another house?",
      a: "Section 54 gives relief where the gain is reinvested in another residential property within prescribed time limits, and section 54EC covers specified bonds. Both have conditions. The calculator lists these reliefs but does not compute them, so take a chartered accountant's advice rather than assuming.",
    },
    {
      q: "Is capital gains tax on property 12.5 percent or 20 percent?",
      a: "For a property held more than 24 months, it is 12.5 percent without indexation. If you are a resident individual or HUF and bought before 23 July 2024, you may instead pay 20 percent with indexation, whichever is lower. Anything bought after that date has only the 12.5 percent option. The calculator shows both where the choice exists.",
    },
  ],
  readNext: [
    { label: "Stamp duty and registration, Mumbai", href: "/tools/stamp-duty-calculator-mumbai" },
    { label: "Property paperwork in Maharashtra", href: "/guides/property-paperwork-maharashtra" },
    { label: "Selling a flat in Borivali, Kandivali or Malad", href: "/services/resale-flats" },
  ],
};

const propertyTaxTool: Tool = {
  slug: "bmc-property-tax-calculator",
  component: "propertyTax",
  title: "BMC property tax calculator, Mumbai",
  metaTitle: "BMC property tax calculator Mumbai 2026",
  metaDescription:
    "Is your flat exempt? Homes up to 500 sq ft carpet pay no BMC property tax. Check it, then work out the tax on MCGM's own formula.",
  answer:
    "As of November 2026, BMC property tax on a home is 0.775 percent a year of its capital value. Capital value is the ready reckoner rate times 0.50 for a home, times the carpet area. Weights for building type, age and floor then adjust it. Homes of 500 sq ft carpet or less have been exempt since 1 January 2022.",
  introHeading: "Do I have to pay BMC property tax on my flat?",
  intro: [
    "A home with a carpet area of 500 sq ft or less pays no BMC property tax. In Borivali, Kandivali and Malad many flats sit under that line.",
    "So the exemption check comes first here. The calculation comes second, on the weights and rates in MCGM's own rules.",
  ],
  limits: [
    "Capital value is fixed for five years at a time, so your bill may use an older, lower reckoner rate than this year's.",
    "The water lines depend on whether your connection is metered, so your bill's split can differ a little.",
    "The 500 sq ft exemption is for homes only. A shop or office pays the commercial rate of 1.90 percent.",
    "It is an estimate. The bill issued by the BMC is the authority.",
  ],
  faqs: [
    {
      q: "How much is the property tax in Mumbai?",
      a: "BMC property tax depends on the capital value of the flat, so there is no single figure. A home of 500 sq ft carpet or less pays nothing. Above that, the tax is 0.775 percent of capital value a year, so a flat with a capital value of 50 lakh rupees pays about 38,750 rupees a year.",
    },
    {
      q: "Does the 500 sq ft exemption apply to shops and offices?",
      a: "No. The BMC property tax exemption for 500 sq ft or less, in force since 1 January 2022, covers homes only. A shop or office pays the commercial rate of 1.90 percent of its capital value a year, whatever its size. For a home, the line is measured on carpet area, so use the carpet figure in your agreement, not the super built up area in a listing.",
    },
    {
      q: "What rate does the calculator use for a residential flat?",
      a: "The calculator uses 0.775 percent of capital value a year, from MCGM's rate table in force since 1 April 2015. It has ten parts. The largest are water tax at 0.253 percent, sewerage tax at 0.163 percent and general tax at 0.110 percent. For a shop or office the total is 1.90 percent.",
    },
    {
      q: "How does the calculator work out BMC property tax?",
      a: "It follows MCGM's formula. It takes the ready reckoner rate per square metre and multiplies it by 0.50 for a home, applies weights for building type, age and floor, and multiplies by the carpet area in square metres. That gives the capital value. The tax is 0.775 percent of it each year.",
    },
    {
      q: "How much does the age of the building reduce the tax?",
      a: "The age weight starts at 1.00 for a building up to 5 years old. It falls by 0.05 every five years, to 0.55 at 45 to 49 years and 0.50 after that. So a 30 year old building carries a quarter less capital value than a new one.",
    },
    {
      q: "Does unpaid property tax affect a sale?",
      a: "Yes. Unpaid BMC property tax stays with the flat rather than the person, so a buyer will want the dues cleared before registration. Ask for the last paid receipt before you pay a token amount. The bill issued by the BMC is the authority on what is outstanding.",
    },
  ],
  readNext: [
    { label: "BMC property tax explained", href: "/blog/bmc-property-tax" },
    { label: "Carpet area and loading", href: "/tools/carpet-area-calculator" },
    { label: "Property paperwork in Maharashtra", href: "/guides/property-paperwork-maharashtra" },
  ],
};

/**
 * The largest single opportunity in the investment cluster, and the reason it
 * is a tool rather than another article: "rental yield calculator" runs about
 * 1,900 searches a month in India at low competition, measured on
 * 8 September 2026, against 260 for the best keyword the advisory page itself
 * can target. People want the number, not the essay.
 *
 * It carries no benchmark and no verdict, deliberately. See src/lib/yield.ts.
 */
const rentalYieldTool: Tool = {
  slug: "rental-yield-calculator",
  component: "rentalYield",
  title: "Rental yield calculator",
  metaTitle: "Rental yield calculator: gross and net",
  metaDescription:
    "Work out the gross and net rental yield on a flat, after maintenance, property tax and vacancy, counting the stamp duty and brokerage you paid.",
  answer:
    "Gross rental yield is annual rent divided by the purchase price. Net yield divides income after society maintenance, property tax, repairs and vacancy by the price plus stamp duty, registration, brokerage and fit out. Net is the figure that matters, and on an Indian flat it is usually well below gross.",
  introHeading: "How do I work out the rental yield on a flat?",
  intro: [
    "Gross yield is annual rent divided by the price. Net yield also counts society maintenance, property tax, repairs and vacancy.",
    "It counts stamp duty, registration, brokerage and fit out as part of what you put in. This tool shows gross and net together, with the gap as its own figure.",
    "The second mode runs the question backwards. Enter the return you need and it shows the monthly rent that would reach it.",
  ],
  limits: [
    "It carries no benchmark, because yields vary by building, floor and pocket.",
    "Net income here is before income tax and before any loan.",
    "Payback is measured on rent alone, so resale is not included.",
    "It is a planning tool, not a valuation and not investment advice.",
  ],
  faqs: [
    {
      q: "Does Shree Giriraj publish a benchmark rental yield for Mumbai?",
      a: "No. Shree Giriraj does not publish a benchmark yield for Mumbai or for Borivali, Kandivali and Malad, because yields vary by building, floor and pocket. What a yield should be depends on what you paid and what else you could do with the money. Work out the net figure for the specific flat. Tell us the society name and we send the rent range from recent lettings.",
    },
    {
      q: "Does the calculator show gross yield or net yield?",
      a: "The rental yield calculator shows both, with the gap as its own figure. Gross yield is annual rent divided by the purchase price, with nothing taken off. Net yield takes society maintenance, property tax, repairs and expected vacancy off the rent, and adds stamp duty, registration, brokerage and fit out to the capital. Net is what the flat actually pays you.",
    },
    {
      q: "What formula does the rental yield calculator use?",
      a: "For gross yield, multiply the monthly rent by twelve and divide by the purchase price, then multiply by a hundred. For net yield, subtract a year of maintenance, property tax and repairs from the rent you expect to collect, then divide by the price plus all your buying costs.",
    },
    {
      q: "Should stamp duty be included in a rental yield calculation?",
      a: "In the net figure, yes. Stamp duty and registration in Mumbai run to several percent of the price and are paid in cash on top of it. That money is committed to the investment and cannot earn anywhere else, so leaving it out of the capital overstates the return.",
    },
    {
      q: "Does rental yield tell me whether a property is a good investment?",
      a: "Only half of it. Yield measures the income while you hold the flat. The other half is what the resale market gives you when you sell, which nobody can calculate in advance. A property can have a modest yield and still work, or a strong yield and be hard to sell.",
    },
    {
      q: "How do I find the rent a flat needs to earn a target yield?",
      a: "Use the second mode of the calculator, which runs the question backwards: enter the return you need and it shows the monthly rent that would reach it. Then compare that rent with what similar flats in the same building have actually let for.",
    },
  ],
  readNext: [
    { label: "Property investment advisory", href: "/services/investment-advisory" },
    { label: "Stamp duty and registration calculator", href: "/tools/stamp-duty-calculator-mumbai" },
    { label: "Carpet area and loading", href: "/tools/carpet-area-calculator" },
  ],
};

/**
 * The seller's tool, built for batch 2 of the buying and selling leads work
 * (17 November 2026). "property valuation" runs about 170 searches a month in
 * Mumbai and "property valuation mumbai" about 90, with low competition and no
 * strong calculator in the results. It uses the pocket rates the flats for sale
 * pages already publish; see src/lib/valuation.ts.
 */
const valuationTool: Tool = {
  slug: "property-valuation-calculator-mumbai",
  component: "flatValuation",
  title: "What is my flat worth? Property valuation calculator",
  metaTitle: "Property valuation calculator, Mumbai flats",
  metaDescription:
    "What is your flat worth? See the asking range in Borivali, Kandivali or Malad from dated pocket rates, then get registered sales near your building.",
  answer:
    "A flat's asking price in Borivali, Kandivali or Malad is roughly its area times the going rate per square foot for its pocket. As of November 2026, Borivali West resale flats asked a median of 36,228 rupees per sq ft of carpet (Mumbai Property Exchange). Enter your pocket and area to see the range; registered prices usually come in lower.",
  introHeading: "How do I calculate the value of my flat in Mumbai?",
  intro: [
    "Multiply the carpet area on your agreement by the going rate per square foot for your pocket. That gives the asking range: the price similar flats are listed at today.",
    "The rate changes a lot inside one suburb. In Kandivali West, Square Yards listed Mahavir Nagar at 36,450 rupees per sq ft (September 2026) and Charkop Sectors 2 and 4 at about 26,050 (October 2026). The pocket matters more than the suburb.",
    "The registered price, the figure on Index II after a sale, is usually below asking. So the tool ends with an offer: tell us the society and we send recent registered sales near your building, the number worth listing at.",
  ],
  limits: [
    "It shows an asking range from published portal rates, not a valuation report. A bank or a court needs a registered valuer.",
    "Portals do not always say whether a rate is on carpet or built up area, so each row names its source and month.",
    "It covers Borivali West, Kandivali West and Malad West. For the East side or another pocket, send us the building name.",
    "Age, floor and a lift move a flat within the range. We price those from registered sales rather than a formula.",
  ],
  faqs: [
    {
      q: "How do I calculate the value of my flat in Mumbai?",
      a: "Multiply the carpet area by the current rate per square foot for your pocket, then place it within the range by the building's age, floor and condition. As of November 2026, Borivali West resale flats asked a median of 36,228 rupees per sq ft of carpet (Mumbai Property Exchange, week ending 15 November). For the price to list at, compare recent registered sales in the same building or lane.",
    },
    {
      q: "Why do portals show different rates for the same pocket?",
      a: "Portals do not always say whether a rate is on carpet or built up area, and each reports a different month. Square Yards put the Borivali West average at 30,750 rupees per sq ft in September 2026, while Mumbai Property Exchange's resale median for the week ending 15 November 2026 was 36,228 per sq ft of carpet. Each row in the calculator names its source and month.",
    },
    {
      q: "How do I find the government valuation of my property in Maharashtra?",
      a: "The government valuation is the ready reckoner rate, published by IGR Maharashtra as the Annual Statement of Rates and searchable under e-ASR on its website. It sets the minimum value for stamp duty, not the market price. In most of Borivali, Kandivali and Malad the market asking rate is well above it.",
    },
    {
      q: "Is the asking price what my flat will sell for?",
      a: "Usually not exactly. Asking is what similar flats are listed at. The registered price on Index II after a sale is usually lower, and it moves with the building's age, the floor and how the society is run. That is why the calculator ends with recent registered sales near your building, which is the figure to list at.",
    },
    {
      q: "Is the valuation calculator the same as a bank valuation?",
      a: "No. A bank or court valuation comes from a registered valuer who inspects the flat and signs a report. This tool gives the market asking range, which is what buyers compare before they decide to visit. If your buyer's lender needs a valuation, the bank appoints its own valuer.",
    },
    {
      q: "Do flats in older buildings sell for less?",
      a: "Generally yes, within the same pocket. NoBroker's May 2026 report put I.C. Colony in Borivali West at 19,000 to 31,500 rupees per sq ft, with building age behind most of that spread. A building with a redevelopment proposal is priced differently again, so mention it if yours has one.",
    },
    {
      q: "Why does the valuation calculator ask for the society name?",
      a: "The society name matters because two buildings on the same lane can ask very different rates, because of age, upkeep, parking and whether the papers are in order. Registered sales from your own building or the next one are the closest comparison there is, and the society name is how we find them.",
    },
  ],
  readNext: [
    { label: "Sell your flat with us", href: "/services/resale-flats" },
    { label: "Selling your flat in Mumbai, step by step", href: "/blog/sell-flat-in-mumbai" },
    { label: "Property rates in Borivali, Kandivali and Malad, this month", href: "/blog/property-rates-borivali-kandivali-malad" },
    { label: "Society NOC for the sale of a flat", href: "/blog/society-noc-for-sale-of-flat-mumbai" },
    { label: "Ready reckoner rate in Mumbai", href: "/blog/ready-reckoner-rate-mumbai" },
    { label: "Index II, the registered sale record", href: "/blog/index-2-property-document" },
  ],
};

export const TOOLS: Tool[] = [
  valuationTool,
  stampDutyTool,
  areaTool,
  hraTool,
  interiorsTool,
  propertyTaxTool,
  capitalGainsTool,
  emiTool,
  rentalYieldTool,
  rentAgreementTool,
];

export const TOOL_SLUGS = TOOLS.map((t) => t.slug);

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

/** Each tool's own WhatsApp opener, picked up by the floating button through PageWhatsApp. */
export const TOOL_WHATSAPP: Record<string, string> = {
  "property-valuation-calculator-mumbai":
    "Hi Shree Giriraj, I am thinking of selling my flat in ___ (society ___, size ___). Please send recent registered sales near my building.",
  "stamp-duty-calculator-mumbai":
    "Hi Shree Giriraj, I used your stamp duty calculator. Please send the full cost sheet for a flat I am considering in ___.",
  "carpet-area-calculator":
    "Hi Shree Giriraj, can you confirm the real carpet area of a flat I am looking at in ___?",
  "bmc-property-tax-calculator":
    "Hi Shree Giriraj, can you check the property tax on my flat in ___?",
  "rental-yield-calculator":
    "Hi Shree Giriraj, what rent would a flat in ___ society fetch?",
  "home-loan-emi-calculator":
    "Hi Shree Giriraj, please send a cost sheet for a flat in my budget of ___.",
  "capital-gains-calculator-property":
    "Hi Shree Giriraj, I am planning to sell my flat in ___. What would it fetch?",
  "hra-calculator-rent-receipts":
    "Hi Shree Giriraj, I am looking for a flat on rent in ___, budget ___.",
  "interior-scope-builder":
    "Hi Shree Giriraj, I would like an interior estimate for my flat in ___.",
  "rent-agreement-stamp-duty-calculator-mumbai":
    "Hi Shree Giriraj, I need a registered rent agreement for a flat in ___.",
};
