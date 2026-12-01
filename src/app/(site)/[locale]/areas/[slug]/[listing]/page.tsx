import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { ConsultCTA } from "@/components/ConsultCTA";
import { ContactCTA } from "@/components/ContactCTA";
import { RelatedLinks } from "@/components/RelatedLinks";
import { InView } from "@/components/motion/InView";
import { StickyBar } from "@/components/motion/StickyBar";
import { FlatPriceEstimator } from "@/components/FlatPriceEstimator";
import { ShortlistForm } from "@/components/ShortlistForm";
import { SHORTLIST_SUBURB_FOR_AREA } from "@/lib/shortlist";
import { BHK_PAGES, getBhkPage, bhkPagePath } from "@/lib/bhk-pages";
import { BhkFlatsPage } from "@/components/BhkFlatsPage";
import { graph, breadcrumbNode, faqNode, localServiceNode } from "@/lib/schema";
import { pageUrls } from "@/lib/seo";
import { site, waLink } from "@/lib/config";
import { showPhone } from "@/lib/card";
import { getArea } from "@/lib/areas";
import { FLAT_LISTINGS, LISTING_SEGMENT, BHK_SIZES, bhkBudget, getListing, listingPath } from "@/lib/flats";
import { interlinksForListing } from "@/lib/interlinks";
import { projectsInArea, registrationAwaited } from "@/lib/project-links";

/**
 * The buying reads a sale page hands on to: the 1 BHK sums, the first flat
 * walk through, and the new projects guide where one exists for the suburb.
 * All three are English only, like this page, so plain anchors are right.
 */
const BUYING_READS: { href: string; label: string; hook: string; areas?: string[] }[] = [
  {
    href: "/blog/property-rates-borivali-kandivali-malad",
    label: "Property rates in Borivali, Kandivali and Malad, this month",
    hook: "Resale and new project rates per sq ft, pocket by pocket, with rents and yields.",
  },
  {
    href: "/blog/1-bhk-price-borivali-kandivali-malad",
    label: "1 BHK price in Borivali, Kandivali and Malad",
    hook: "The down payment, the EMI and the income a bank looks for.",
  },
  {
    href: "/blog/buy-first-flat-in-mumbai",
    label: "Buying your first flat in Mumbai, step by step",
    hook: "From the budget to the keys, in the order it happens.",
  },
  {
    href: "/guides/new-projects-borivali-west",
    label: "New projects in Borivali West",
    hook: "How to read a launch in Borivali West before you book.",
    areas: ["borivali-west"],
  },
];

export const revalidate = 86400;
// Only the pages listed by generateStaticParams exist. Anything else is an
// instant 404 instead of a server render, so bots probing made up URLs cost
// no compute (Vercel paused the site for CPU on 1 Dec 2026).
export const dynamicParams = false;

const LOCALE = "en";

/**
 * The promise that stands in for a listings grid (owner, 21 September 2026).
 * These pages are where the ads land, and a visitor who searched for flats
 * expects to scroll flats. There is no grid, so the page offers the better
 * thing instead: say what you want once, on WhatsApp, and get back only the
 * flats that fit. WhatsApp is the main route; the form stays below for anyone
 * who prefers it.
 *
 * "Usually the same day" is a promise the office has to keep. If it ever
 * cannot, change it here and in the ads together, never one without the other.
 */
const PROMISE = {
  sale: "Tell us the size, budget and pocket on WhatsApp. We send you the flats that fit, usually the same day.",
  rent: "Tell us the size, budget and where you work on WhatsApp. We send you the flats that fit, usually the same day.",
};

// Buyers choose by pocket; renters by the commute, which is what the rent
// pages' intros are about. The three things asked for follow the same split.
const ASK = {
  sale: "The size, your budget and the pocket you like.",
  rent: "The size, your budget and where you work.",
};

const HOW_INTRO = {
  sale: "Portals show you every flat that is listed. We send you only the ones that match your size, budget and pocket, so your weekend goes on flats worth seeing.",
  rent: "Portals show you every flat that is listed. We send you only the ones that match your size, budget and commute, so your weekend goes on flats worth seeing.",
};

function howSteps(intent: "sale" | "rent") {
  return [
    {
      title: "Send us three things",
      body: `${ASK[intent]} One WhatsApp message is enough.`,
    },
    {
      title: "Get your shortlist, usually the same day",
      body: "Flats that fit, each with its asking price and what we know about the building and the society.",
    },
    intent === "sale"
      ? {
          title: "Visit only what fits",
          body: "We arrange the visits, then check the title, society NOC and OC before you pay a token.",
        }
      : {
          title: "Move in without the running around",
          body: "We arrange the visits, verify the owner, and register the leave and licence with police verification.",
        },
  ];
}

/**
 * All six pages are built ahead of time. The parent segments' params are not
 * always passed down here, so the list is derived from the data on its own,
 * narrowed by whatever parent params do arrive.
 */
export function generateStaticParams({ params }: { params: { locale?: string; slug?: string } }) {
  if (params?.locale && params.locale !== LOCALE) return [];
  const listings = FLAT_LISTINGS.filter((l) => !params?.slug || l.area === params.slug).map((l) => ({
    ...(params?.slug ? {} : { slug: l.area }),
    listing: LISTING_SEGMENT[l.intent],
  }));
  const bhk = BHK_PAGES.filter((p) => !params?.slug || p.area === params.slug).map((p) => ({
    ...(params?.slug ? {} : { slug: p.area }),
    listing: p.segment,
  }));
  return [...listings, ...bhk];
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string; listing: string };
}): Promise<Metadata> {
  const b = getBhkPage(params.slug, params.listing);
  if (b && params.locale === LOCALE) {
    return { title: b.metaTitle, description: b.metaDescription, ...pageUrls(params.locale, b.path, [LOCALE]) };
  }
  const l = getListing(params.slug, params.listing);
  if (!l || params.locale !== LOCALE) return {};
  return {
    title: l.metaTitle,
    description: l.metaDescription,
    ...pageUrls(params.locale, listingPath(l), [LOCALE]),
  };
}

export default function FlatsPage({ params }: { params: { locale: string; slug: string; listing: string } }) {
  const { locale } = params;
  // Pages rendered on demand must set the locale themselves, or next-intl
  // falls back to reading request headers, which a static render forbids.
  setRequestLocale(locale);
  const bhkPage = getBhkPage(params.slug, params.listing);
  if (bhkPage) {
    const a = getArea(params.slug);
    if (!a || locale !== LOCALE) notFound();
    return <BhkFlatsPage page={bhkPage} areaName={a.longName} locale={locale} />;
  }
  const l = getListing(params.slug, params.listing);
  const area = getArea(params.slug);
  if (!l || !area || locale !== LOCALE) notFound();

  const path = listingPath(l);
  const trail: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Areas", path: "/areas" },
    { name: area.longName, path: `/areas/${area.slug}` },
    { name: l.intent === "sale" ? "Flats for sale" : "Flats for rent", path },
  ];
  const other = FLAT_LISTINGS.find((x) => x.area === l.area && x.intent !== l.intent);
  const newProjects = projectsInArea(l.area);

  return (
    <article>
      <JsonLd
        data={graph(
          breadcrumbNode(locale, trail),
          faqNode(l.faqs.map((f) => ({ question: f.q, answer: f.a }))),
          localServiceNode({
            locale,
            name: l.h1,
            path,
            place: l.place,
            description: l.metaDescription,
          }),
        )}
      />

      <header className="relative overflow-hidden bg-brand-indigo-deep text-paper">
        <div className="absolute inset-0">
          <Image src={l.image.src} alt={l.image.alt} fill priority sizes="100vw" className="object-cover opacity-45" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(21,27,61,.55) 0%, rgba(21,27,61,.4) 40%, rgba(21,27,61,.94) 100%)",
          }}
        />
        <div className="wrap relative py-14 md:py-20">
          <Breadcrumbs trail={trail} tone="dark" />
          <div className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
            {l.intent === "sale" ? "Flats for sale" : "Flats for rent"} · {l.place}
          </div>
          <h1 className="rise mt-3 max-w-[22ch] text-3xl text-white md:text-5xl">{l.h1}</h1>
          <div className="rise-2 mt-5 max-w-[58ch]">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                {l.intent === "sale" ? "Asking price by size" : "Asking rent by size"} in {l.place}
              </caption>
              <tbody className="divide-y divide-white/15">
                {l.quick.map((q) => (
                  <tr key={q.size}>
                    <th scope="row" className="py-2.5 pr-4 align-top font-display text-lg font-semibold text-bronze">
                      {q.size}
                    </th>
                    <td className="py-2.5 text-white">
                      <span className="text-lg font-medium">{q.figure}</span>
                      {q.basis && <span className="block text-xs text-paper/60">{q.basis}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-paper/65">{l.quickNote}</p>
          </div>
          <p className="rise-2 mt-5 max-w-[58ch] text-paper/80">{l.intro}</p>
          <p className="rise-3 mt-7 max-w-[34em] text-lg font-medium leading-snug text-white">{PROMISE[l.intent]}</p>
          <div className="rise-3 mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a href={waLink(l.waMessage)} target="_blank" rel="noopener" className="btn btn-wa">
              Get matching flats on WhatsApp
            </a>
            <a
              href={`tel:${site.phonePrimary}`}
              className="text-sm font-semibold text-bronze underline decoration-bronze/40 underline-offset-4"
            >
              Or call {showPhone(site.phonePrimary)}
            </a>
          </div>
          <p className="rise-3 mt-3 text-xs text-paper/60">Free, no obligation. Open {site.hours.label}.</p>
        </div>
      </header>

      <div className="wrap py-12">
        <div className="max-w-[68ch] rounded-r-xl border-l-[3px] border-bronze bg-paper-alt px-6 py-5">
          <div className="text-[0.56rem] font-bold uppercase tracking-[0.18em] text-bronze-deep">The short answer</div>
          <p className="mt-2.5 text-lg text-ink">{l.answer}</p>
          <p className="mt-3 text-xs text-muted">
            Updated on {l.updatedOn}: every figure read again against its source that day.
          </p>
        </div>

        <section className="mt-12" aria-labelledby="how-it-works">
          <div className="eyebrow">How it works</div>
          <h2 id="how-it-works" className="mt-3 text-2xl text-ink md:text-3xl">
            Tell us once. We do the searching.
          </h2>
          <p className="mt-3 max-w-[62ch] text-ink/80">{HOW_INTRO[l.intent]}</p>
          <InView as="ol" className="cascade mt-6 grid gap-4 md:grid-cols-3" threshold={0.15}>
            {howSteps(l.intent).map((step, i) => (
              <li
                key={step.title}
                style={{ ["--i" as string]: i }}
                className="rounded-2xl border border-line bg-white p-6"
              >
                <div className="font-display text-3xl font-semibold text-bronze-deep" aria-hidden="true">
                  {i + 1}
                </div>
                <div className="mt-2 font-semibold text-brand-indigo">{step.title}</div>
                <p className="mt-2 text-[0.97rem] text-ink/80">{step.body}</p>
              </li>
            ))}
          </InView>
          <div className="mt-8 max-w-4xl">
            <ShortlistForm
              intent={l.intent === "sale" ? "buy" : "rent"}
              suburb={SHORTLIST_SUBURB_FOR_AREA[l.area]}
              location={`listing-${l.area}-${l.intent}`}
            />
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl text-ink md:text-3xl">
            {l.intent === "sale" ? `1, 2 and 3 BHK flat prices in ${l.place}` : `1, 2 and 3 BHK rents in ${l.place}`}
          </h2>
          <InView className="cascade mt-6 grid gap-4 md:grid-cols-3" threshold={0.15}>
            {l.sizes.map((s, i) => (
              <div key={s.size} style={{ ["--i" as string]: i }} className="flex flex-col rounded-2xl border border-line bg-white p-6">
                <div className="font-display text-2xl font-semibold text-brand-indigo">
                  {l.intent === "sale" && getBhkPage(l.area, `${s.size[0]}-bhk-flats-for-sale`) ? (
                    <a href={bhkPagePath(l.area, s.size)} className="underline decoration-bronze/40 underline-offset-4">
                      {s.size}
                    </a>
                  ) : (
                    s.size
                  )}
                </div>
                {s.figure ? (
                  <div className="mt-2 text-lg text-ink">
                    ₹{s.figure}
                    {s.figureNote && <div className="text-xs text-muted">{s.figureNote}</div>}
                  </div>
                ) : s.figureNote ? (
                  <div className="mt-2 text-xs text-muted">{s.figureNote}</div>
                ) : null}
                <p className="mt-3 text-[0.97rem] text-ink/85">{s.suits}</p>
                <div className="mt-auto pt-4 text-sm text-ink/75">
                  <span className="font-semibold text-brand-indigo">What we check: </span>
                  {s.check}
                </div>
                {l.intent === "sale" && getBhkPage(l.area, `${s.size[0]}-bhk-flats-for-sale`) && (
                  <a href={bhkPagePath(l.area, s.size)} className="mt-4 text-sm font-semibold text-brand-indigo underline underline-offset-4">
                    {s.size} prices pocket by pocket
                  </a>
                )}
              </div>
            ))}
          </InView>
          <p className="mt-3 max-w-[68ch] text-xs text-muted">{l.figuresNote}</p>
        </section>

        {l.pockets && (
          <section className="mt-12" aria-labelledby="bhk-by-pocket">
            <h2 id="bhk-by-pocket" className="text-2xl text-ink md:text-3xl">
              What each budget buys in {l.place}, pocket by pocket
            </h2>
            <p className="mt-3 max-w-[68ch] text-ink/80">
              Each cell is the pocket&apos;s published asking rate times the size of the flat. Find your budget in a
              row, and that is the pocket and size to ask us about.
            </p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <caption className="sr-only">1, 2 and 3 BHK asking prices by pocket in {l.place}</caption>
                <thead className="bg-paper-alt text-xs uppercase tracking-wider text-muted">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Pocket and rate source</th>
                    {BHK_SIZES.map((s) => (
                      <th key={s.size} scope="col" className="px-4 py-3 font-semibold">
                        {s.size}
                        <span className="block font-normal normal-case tracking-normal">{s.label}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line bg-white">
                  {l.pockets.map((p) => (
                    <tr key={p.label}>
                      <th scope="row" className="px-4 py-3 font-medium text-brand-indigo">
                        {p.label}
                        <span className="block text-xs font-normal text-muted">{p.note}</span>
                      </th>
                      {BHK_SIZES.map((s) => (
                        <td key={s.size} className="px-4 py-3 text-ink/85">
                          {bhkBudget(p.low, p.high, s.low, s.high)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 max-w-[68ch] text-xs text-muted">
              Asking figures, not prices paid. 400 to 450 sq ft is the 1 BHK carpet size our resale service quotes; 700
              and 950 sq ft are 2 and 3 BHK sizes in the new projects on this site. Square Yards and NoBroker quote
              asking rates without stating the area basis. Rates per sq ft of carpet run higher: Mumbai Property
              Exchange put the Borivali West resale median at 36,228 per sq ft of carpet in the week ending 15
              November 2026. Ask us what any price is quoted on. Stamp duty adds 6 percent for most buyers, and
              registration up to 30,000 rupees.
            </p>
          </section>
        )}

        {l.pockets && (
          <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div className="max-w-[60ch]">
              <h2 className="text-2xl text-ink md:text-3xl">Property rates in {l.place} per sq ft</h2>
              <ul className="mt-5 divide-y divide-line rounded-2xl border border-line bg-white">
                {l.pockets.map((p) => (
                  <li key={p.label} className="flex items-baseline justify-between gap-4 px-5 py-3">
                    <span className="text-ink">{p.label}</span>
                    <span className="text-right text-sm text-ink/80">
                      ₹{p.low.toLocaleString("en-IN")}
                      {p.high !== p.low && ` to ₹${p.high.toLocaleString("en-IN")}`} per sq ft
                      <span className="block text-xs text-muted">{p.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <FlatPriceEstimator pockets={l.pockets} place={l.place} />
          </section>
        )}

        <section className="mt-12 max-w-[68ch]">
          <h2 className="text-2xl text-ink md:text-3xl">What we check before you {l.intent === "sale" ? "pay a token" : "sign"}</h2>
          <ul className="mt-5 space-y-2.5">
            {l.checks.map((c) => (
              <li key={c} className="flex gap-3 text-ink/85">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <aside className="mt-8 rounded-2xl border border-bronze/30 bg-brand-indigo-deep p-6 text-paper md:p-7">
            <p className="font-display text-lg leading-snug text-white md:text-xl">
              Still scrolling? {l.intent === "sale" ? "Send us the size, budget and pocket" : "Send us the size, budget and where you work"}, and we will send the flats that fit, usually the same day.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href={waLink(l.waMessage)} target="_blank" rel="noopener" className="btn btn-wa">
                Get matching flats on WhatsApp
              </a>
              <a href="#enquire" className="text-sm font-semibold text-bronze underline decoration-bronze/40 underline-offset-4">
                Or leave your details below
              </a>
            </div>
            <p className="mt-3 text-xs text-paper/60">Free, no obligation, usually answered the same day.</p>
          </aside>
        </section>

        {l.intent === "sale" && (
          <section className="mt-14 max-w-[76ch]" aria-labelledby="new-or-resale">
            <h2 id="new-or-resale" className="text-2xl text-ink md:text-3xl">
              New projects in {l.place}, or a resale flat?
            </h2>
            {newProjects.length > 0 ? (
              <>
                <p className="mt-3 text-ink/80">
                  A resale flat is ready to move into and priced against the building next door. A new project lets
                  you pay in stages and choose the floor. These are the {l.place} launches on our list, compared side
                  by side on the{" "}
                  <a href={`/projects#${l.area === "kandivali" ? "kandivali-west" : "borivali-west"}`} className="font-semibold text-brand-indigo underline underline-offset-4">
                    new projects page
                  </a>
                  .
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {newProjects.map((p) => (
                    <li key={p.slug}>
                      <a
                        href={`/projects/${p.slug}`}
                        className="group block rounded-xl border border-line bg-white p-4 transition hover:border-bronze hover:shadow-md"
                      >
                        <span className="font-display text-lg text-brand-indigo">{p.name}</span>
                        <span className="mt-1 block text-sm text-ink/70 group-hover:text-ink">
                          {registrationAwaited(p.slug)
                            ? "MahaRERA registration awaited. Register your interest for updates."
                            : "Configurations, the from about price and the MahaRERA status."}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-3 text-ink/80">
                Our{" "}
                <a href="/projects" className="font-semibold text-brand-indigo underline underline-offset-4">
                  new projects page
                </a>{" "}
                lists launches in Kandivali West and Borivali West. For a launch in {l.place}, send us your budget on
                WhatsApp and we share the projects that fit, each with its MahaRERA registration checked.
              </p>
            )}
            <h3 className="mt-8 font-display text-xl text-brand-indigo">Read before you buy</h3>
            <ul className="mt-3 space-y-3">
              {BUYING_READS.filter((r) => !r.areas || r.areas.includes(l.area)).map((r) => (
                <li key={r.href} className="text-ink/80">
                  <a href={r.href} className="font-semibold text-brand-indigo underline underline-offset-4">
                    {r.label}
                  </a>
                  : {r.hook}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-14">
          <h2 className="text-2xl text-ink md:text-3xl">Common questions</h2>
          <InView className="cascade mt-6 grid items-start gap-3 md:grid-cols-2" threshold={0.1}>
            {l.faqs.map((f, i) => (
              <details key={f.q} style={{ ["--i" as string]: i }} className="group rounded-xl border border-line bg-white px-5 py-3.5 open:shadow-sm">
                <summary className="cursor-pointer list-none font-medium text-brand-indigo marker:content-none">
                  <span className="flex items-center justify-between gap-4">
                    {f.q}
                    <span className="shrink-0 text-bronze-deep transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-[0.97rem] text-ink/75">{f.a}</p>
              </details>
            ))}
          </InView>
        </section>

        <details className="mt-12 max-w-[68ch] rounded-xl border border-line p-5">
          <summary className="cursor-pointer list-none text-[0.62rem] font-bold uppercase tracking-[0.18em] text-muted marker:content-none">
            Where these figures come from. Asking rates and rents, not prices paid.
          </summary>
          <ul className="mt-4 space-y-2 text-sm">
            {l.sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-brand-indigo underline underline-offset-4">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>
        </details>

        {other && (
          <p className="mt-8 text-sm text-muted">
            Looking to {other.intent === "sale" ? "buy" : "rent"} instead? See{" "}
            <a href={listingPath(other)} className="font-semibold text-brand-indigo underline underline-offset-4">
              flats for {other.intent} in {other.place}
            </a>
            , or read the full{" "}
            <a href={`/areas/${area.slug}`} className="font-semibold text-brand-indigo underline underline-offset-4">
              {area.longName} area guide
            </a>
            {l.intent === "rent" ? (
              <>
                . Weighing renting against buying? Our{" "}
                <a href="/blog/rent-or-buy-borivali-kandivali-malad" className="font-semibold text-brand-indigo underline underline-offset-4">
                  rent or buy guide
                </a>{" "}
                works out the break even for each suburb.
              </>
            ) : (
              "."
            )}
          </p>
        )}
      </div>

      <RelatedLinks
        links={interlinksForListing(l.area, l.intent, locale)}
        locale={locale}
        tone="alt"
        heading={`Buying or renting in ${l.place}, and the sums behind it`}
        intro="The services that go with this search, the calculators that use these figures, the other two suburbs, and the articles that go deeper."
      />

      <ConsultCTA locale={locale} formLocation={`flats-${l.intent}-${l.area}`} />
      <div id="enquire">
        <ContactCTA locale={locale} formLocation={`flats-${l.intent}-${l.area}-footer`} presetArea={area.longName} />
      </div>
      <StickyBar message={l.waMessage} waLabel="Flats on WhatsApp" callLabel="Call" />
    </article>
  );
}
