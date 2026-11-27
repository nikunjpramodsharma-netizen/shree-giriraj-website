/**
 * Who each calculator is for, one line each, and the short questions for the
 * /tools hub. Kept apart from tools.ts so the hub copy can change without
 * touching the registry.
 */

export const TOOL_AUDIENCE: Record<string, string> = {
  "property-valuation-calculator-mumbai": "For owners in Borivali, Kandivali and Malad who want to know what their flat would ask before they list it.",
  "stamp-duty-calculator-mumbai": "For anyone buying a flat in Mumbai who wants the cash needed for duty and registration.",
  "carpet-area-calculator": "For buyers comparing listings who want the area they can actually use.",
  "bmc-property-tax-calculator": "For owners and buyers in Mumbai checking whether the 500 sq ft exemption applies.",
  "rental-yield-calculator": "For investors and owners weighing what a flat really earns as rent.",
  "home-loan-emi-calculator": "For first time and upgrading buyers planning the EMI and the cash on the day.",
  "capital-gains-calculator-property": "For owners planning to sell who want to see the tax before they list.",
  "hra-calculator-rent-receipts": "For salaried tenants claiming HRA who need the exemption and the rent receipts.",
  "interior-scope-builder": "For new owners about to brief designers who want quotes they can compare.",
  "rent-agreement-stamp-duty-calculator-mumbai": "For landlords and tenants in Mumbai who want the full cost of registering a rent agreement.",
};

export const TOOLS_HUB_FAQS: { q: string; a: string }[] = [
  {
    q: "What do Shree Giriraj's free property calculators cover?",
    a: "The numbers around buying, owning, renting and selling a flat in Mumbai: stamp duty, rent agreement costs, carpet area, property tax, rental yield, home loan EMI, capital gains, HRA, a flat valuation and an interior scope. Each calculator page says what it covers and what it leaves out.",
  },
  {
    q: "Are the Shree Giriraj calculators free?",
    a: "Yes. All ten calculators are free, with no signup and no email. Nothing sits behind a form, and for some of them you can copy a link to your result. Sharing a result is optional, and the numbers you enter are all that is asked for.",
  },
  {
    q: "Can Shree Giriraj check a calculator result for me?",
    a: "Yes. Tap the WhatsApp button under any result and your inputs go into the message. We reply the same day, free and with no obligation. For tax questions, a chartered accountant should confirm the final figure, because the calculators are estimates for planning.",
  },
  {
    q: "Which calculator should I use first when buying a flat?",
    a: "Start with the stamp duty calculator for the duty and registration cash, then the carpet area calculator to compare flats on the rate per carpet foot, then the home loan EMI calculator for the monthly EMI and the cash needed on the day. The BMC property tax calculator checks the yearly tax once you own it.",
  },
  {
    q: "Which calculator helps a landlord or a tenant?",
    a: "The rent agreement stamp duty calculator adds up duty, registration and the handling charge for a Mumbai rent agreement. Tenants claiming house rent allowance can use the HRA calculator and rent receipt generator. Landlords weighing a flat as an investment can use the rental yield calculator for gross and net yield.",
  },
  {
    q: "Which calculators should an owner use before selling a flat?",
    a: "Before selling, use the property valuation calculator to see the asking range for your pocket, and the capital gains calculator to see the tax on a long term gain. The BMC property tax calculator checks whether the 500 sq ft exemption applies, because unpaid property tax stays with the flat.",
  },
  {
    q: "Are the calculator results exact?",
    a: "No. Every calculator gives an estimate for planning, not a quotation, a valuation or tax advice. Rates are dated on each page, and each page lists what the tool leaves out. The bill, the lender's offer or the figure on the IGR portal is the one that counts.",
  },
];
