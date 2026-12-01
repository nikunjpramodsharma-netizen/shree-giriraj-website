import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { client } from "@/sanity/client";
import { postLocaleIndexQuery } from "@/sanity/queries";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { ConsultCTA } from "@/components/ConsultCTA";
import { ContactCTA } from "@/components/ContactCTA";
import { PostOffer } from "@/components/PostOffer";
import type { PostOffer as Offer } from "@/lib/post-offers";
import { graph, breadcrumbNode, faqNode, itemListNode } from "@/lib/schema";
import { pageUrls, absoluteUrl, SITE_URL } from "@/lib/seo";
import { formatDate } from "@/lib/blog";
import { PILLARS, getPillar, type Spoke } from "@/lib/pillars";
import { getAllPosts } from "@/lib/posts";
import { MarkdownPost, type RelatedCard } from "@/components/MarkdownPost";
import {
  GUIDE_OFFERS,
  getGuide,
  getPublishedGuides,
} from "@/lib/guides";
import { postVisual } from "@/lib/blog";
import { articleDates } from "@/lib/published-dates";
import { AUTHOR } from "@/lib/author";

export const revalidate = 86400;
// Only the pages listed by generateStaticParams exist. Anything else is an
// instant 404 instead of a server render, so bots probing made up URLs cost
// no compute (Vercel paused the site for CPU on 1 Dec 2026).
export const dynamicParams = false;

/** Guides are English only, so this is the only locale that gets routes. */
const GUIDE_LOCALE = "en";

/** Early, warm offer for a reader working through the paperwork. */
const GUIDE_OFFER: Offer = {
  heading: "Buying, selling or renting in Borivali, Kandivali or Malad?",
  body: "We check the papers on the flat before you pay a token and see them through to registration with you. MHADA paperwork we handle anywhere in Mumbai.",
  whatsapp: "Hi Shree Giriraj, I need help with the paperwork for a flat in ___.",
  button: "Ask about your flat",
};

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  if (params.locale !== GUIDE_LOCALE) return [];
  return [
    ...PILLARS.map((p) => ({ slug: p.slug })),
    // Long form guides from content/guides, once their files exist.
    ...getPublishedGuides().map((g) => ({ slug: g.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const pillar = getPillar(params.slug);
  if (params.locale !== GUIDE_LOCALE) return {};
  if (!pillar) {
    const guide = getGuide(params.slug);
    if (!guide) return {};
    const urls = pageUrls(params.locale, `/guides/${guide.slug}`, [
      GUIDE_LOCALE,
    ]);
    return {
      title: guide.metaTitle ?? guide.title,
      description: guide.metaDescription ?? guide.answer,
      ...urls,
      openGraph: {
        ...urls.openGraph,
        type: "article",
        images: [{ url: postVisual(guide).image, alt: postVisual(guide).alt }],
        publishedTime: articleDates(guide).published,
        modifiedTime: articleDates(guide).modified,
        authors: [AUTHOR.name],
        section: "Guides",
      },
      ...(guide.isReady ? {} : { robots: { index: false, follow: true } }),
    };
  }
  return {
    title: pillar.metaTitle,
    description: pillar.metaDescription,
    // English only content, so a single available locale and therefore a
    // canonical with no hreflang cluster. See buildAlternates.
    ...pageUrls(params.locale, `/guides/${pillar.slug}`, [
      GUIDE_LOCALE,
    ]),
  };
}

/**
 * Which spoke slugs have a genuinely published English post behind them.
 *
 * Everything else on the pillar still renders, as plain text rather than a
 * link. A hub that links into holes is worse than one that shows the shape of
 * the cluster and fills in over time.
 */
async function publishedSpokes(): Promise<Set<string>> {
  // Posts written in the repo count as soon as they carry no open markers.
  // Until this line existed the hub read Sanity alone, so all thirteen
  // finished markdown articles sat on it labelled "Soon" with no link.
  const fromRepo = getAllPosts()
    .filter((p) => p.isReady)
    .map((p) => p.slug);
  try {
    const rows = await client.fetch<{ slug: string; locales: string[] }[]>(
      postLocaleIndexQuery,
    );
    return new Set([
      ...fromRepo,
      ...(rows || [])
        .filter((r) => (r.locales ?? []).includes(GUIDE_LOCALE))
        .map((r) => r.slug),
    ]);
  } catch {
    // Sanity unreachable is not a reason to 500 a static reference page.
    return new Set(fromRepo);
  }
}

export default async function GuidePage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const { locale, slug } = params;
  if (locale !== GUIDE_LOCALE) notFound();
  const pillar = getPillar(slug);
  if (!pillar) {
    const guide = getGuide(slug);
    if (!guide) notFound();
    // The other guides in the series that exist, as the "Read next" row.
    const siblings: RelatedCard[] = getPublishedGuides()
      .filter((g) => g.slug !== guide.slug)
      .map((g) => ({
        href: `/guides/${g.slug}`,
        title: g.label,
        category: "Guide",
        blurb: g.post.answer,
        draft: !g.post.isReady,
      }));
    return (
      <MarkdownPost
        post={guide}
        locale={locale}
        section="guides"
        offer={GUIDE_OFFERS[guide.slug]}
        related={siblings}
      />
    );
  }

  const live = await publishedSpokes();
  // A spoke with its own href is a service or tool page, which always exists.
  const isLive = (s: Spoke) => Boolean(s.href) || live.has(s.slug);
  const allSpokes = pillar.sections.flatMap((s) => s.spokes);
  const liveSpokes = allSpokes.filter(isLive);
  // Unpublished spokes are left off the page entirely, so a reader never meets
  // a "Soon" card, and a section with nothing live is not shown.
  const sections = pillar.sections
    .map((s) => ({ ...s, spokes: s.spokes.filter(isLive) }))
    .filter((s) => s.spokes.length > 0);

  const trail: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: pillar.title, path: `/guides/${pillar.slug}` },
  ];

  return (
    <article>
      <JsonLd
        data={graph(
          breadcrumbNode(locale, trail),
          // Only the spokes that actually resolve. Structured data pointing at
          // unpublished URLs is a self inflicted crawl error.
          liveSpokes.length > 0
            ? itemListNode(
                locale,
                liveSpokes.map((s) => ({
                  name: s.title,
                  path: s.href ?? `/blog/${s.slug}`,
                })),
              )
            : null,
          // Marked up because these questions are rendered further down.
          faqNode(pillar.faqs.map((f) => ({ question: f.q, answer: f.a }))),
          // The hub itself, with the date shown under its title, so a search
          // or AI result can see how fresh the reading path is.
          {
            "@type": "CollectionPage",
            name: pillar.title,
            description: pillar.metaDescription,
            url: absoluteUrl(locale, `/guides/${pillar.slug}`),
            dateModified: pillar.updatedOn,
            inLanguage: locale,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
        )}
      />

      <header className="relative overflow-hidden bg-brand-indigo-deep text-paper">
        <Image
          src={pillar.image}
          alt={pillar.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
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
            Guide
          </div>
          <h1 className="mt-3 max-w-[20ch] text-3xl text-white md:text-5xl">
            {pillar.title}
          </h1>
          <p className="mt-5 max-w-[58ch] text-paper/80">
            {pillar.metaDescription}
          </p>
          <p className="mt-4 text-sm text-paper/70">
            Updated {formatDate(pillar.updatedOn, locale)}
          </p>
        </div>
      </header>

      <div className="wrap py-12">
        {/* ANSWER BLOCK. First on the page and complete on its own, because it
            is the element most likely to be lifted whole by a search or AI
            result. Same treatment as the blog template. */}
        <div className="mb-10 max-w-[68ch] rounded-r-xl border-l-[3px] border-bronze bg-paper-alt px-6 py-5">
          <div className="text-[0.56rem] font-bold uppercase tracking-[0.18em] text-bronze-deep">
            The short answer
          </div>
          <p className="mt-2.5 text-lg text-ink">{pillar.answer}</p>
        </div>

        <div className="max-w-[68ch] space-y-4 text-ink/90">
          {pillar.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-8">
          <PostOffer offer={GUIDE_OFFER} compact />
        </div>

        <div className="mt-14 space-y-14">
          {sections.map((section, i) => (
            <section key={section.heading}>
              <div className="flex items-baseline gap-4">
                <span className="text-[0.7rem] font-bold tabular-nums text-bronze-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="text-2xl text-ink md:text-3xl">
                  {section.heading}
                </h2>
              </div>
              <p className="mt-3 max-w-[62ch] text-ink/75">{section.intro}</p>

              <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
                {section.spokes.map((spoke) => (
                  <SpokeCard key={spoke.slug} spoke={spoke} />
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-16 max-w-[68ch]">
          <h2 className="text-2xl text-ink md:text-3xl">Common questions</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {pillar.faqs.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-semibold text-ink">{f.q}</dt>
                <dd className="mt-2 text-ink/75">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-12 max-w-[68ch] rounded-xl border border-line p-5">
          <div className="text-[0.56rem] font-bold uppercase tracking-[0.18em] text-muted">
            Sources, last checked{" "}
            {formatDate(pillar.sourcesCheckedOn, locale)}
          </div>
          <ul className="mt-3 space-y-1.5 text-sm">
            {pillar.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-brand-indigo underline underline-offset-4"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ConsultCTA locale={locale} formLocation={`guide-${pillar.slug}`} />
      <ContactCTA locale={locale} formLocation={`guide-${pillar.slug}-footer`} />
    </article>
  );
}

/** Every spoke rendered here is live, so every card is a link. */
function SpokeCard({ spoke }: { spoke: Spoke }) {
  return (
    <li className="bg-paper">
      <Link prefetch={false}
        href={spoke.href ?? `/blog/${spoke.slug}`}
        className="group block h-full p-5 transition-colors hover:bg-paper-alt"
      >
        <span className="font-semibold text-ink group-hover:text-brand-indigo">
          {spoke.title}
        </span>
        <p className="mt-2 text-sm text-ink/70">{spoke.blurb}</p>
      </Link>
    </li>
  );
}
