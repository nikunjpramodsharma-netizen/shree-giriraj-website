import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { pageBySlugQuery, featuredProjectsGridQuery } from "@/sanity/queries";
import { PortableTextBody } from "@/components/PortableTextBody";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/Reveal";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { site, waLink } from "@/lib/config";
import { getLocalizedField, type Locale, type LocalizedValue } from "@/lib/i18n-content";
import { getLowestPriceConfig, publicPrice } from "@/lib/project-helpers";
import { pageUrls } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ContactCTA } from "@/components/ContactCTA";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { graph, serviceNode, breadcrumbNode, faqNode, organizationNode } from "@/lib/schema";
import { getServiceFaqs } from "@/lib/service-faqs";
import { getRepoService, repoServiceBlocks, repoServiceLocales } from "@/lib/service-content";
import { tr, localizeDeep } from "@/lib/copy-i18n";
import { MarkdownBody } from "@/components/MarkdownBody";
import { HeroVideo } from "@/components/HeroVideo";
import { ServiceScenes } from "@/components/ServiceScenes";
import { FactChips } from "@/components/motion/FactChips";
import { StickyBar } from "@/components/motion/StickyBar";
import { RelatedLinks } from "@/components/RelatedLinks";
import { interlinksForService, mhadaGuideCards } from "@/lib/interlinks";
import EnglishLink from "next/link";
import { InView } from "@/components/motion/InView";
import { SERVICE_SCENES } from "@/lib/service-scenes";
import { SERVICE_OTHER_SIDE } from "@/lib/post-offers";
import { PostOffer } from "@/components/PostOffer";
import { PageWhatsApp } from "@/components/PageWhatsApp";

export const revalidate = 86400;
// Only the pages listed by generateStaticParams exist. Anything else is an
// instant 404 instead of a server render, so bots probing made up URLs cost
// no compute (Vercel paused the site for CPU on 1 Dec 2026).
export const dynamicParams = false;

const SERVICE_SLUGS = [
  "resale-flats",
  "rentals",
  "new-project-bookings",
  "investment-advisory",
  "commercial-plots",
  "interiors",
  "mhada-paperwork",
] as const;

// Maps each service slug to its messages key (services.json uses camelCase, slugs use kebab-case).
const STEPS_KEY: Record<(typeof SERVICE_SLUGS)[number], string> = {
  "resale-flats": "resaleFlats",
  rentals: "rentals",
  "new-project-bookings": "newProjectBookings",
  "investment-advisory": "investmentAdvisory",
  "commercial-plots": "commercialPlots",
  interiors: "interiors",
  "mhada-paperwork": "mhadaPaperwork",
};

/**
 * One image per service, and no image used twice.
 *
 * Each service now has a pair: one photograph on the homepage panel and a
 * different one on the page it opens. Four services were showing the same
 * picture in both places, which made the click feel like it went nowhere.
 *
 * The pairs are chosen so the two halves say different things about the same
 * service. Resale: a tall tower at golden hour on the panel, then Hiranandani
 * above its tree line and the lake on the page, because a buyer is buying the
 * society and its address as much as the flat. Rentals: the
 * keys, then the empty flat those keys open. New launches: towers on the
 * panel, one building close up on the page. Interiors: a fitted kitchen, then
 * a finished living room. Investment advisory: one tall tower by day on the
 * panel, then the lit skyline from above on the page, because the panel has
 * to survive a narrow strip and a dense night aerial does not. Shops: retail units on a plaza, then shoppers walking a covered
 * arcade of glass shopfronts.
 *
 * TWO RULES LEARNED THE HARD WAY.
 *
 * Authenticity is not a licence to show something unappealing. An earlier
 * resale hero was society blocks at dusk: real, and it made the flats look
 * like somewhere nobody would choose. This page is selling homes, so the
 * building has to look worth living in.
 *
 * And no identifiable foreign faces or foreign signage. A building from
 * anywhere reads as a building; a face or a shopfront in another script reads
 * as a stock photo. Children on a playground, a family unpacking, and a
 * shopping plaza with Chinese signage were all dropped for exactly this.
 * Where people appear, they are at a distance or seen from behind.
 *
 * The shops pair was the third rule. Both halves were a real Indian high
 * street and a real Indian shop counter, and both read as somewhere cheap.
 * This page asks an investor to buy a commercial unit, so it has to show the
 * kind of address they would want to own, not the kind they would walk past.
 * The page then gained people, because an empty parade of units says nothing
 * about footfall, and footfall is what a shop buyer is actually buying.
 *
 * THE RESALE HERO took one more pass. The frame that met the brief for height
 * and garden was not Mumbai and its statues said so, which is a poor thing to
 * put at the top of a page about buying in Borivali. It is now Hiranandani,
 * twenty odd floors of it, above a belt of mature trees with Powai lake along
 * the bottom. Local, tall, green, and a place a buyer in this belt recognises.
 * The frame is anchored to the bottom of the original so the trees and the
 * water survive the crop; centring it loses both to sky.
 *
 * Pexels, 8 September 2026. Heroes 1920 wide, panels 1100 by 1375.
 */const HERO_IMAGE: Record<(typeof SERVICE_SLUGS)[number], string> = {
  "resale-flats": "/services/hero-resale.jpg",
  rentals: "/services/hero-rentals.jpg",
  "new-project-bookings": "/services/hero-new-projects.jpg",
  "investment-advisory": "/services/hero-investment.jpg",
  "commercial-plots": "/services/hero-commercial.jpg",
  interiors: "/services/hero-interiors.jpg",
  "mhada-paperwork": "/services/hero-mhada.jpg",
};

/**
 * A short silent clip behind the hero of each service, at the owner's request
 * on 16 September 2026 ("video gives a premium touch that images don't").
 * Pexels footage, ten to twelve seconds, 720p, no audio, one to three
 * megabytes each; the poster is the clip's own first frame. MHADA paperwork
 * keeps its photograph: no clip of an application form read as anything but
 * stock, and the stamp on paper says more.
 *
 * Clips, all Pexels, downloaded and transcoded 16 September 2026:
 *   resale       30988855  glass residential towers against a blue sky, Logan Voss
 *   rentals       8293504  a couple holding the keys to a flat, RDNE
 *   new projects 15985460  towers under construction in Mumbai, Manav
 *   investment   36718867  drone over Mumbai's towers with the hills behind, Rajkumarrr
 *   commercial   5762612   a shopping mall interior with glass shopfronts, Salman Ahmad
 *   interiors     7314522  a kitchen and living room, Yan Krukau
 */
const HERO_VIDEO: Partial<Record<(typeof SERVICE_SLUGS)[number], { src: string; poster: string }>> = {
  "resale-flats": { src: "/services/video/resale.mp4", poster: "/services/video/resale-poster.jpg" },
  rentals: { src: "/services/video/rentals.mp4", poster: "/services/video/rentals-poster.jpg" },
  "new-project-bookings": { src: "/services/video/new-projects.mp4", poster: "/services/video/new-projects-poster.jpg" },
  "investment-advisory": { src: "/services/video/investment.mp4", poster: "/services/video/investment-poster.jpg" },
  "commercial-plots": { src: "/services/video/commercial.mp4", poster: "/services/video/commercial-poster.jpg" },
  interiors: { src: "/services/video/interiors.mp4", poster: "/services/video/interiors-poster.jpg" },
  "mhada-paperwork": { src: "/services/video/mhada.mp4", poster: "/services/video/mhada-poster.jpg" },
};

/** Alt text per service. A hero image is content, not decoration. */
const HERO_ALT: Record<(typeof SERVICE_SLUGS)[number], string> = {
  "resale-flats": "The Hiranandani towers in Mumbai above a belt of mature trees and Powai lake",
  rentals: "An empty flat with the balcony door open to the light",
  "new-project-bookings": "A tall residential building in Mumbai against a clear sky",
  "investment-advisory": "Mumbai residential towers lit up at dusk, seen from above",
  "commercial-plots": "Shoppers walking a covered shopping arcade lined with glass shopfronts",
  interiors: "A furnished living room in a Mumbai flat",
  "mhada-paperwork": "A hand pressing a rubber stamp onto an application form on a desk",
};

type Config = { type?: string; displayPrice?: string; note?: LocalizedValue<string> };
type GridProject = {
  _id: string;
  name: string;
  slug: { current: string };
  location?: string;
  coverImage?: any;
  configurations?: Config[];
};

type ServicePage = {
  title: string;
  heroHeading?: LocalizedValue<string>;
  heroSubheading?: LocalizedValue<string>;
  body?: LocalizedValue<any>;
  seoDescription?: string;
};

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  // A repo backed service never touches Sanity. See service-content.ts for
  // why three of the seven live in code.
  const repo = getRepoService(params.slug, params.locale);
  const page = repo
    ? { title: repo.title, seoDescription: repo.seoDescription }
    : await client.fetch<ServicePage>(pageBySlugQuery, { slug: params.slug });
  if (!page) return {};
  // A repo backed service carries exactly the locales it is translated into
  // (repoServiceLocales, the list the sitemap also reads). A locale with a
  // real body gets a self canonical and the cluster of real translations. A
  // locale without one would render English, so it canonicals to English
  // and is noindexed rather than declared as a translation it is not.
  const available = repo ? repoServiceLocales(params.slug) : null;
  const translated = !available || available.includes(params.locale as "en");
  const urls = repo
    ? translated
      ? pageUrls(params.locale, `/services/${params.slug}`, available!)
      : pageUrls("en", `/services/${params.slug}`, available!)
    : pageUrls(params.locale, `/services/${params.slug}`);
  const slug = params.slug as (typeof SERVICE_SLUGS)[number];
  const hero = HERO_IMAGE[slug];
  return {
    ...urls,
    ...(repo && !translated ? { robots: { index: false, follow: true } } : {}),
    title: page.title,
    description: page.seoDescription,
    // The page's own hero, not the site card. Somebody pasting a link to the
    // shops page into a WhatsApp group should see shops.
    openGraph: {
      ...urls.openGraph,
      ...(hero ? { images: [{ url: hero, alt: HERO_ALT[slug] }] } : {}),
    },
  };
}

/**
 * Service pages whose hero WhatsApp button must not carry the generic buyer
 * message ("I am looking for ___ in ___. My budget is about ___"). A person
 * with a MHADA transfer, a tenant, someone wanting interiors or a shop buyer
 * is handed the message written for them in service-scenes.ts instead.
 */
const OWN_HERO_MESSAGE = new Set<string>([
  "mhada-paperwork",
  "rentals",
  "interiors",
  "commercial-plots",
  "investment-advisory",
]);

/**
 * Prefill for the enquiry form, as translation keys so it works in every
 * locale. Interiors and shops have no matching option in the existing intent
 * list, so they are left at the default rather than prefilled with something
 * close but wrong.
 */
const SERVICE_INTENT: Record<
  string,
  "intentBuy" | "intentSell" | "intentRent" | "intentNewProject" | "intentInvest" | "intentMhada" | undefined
> = {
  "resale-flats": "intentBuy",
  rentals: "intentRent",
  "new-project-bookings": "intentNewProject",
  "investment-advisory": "intentInvest",
  "commercial-plots": undefined,
  "mhada-paperwork": "intentMhada",
  interiors: undefined,
};

export default async function ServicePage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  if (!SERVICE_SLUGS.includes(params.slug as (typeof SERVICE_SLUGS)[number])) notFound();

  const locale = params.locale as Locale;
  const slug = params.slug as (typeof SERVICE_SLUGS)[number];

  const repo = getRepoService(slug, locale);
  const sceneData = SERVICE_SCENES[slug];
  // English only: the scene messages are English, like the rest of that data.
  const heroMessage =
    locale === "en" && sceneData && OWN_HERO_MESSAGE.has(slug) ? sceneData.message : null;
  // English only: these messages and boxes are not translated yet, and an
  // English message on a Hindi page reads as a mistake.
  const otherSide = locale === "en" ? SERVICE_OTHER_SIDE[slug] : undefined;

  const [page, projects, tHero, tServiceCta, tServiceSteps, tProjectsGrid] = await Promise.all([
    repo
      ? Promise.resolve(null)
      : client.fetch<ServicePage>(pageBySlugQuery, { slug: params.slug }),
    client.fetch<GridProject[]>(featuredProjectsGridQuery),
    getTranslations({ locale, namespace: "hero" }),
    getTranslations({ locale, namespace: "serviceCta" }),
    getTranslations({ locale, namespace: "serviceSteps" }),
    getTranslations({ locale, namespace: "projectsGrid" }),
  ]);
  if (!repo && !page) notFound();

  const heroHeading = repo
    ? repo.heroHeading
    : getLocalizedField(page!.heroHeading, locale) || page!.title;
  const heroSubheading = repo
    ? repo.heroSubheading
    : getLocalizedField(page!.heroSubheading, locale);
  const body = repo ? null : getLocalizedField(page!.body, locale);
  const steps = tServiceSteps.raw(STEPS_KEY[slug]) as string[];
  // English only: the answers quote English sources and article titles.
  // Rendered and marked up together, or not at all.
  const faqs = locale === "en" ? getServiceFaqs(slug) : [];

  // Literal class names so Tailwind's build-time scanner can find them (dynamic template strings won't work).
  const revealDelays = ["delay-0", "delay-100", "delay-200"];

  const trail: Crumb[] = [
    { name: tr(locale, "Home"), path: "/" },
    { name: tr(locale, "Services"), path: "/services" },
    { name: heroHeading, path: `/services/${slug}` },
  ];

  return (
    <>
      {locale === "en" && sceneData && <PageWhatsApp message={sceneData.message} />}
      <JsonLd
        data={graph(
          // The business itself, on every service page. An answer engine
          // reading this page alone then has the name, the address, the
          // MahaRERA registration and the areas served without following a
          // link, which is the whole point of putting it here rather than
          // only on About.
          organizationNode(),
          serviceNode({
            locale,
            name: heroHeading,
            description: heroSubheading,
            slug,
          }),
          breadcrumbNode(locale, trail),
          faqs.length > 0 ? faqNode(faqs.map((f) => ({ question: f.q, answer: f.a }))) : null,
        )}
      />

      {/* HERO */}
      {/*
        Full bleed hero, built the same way as the homepage: photograph, a two
        stop gradient for legibility, then content on top.

        It replaces a split card layout where the image sat in a box beside the
        text. That read as a section rather than as an opening, and it gave a
        service page a much weaker entrance than the homepage.

        The outline button becomes a light variant here, because the original
        was indigo on indigo and would have been close to invisible.
      */}
      <section className="relative overflow-hidden bg-brand-indigo-deep text-paper">
        {HERO_VIDEO[slug] ? (
          <HeroVideo
            src={HERO_VIDEO[slug]!.src}
            poster={HERO_VIDEO[slug]!.poster}
            alt={HERO_ALT[slug]}
          />
        ) : (
          <Image
            src={HERO_IMAGE[slug]}
            alt={HERO_ALT[slug]}
            fill
            priority
            sizes="100vw"
            className="hero-kenburns object-cover"
          />
        )}
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(21,27,61,.92) 0%, rgba(21,27,61,.74) 45%, rgba(21,27,61,.34) 78%, rgba(21,27,61,.55) 100%), linear-gradient(180deg, rgba(21,27,61,.5) 0%, rgba(21,27,61,0) 32%, rgba(21,27,61,.85) 100%)",
          }}
        />
        <div className="wrap relative z-10 py-20 md:py-28">
          <Breadcrumbs trail={trail} tone="dark" />
          <Reveal>
            <div className="mt-6 max-w-3xl">
              <div className="eyebrow text-bronze">
                {site.areas.map((a) => tr(locale, a)).join(" \u00b7 ")}
              </div>
              <h1 className="rise mt-3.5 max-w-[20ch] text-4xl text-white md:text-6xl">
                {heroHeading}
              </h1>
              {heroSubheading && (
                <p className="rise-2 mt-5 max-w-[38em] text-lg text-paper/80">
                  {heroSubheading}
                </p>
              )}
              {sceneData && (
                <FactChips
                  facts={localizeDeep(locale, sceneData.facts)}
                />
              )}
              <div className="rise-3 mt-8 flex flex-wrap gap-3.5">
                <a href="#enquire" className="btn btn-bronze">
                  {tHero("ctaBook")}
                </a>
                <a
                  href={waLink(heroMessage ?? tHero("whatsappMessage"))}
                  target="_blank"
                  rel="noopener"
                  className="btn border-white/70 text-white hover:border-black hover:bg-white hover:text-black"
                >
                  {tHero("ctaWhatsapp")}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* THE SHORT ANSWER. Forty to sixty words straight under the hero, so
          a reader (and an answer engine) gets who, what and one hard figure
          before anything else. English only, like the questions below. */}
      {locale === "en" && repo?.answer && (
        <section className="border-b border-line bg-white py-8 md:py-10">
          <div className="wrap">
            <div className="max-w-3xl border-l-4 border-bronze pl-5">
              <div className="eyebrow">The short answer</div>
              <p className="mt-2 text-lg leading-relaxed text-ink md:text-xl">{repo.answer}</p>
            </div>
          </div>
        </section>
      )}

      {/* HOW IT WORKS */}
      <section className="bg-paper-alt py-16 md:py-20">
        <Reveal>
          <div className="wrap">
            <ProcessTimeline steps={steps} />
          </div>
        </Reveal>
      </section>

      {/* BODY. Staged as scenes: lead, cards, numbers, alternating
          photograph scenes, a worked example, the closing band. Every word
          of the markdown is still rendered; see ServiceScenes. The numbers
          strip and worked example are authored in English, and localizeDeep
          swaps in each string that has a translation. */}
      {repo && sceneData ? (
        <ServiceScenes blocks={repoServiceBlocks(repo)} scene={localizeDeep(locale, sceneData)} locale={locale} />
      ) : (
        <section className="pb-16">
          <Reveal>
            <div className="mx-auto max-w-3xl px-6">
              {repo ? <MarkdownBody blocks={repoServiceBlocks(repo)} /> : <PortableTextBody value={body} />}
            </div>
          </Reveal>
        </section>
      )}

      {/* THE OTHER SIDE. The seller on the resale page, the landlord on the
          rentals page: the people who bring the listings. */}
      {otherSide && (
        <div className="wrap pb-4">
          <PostOffer offer={otherSide} />
        </div>
      )}

      {/* KEEP GOING. The tools that do this service's arithmetic, the three
          suburbs, the sibling services and the long articles. */}
      <RelatedLinks links={interlinksForService(slug, locale)} locale={locale} tone="alt" />

      {/* THE FULL MHADA GUIDES. Every guide on the site, minus the ones the
          band above and the questions below already link. */}
      {slug === "mhada-paperwork" && (() => {
        const shown = [
          ...interlinksForService(slug, locale).articles.slice(0, 3).map((c) => c.href),
          ...getServiceFaqs(slug).map((f) => f.href ?? ""),
        ].map((h) => h.replace("/blog/", ""));
        const guides = mhadaGuideCards(shown);
        if (guides.length === 0) return null;
        return (
          <section className="py-10 md:py-12">
            <div className="wrap">
              <h2 className="text-lg font-semibold text-brand-indigo md:text-xl">
                {tr(locale, "Read the full guides")}
              </h2>
              <ul className="mt-4 grid gap-x-10 gap-y-2 md:grid-cols-2">
                {guides.map((g) => (
                  <li key={g.href}>
                    <EnglishLink
                      prefetch={false}
                      href={g.href}
                      className="font-medium text-brand-blue underline underline-offset-4"
                    >
                      {g.title}
                    </EnglishLink>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })()}

      {/* COMMON QUESTIONS. The questions people actually type for this
          service, answered from the same sourced figures the blog carries.
          See service-faqs.ts for where each answer comes from. */}
      {faqs.length > 0 && (
        <section className="py-12 md:py-14">
          <div className="wrap">
            <InView className="cascade">
              <div style={{ ["--i" as string]: 0 }} className="eyebrow">Common questions</div>
              <h2 style={{ ["--i" as string]: 1 }} className="mt-3 text-2xl text-brand-indigo md:text-3xl">
                The questions people ask before they call
              </h2>
            </InView>
            {/* Two columns, every answer closed: the questions read as a list
                and the block is a third of its old height. The answers stay in
                the page for search either way. */}
            <InView className="cascade mt-6 grid items-start gap-3 md:grid-cols-2" threshold={0.1}>
              {faqs.map((f, i) => (
                <details
                  key={f.q}
                  style={{ ["--i" as string]: i }}
                  className="group rounded-xl border border-line bg-white px-5 py-3.5 open:shadow-sm"
                >
                  <summary className="cursor-pointer list-none text-[0.98rem] font-medium text-brand-indigo marker:content-none">
                    <span className="flex items-center justify-between gap-4">
                      {f.q}
                      <span className="shrink-0 text-bronze-deep transition group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-[0.97rem] text-ink/75">
                    {f.a}
                    {f.href && f.hrefLabel && (
                      <>
                        {" "}
                        <Link prefetch={false} href={f.href} className="text-brand-indigo underline underline-offset-4">
                          {f.hrefLabel}
                        </Link>
                        .
                      </>
                    )}
                  </p>
                </details>
              ))}
            </InView>
          </div>
        </section>
      )}

      {/* PROJECTS CROSS-SELL */}
      {projects && projects.length > 0 && (
        <section className="bg-paper-alt py-20">
          <div className="wrap">
            <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="eyebrow">{tProjectsGrid("eyebrow")}</div>
                <h2 className="mt-3.5 text-3xl text-brand-indigo md:text-4xl">
                  {tProjectsGrid("heading")}
                </h2>
              </div>
              <Link prefetch={false} href="/projects" className="text-sm font-semibold text-brand-blue">
                {tProjectsGrid("viewAll")}
              </Link>
            </Reveal>
            <div className="grid gap-8 md:grid-cols-3">
              {projects.map((project, i) => {
                const lowest = getLowestPriceConfig(project.configurations);
                return (
                  <Reveal key={project._id} className={revealDelays[i % 3]}>
                    <Link prefetch={false}
                      href={`/projects/${project.slug.current}`}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-indigo/10 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                    >
                      {project.coverImage && (
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <Image
                            src={urlFor(project.coverImage).width(700).height(525).url()}
                            alt={project.coverImage?.alt || project.name}
                            width={700}
                            height={525}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="text-xl text-brand-indigo">{project.name}</h3>
                        {project.location && (
                          <p className="mt-1 text-sm text-muted">{project.location}</p>
                        )}
                        {lowest?.displayPrice && (
                          <p className="mt-3 font-display text-lg text-brand-indigo">
                            {tr(locale, publicPrice(lowest.displayPrice) ?? "")}
                          </p>
                        )}
                        <span className="mt-4 text-sm font-semibold text-brand-blue">
                          {tProjectsGrid("viewDetails")}
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA. Two routes, both explicit: WhatsApp for speed, a form for
          everyone who would rather not hand over a WhatsApp number. */}
      <section id="enquire" className="bg-brand-indigo-deep py-20 text-paper">
        <Reveal>
          <div className="wrap grid items-start gap-10 md:grid-cols-2 md:gap-14">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl">{tServiceCta("heading")}</h2>
              <p className="mt-3 text-paper/75">{tServiceCta("body")}</p>
              <p className="mt-6 text-sm text-paper/60">
                {tr(locale, "Or call")}{" "}
                <a href={`tel:${site.phonePrimary}`} className="font-medium text-white">
                  {site.phonePrimary}
                </a>{" "}
                {tr(locale, "during working hours.")}
              </p>
            </div>
            <ContactCTA
              formLocation={`service_${slug}`}
              locale={locale}
              tone="dark"
              presetIntentKey={SERVICE_INTENT[slug]}
            />
          </div>
        </Reveal>
      </section>
      {sceneData && (
        <StickyBar
          message={sceneData.message}
          waLabel={tHero("ctaWhatsapp")}
          callLabel={tr(locale, "Call")}
        />
      )}
    </>
  );
}
