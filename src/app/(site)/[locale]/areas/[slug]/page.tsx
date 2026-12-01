import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { client } from "@/sanity/client";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { ConsultCTA } from "@/components/ConsultCTA";
import { HeroVideo } from "@/components/HeroVideo";
import { FactChips } from "@/components/motion/FactChips";
import { GrowBars } from "@/components/motion/GrowBars";
import { AutoScene } from "@/components/motion/AutoScene";
import { InView } from "@/components/motion/InView";
import { Parallax } from "@/components/motion/Parallax";
import { CountUp } from "@/components/motion/CountUp";
import { StickyBar } from "@/components/motion/StickyBar";
import { RelatedLinks } from "@/components/RelatedLinks";
import { LitMap } from "@/components/motion/LitMap";
import { RisingTower } from "@/components/motion/RisingTower";
import { interlinksForArea } from "@/lib/interlinks";
import { FLAT_LISTINGS, listingPath } from "@/lib/flats";
import { agencyPagePath, getAgencyPage } from "@/lib/agency-pages";
import { ContactCTA } from "@/components/ContactCTA";
import { ShortlistForm } from "@/components/ShortlistForm";
import { SHORTLIST_SUBURB_FOR_AREA } from "@/lib/shortlist";
import { graph, breadcrumbNode, faqNode, placeNode } from "@/lib/schema";
import { pageUrls } from "@/lib/seo";
import { site, waLink } from "@/lib/config";
import { AREA_STATS_SOURCE } from "@/lib/homepage-content";
import {
  AREAS,
  getArea,
  getAreaPanel,
  areaIsComplete,
  isInputBlock,
  type InputBlock,
  type AreaInvite,
} from "@/lib/areas";

export const revalidate = 86400;
// Only the pages listed by generateStaticParams exist. Anything else is an
// instant 404 instead of a server render, so bots probing made up URLs cost
// no compute (Vercel paused the site for CPU on 1 Dec 2026).
export const dynamicParams = false;

/** English only, in line with the rest of the 2026 content. */
const AREA_LOCALE = "en";

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  if (params.locale !== AREA_LOCALE) return [];
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const area = getArea(params.slug);
  if (!area || params.locale !== AREA_LOCALE) return {};

  const complete = areaIsComplete(area);
  return {
    title: area.metaTitle,
    description: area.seoDescription ?? area.metaDescription,
    ...pageUrls(params.locale, `/areas/${area.slug}`, [
      AREA_LOCALE,
    ]),
    // A page still carrying an input block is half written. It can be reviewed
    // on a deployment, but it must not compete for the query it is aimed at,
    // and it must never be the version Google indexes first.
    ...(complete ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function AreaPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const { locale, slug } = params;
  const area = getArea(slug);
  const panel = getAreaPanel(slug);
  if (!area || !panel || locale !== AREA_LOCALE) notFound();

  const trail: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Areas", path: "/areas" },
    { name: area.longName, path: `/areas/${area.slug}` },
  ];

  const complete = areaIsComplete(area);
  const listings = FLAT_LISTINGS.filter((l) => l.area === area.slug);

  return (
    <article>
      <JsonLd
        data={graph(
          breadcrumbNode(locale, trail),
          faqNode(area.faqs.map((f) => ({ question: f.q, answer: f.a }))),
          placeNode({
            locale,
            name: area.place,
            path: `/areas/${area.slug}`,
            description: area.seoDescription ?? area.metaDescription,
          }),
        )}
      />

      <header className="relative overflow-hidden bg-brand-indigo-deep text-paper">
        <div className="absolute inset-0 opacity-50">
          <HeroVideo
            src={area.motion.video.src}
            poster={area.motion.video.poster}
            alt={area.hero?.alt ?? `${area.longName}, Mumbai`}
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(21,27,61,.58) 0%, rgba(21,27,61,.38) 40%, rgba(21,27,61,.93) 100%)",
          }}
        />
        <div className="wrap relative py-14 md:py-20">
          <Breadcrumbs trail={trail} tone="dark" />
          <div className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
            Area guide
          </div>
          <h1 className="rise mt-3 max-w-[20ch] text-3xl text-white md:text-5xl">
            {area.h1 ?? area.longName}
          </h1>
          <p className="rise-2 mt-5 max-w-[58ch] text-paper/80">
            {area.metaDescription}
          </p>
          <FactChips
            facts={panel.stats.map((s) => {
              const m = s.value.match(/^₹([\d,]+)$/);
              return m
                ? { value: Number(m[1].replace(/,/g, "")), prefix: "₹", label: s.label }
                : { text: s.value, label: s.label };
            })}
          />
        </div>
      </header>

      <div className="wrap py-12">
        {!complete && (
          // Visible on the page on purpose. This page is unfinished, it is
          // noindexed, and anyone reviewing it should be able to see that at a
          // glance rather than mistake a prompt for copy.
          <div className="mb-10 rounded-xl border border-bronze/40 bg-bronze/10 px-5 py-4 text-sm text-ink">
            <b>Draft.</b> The flagged blocks below need your local knowledge.
            This page is set to noindex until they are written, so it will not
            appear in search while it is in this state.
          </div>
        )}

        <div className="mb-10 max-w-[68ch] rounded-r-xl border-l-[3px] border-bronze bg-paper-alt px-6 py-5">
          <div className="text-[0.56rem] font-bold uppercase tracking-[0.18em] text-bronze-deep">
            The short answer
          </div>
          <p className="mt-2.5 text-lg text-ink">{area.answer}</p>
          <p className="mt-3 text-xs text-muted">
            Updated on {area.updatedOn}: every rate read again against its source that day.
          </p>
        </div>

        {getAgencyPage(area.slug) && (
          <p className="mb-6 max-w-[68ch] text-ink/85">
            Looking for a real estate agency in {area.place}? See{" "}
            <a
              href={agencyPagePath(area.slug)}
              className="font-semibold text-brand-indigo underline underline-offset-4"
            >
              Real estate agency in {area.place}
            </a>
            , with our pockets, services and a same day shortlist.
          </p>
        )}

        <div className="max-w-[68ch] space-y-4 text-ink/90">
          {area.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        {/* Measured figures, not illustrative ones. See AREA_PANELS. */}
        <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          {panel.stats.map((s) => (
            <div key={s.label} className="bg-paper p-5">
              <dt className="text-xs uppercase tracking-wider text-muted">
                {s.label}
              </dt>
              <dd className="mt-1 text-2xl text-ink">
                {/^₹[\d,]+$/.test(s.value) ? (
                  <CountUp value={Number(s.value.replace(/[₹,]/g, ""))} prefix="₹" />
                ) : (
                  s.value
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-xs text-muted">
          {AREA_STATS_SOURCE} These three figures are resale listings on those
          two portals. The Square Yards and NoBroker averages elsewhere on this
          page cover all listings and do not state the area basis, so they differ;
          each is named with its month. Carpet area figures run higher: Mumbai
          Property Exchange put the Borivali West resale median at 36,228 per sq
          ft of carpet in the week ending 15 November 2026.
        </p>

        <div className="mt-10 max-w-[68ch] rounded-xl border border-line bg-paper-alt p-5">
          <div className="text-[0.56rem] font-bold uppercase tracking-[0.18em] text-bronze-deep">
            What we would watch
          </div>
          <p className="mt-2 text-ink">{panel.watch}</p>
        </div>

        {/* Straight to the flats, for readers who came here to buy or rent. */}
        {listings.length > 0 && (
          <div className="mt-10 grid max-w-[68ch] gap-3 sm:grid-cols-2">
            {area.slug !== "malad" && (
              <a
                href="/projects"
                className="group rounded-xl border border-line bg-white p-5 transition hover:border-bronze hover:shadow-md sm:col-span-2"
              >
                <div className="text-[0.56rem] font-bold uppercase tracking-[0.18em] text-bronze-deep">New homes</div>
                <div className="mt-1.5 font-display text-lg text-brand-indigo">
                  New projects in {area.place}
                </div>
                <div className="mt-1 text-sm text-ink/70 group-hover:text-ink">
                  Compared side by side: BHK, from about price, possession and MahaRERA status
                </div>
              </a>
            )}
            {listings.map((l) => (
              <a
                key={l.intent}
                href={listingPath(l)}
                className="group rounded-xl border border-line bg-white p-5 transition hover:border-bronze hover:shadow-md"
              >
                <div className="text-[0.56rem] font-bold uppercase tracking-[0.18em] text-bronze-deep">
                  {l.intent === "sale" ? "Buying" : "Renting"}
                </div>
                <div className="mt-1.5 font-display text-lg text-brand-indigo">
                  1, 2 and 3 BHK flats for {l.intent} in {l.place}
                </div>
                <div className="mt-1 text-sm text-ink/70 group-hover:text-ink">
                  {l.intent === "sale" ? "Asking rates by pocket, and what a flat asks" : "Rents by size, deposits and the agreement"}
                </div>
              </a>
            ))}
          </div>
        )}

        <div className="mt-14 space-y-14">
          {area.sections.map((s) =>
            isInputBlock(s) ? (
              <PendingSection key={s.heading} block={s} />
            ) : (
              <section key={s.heading}>
                <InView className="cascade max-w-[68ch]">
                  <h2 style={{ ["--i" as string]: 0 }} className="text-2xl text-ink md:text-3xl">{s.heading}</h2>
                  <div className="mt-4 space-y-4 text-[1.02rem] leading-relaxed text-ink/85">
                    {s.body.map((para, pi) => (
                      <p key={para.slice(0, 48)} style={{ ["--i" as string]: pi + 1 }}>{para}</p>
                    ))}
                    {s.bullets && (
                      <ul className="space-y-2">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex gap-3">
                            <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {s.after?.map((para) => (
                      <p key={para.slice(0, 48)}>{para}</p>
                    ))}
                  </div>
                </InView>
                {s.image && (
                  <figure className="mt-8 max-w-[76ch]">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                      <Parallax strength={40} className="absolute -inset-y-6 inset-x-0">
                        <div className="relative h-full w-full">
                          <Image
                            src={s.image.src}
                            alt={s.image.alt}
                            fill
                            sizes="(min-width: 1024px) 760px, 100vw"
                            className="object-cover"
                          />
                        </div>
                      </Parallax>
                    </div>
                    {s.image.caption && (
                      <figcaption className="mt-2.5 text-sm text-muted">{s.image.caption}</figcaption>
                    )}
                  </figure>
                )}
                {s.scene === "map" && (
                  <LitMap spec={area.motion.map} name={area.longName} rates={area.motion.pockets} />
                )}
                {s.scene === "redevelopment" && (
                  <RisingTower caption="A society of four floors becomes a tower on the same plot. The extra floors are what pays for the new flats; how they are shared is what the agreement is for." />
                )}
                {s.scene === "pockets" && (
                  <div className="mt-10 grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-stretch">
                    <div className="rounded-2xl border border-line bg-white p-6">
                      <div className="eyebrow">Asking rates by pocket</div>
                      <div className="mt-5">
                        <GrowBars bars={area.motion.pockets} footnote={area.motion.pocketsNote} />
                      </div>
                    </div>
                    <AutoScene scenes={area.motion.pocketScenes} />
                  </div>
                )}
                {s.scene === "landmarks" && (
                  <div className="mt-10">
                    <AutoScene scenes={area.motion.landmarks} />
                  </div>
                )}
                {s.scene === "rents" && (
                  <div className="mt-10 max-w-[68ch] rounded-2xl border border-line bg-white p-6">
                    <div className="eyebrow">Asking rents by size</div>
                    <div className="mt-5">
                      <GrowBars bars={area.motion.rents} footnote={area.motion.rentsNote} />
                    </div>
                  </div>
                )}
                {s.links && s.links.length > 0 && (
                  <ul className="mt-6 grid max-w-[68ch] gap-2 sm:grid-cols-2">
                    {s.links.map((lk) => (
                      <li key={lk.href}>
                        <a
                          href={lk.href}
                          className="block rounded-lg border border-line bg-white px-4 py-3 text-sm font-medium text-brand-indigo transition hover:border-bronze hover:shadow-sm"
                        >
                          {lk.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                {s.invite && <Invite invite={s.invite} />}
              </section>
            ),
          )}
        </div>

        <section className="mt-14">
          <h2 className="text-2xl text-ink md:text-3xl">Common questions</h2>
          <InView className="cascade mt-6 grid items-start gap-3 md:grid-cols-2" threshold={0.1}>
            {area.faqs.map((f, i) => (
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

        {area.sources.length > 0 && (
          <details className="mt-12 max-w-[68ch] rounded-xl border border-line p-5">
            <summary className="cursor-pointer list-none text-[0.62rem] font-bold uppercase tracking-[0.18em] text-muted marker:content-none">
              Sources
            </summary>
            <p className="mt-3 text-sm text-muted">
              Market figures as of {area.figuresAsOf}. Asking rates, not prices paid.
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {area.sources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-indigo underline underline-offset-4"
                  >
                    {src.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        )}

        <p className="mt-10 max-w-[68ch] text-sm text-muted">
          We work across {site.areas.join(", ")}, and occasionally in{" "}
          {site.extendedAreas.join(" and ")}.
        </p>
      </div>

      <div className="wrap max-w-5xl pb-14">
        <ShortlistForm intent="buy" suburb={SHORTLIST_SUBURB_FOR_AREA[area.slug]} location={`area-${area.slug}`} />
      </div>

      <RelatedLinks
        links={interlinksForArea(area.slug, locale)}
        locale={locale}
        tone="alt"
        heading={`What we do in ${area.longName}, and the sums behind it`}
        intro="The services we run in this suburb, the calculators that use its rates, the other two suburbs, and the articles that go deeper."
      />

      <ConsultCTA locale={locale} formLocation={`area-${area.slug}`} />
      <div id="enquire">
        <ContactCTA
          locale={locale}
          formLocation={`area-${area.slug}-footer`}
          presetArea={area.longName}
        />
      </div>
      <StickyBar
        message={`Hi Shree Giriraj, I am looking at property in ${area.longName}. Can you help?`}
        waLabel="WhatsApp"
        callLabel="Call"
      />
    </article>
  );
}

/**
 * The invitation that follows a section. One hook sentence, one WhatsApp
 * button with the message already written, one quiet alternative. The offer
 * is always the answer to the reader's own case, free, which is what makes
 * it an invitation rather than a sales interruption.
 */
function Invite({ invite }: { invite: AreaInvite }) {
  return (
    <aside className="mt-8 max-w-[68ch] rounded-2xl border border-bronze/30 bg-brand-indigo-deep p-6 text-paper md:p-7">
      <p className="font-display text-lg leading-snug text-white md:text-xl">{invite.hook}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={waLink(invite.message)}
          target="_blank"
          rel="noopener"
          className="btn btn-wa"
        >
          {invite.button}
        </a>
        <a href="#enquire" className="text-sm font-semibold text-bronze underline decoration-bronze/40 underline-offset-4">
          Or leave your details below
        </a>
      </div>
      <p className="mt-3 text-xs text-paper/60">We reply on WhatsApp with options that fit, usually the same day. Free, no obligation.</p>
    </aside>
  );
}

/** An unwritten section, shown as the questions it is waiting on. */
function PendingSection({ block }: { block: InputBlock }) {
  return (
    <section className="max-w-[68ch] rounded-xl border border-dashed border-bronze/50 p-6">
      <div className="flex items-baseline gap-3">
        <h2 className="text-2xl text-ink/70 md:text-3xl">{block.heading}</h2>
        <span className="shrink-0 rounded-full border border-bronze/40 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider text-bronze-deep">
          Needs you
        </span>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-ink/60">
        {block.prompts.map((p) => (
          <li key={p} className="flex gap-2.5">
            <span aria-hidden="true" className="text-bronze-deep">
              ·
            </span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
