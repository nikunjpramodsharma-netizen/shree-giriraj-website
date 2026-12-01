import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { projectBySlugQuery, projectLocaleIndexQuery } from "@/sanity/queries";
import { repairProjectLocales } from "@/lib/project-locale-fixes";
import { PortableTextBody } from "@/components/PortableTextBody";
import { waLink } from "@/lib/config";
import {
  getLocalizedField,
  getLocalizedBody,
  availableLocales,
  type Locale,
  type LocalizedValue,
} from "@/lib/i18n-content";
import { pageUrls } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { graph, residenceNode, breadcrumbNode, faqNode } from "@/lib/schema";
import { projectFallback } from "@/lib/project-images";
import { JaswantiJewelPage } from "@/components/project/JaswantiJewelPage";
import { JJ } from "@/lib/projects/jaswanti-jewel";
import { RelatedLinks } from "@/components/RelatedLinks";
import { interlinksForProject } from "@/lib/interlinks";
import { getProjectLink } from "@/lib/project-links";
import { publicPrice } from "@/lib/project-helpers";
import { tr } from "@/lib/copy-i18n";
import { getProjectFacts, registrationAwaited, INTEREST_NOTE, INTEREST_WA } from "@/lib/project-facts";

/** The button on a project that is waiting for its MahaRERA number. */
const INTEREST_LABEL: Record<Locale, string> = {
  en: "Register your interest",
  hi: "अपनी रुचि दर्ज करें",
  mr: "तुमची आवड नोंदवा",
  gu: "તમારો રસ નોંધાવો",
};

/**
 * Projects rebuilt on the new template (plan/10-project-page-plan.md) are
 * served from code, not Sanity. English only for now: a translated route
 * renders the English page with a canonical to English and stays out of the
 * index, so it is never offered as a translation it is not.
 */
const TEMPLATE_PROJECTS = new Set([JJ.slug]);

export const revalidate = 86400;
// Only the pages listed by generateStaticParams exist. Anything else is an
// instant 404 instead of a server render, so bots probing made up URLs cost
// no compute (Vercel paused the site for CPU on 1 Dec 2026).
export const dynamicParams = false;

type LocaleIndexRow = { slug: string; locales: Locale[] };


type Config = { type?: string; displayPrice?: string; note?: LocalizedValue<string> };
type Project = {
  name: string;
  developer?: string;
  status?: string;
  location?: string;
  rera?: string;
  coverImage?: any;
  gallery?: any[];
  summary?: LocalizedValue<string>;
  configurations?: Config[];
  amenities?: string[];
  body?: LocalizedValue<any>;
};

/** Only emit a locale route where the project has a summary in that locale. */
export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  try {
    const rows = await client.fetch<LocaleIndexRow[]>(projectLocaleIndexQuery);
    return (rows || [])
      .filter((r) => (r.locales ?? []).includes(params.locale as Locale))
      .map((r) => ({ slug: r.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  if (TEMPLATE_PROJECTS.has(params.slug)) {
    const urls = pageUrls("en", `/projects/${params.slug}`, ["en"]);
    return {
      ...urls,
      title: "Jaswanti Jewel Kandivali: possession, price",
      description:
        "2, 3, 4 and 5 BHK off M. G. Road, Kandivali West, from ₹2.92 Cr all inclusive. Possession from March 2027 with every amenity ready.",
      ...(params.locale === "en" ? {} : { robots: { index: false, follow: true } }),
      openGraph: { ...urls.openGraph, images: [{ url: JJ.story[0].img.src, alt: "Jaswanti Jewel at dusk, artist's impression" }] },
    };
  }
  const project = repairProjectLocales(
    params.slug,
    await client.fetch<Project>(projectBySlugQuery, { slug: params.slug }),
  );
  if (!project) return {};
  const locales = availableLocales(project.summary);
  if (!locales.includes(params.locale as Locale)) return { robots: { index: false } };
  const urls = pageUrls(params.locale, `/projects/${params.slug}`, locales);
  return {
    ...urls,
    // English gets a title and description that name the suburb and what the
    // project is; the CMS only holds the bare name. Other locales keep the CMS.
    title: (params.locale === "en" && getProjectLink(params.slug)?.metaTitle) || project.name,
    description:
      (params.locale === "en" && getProjectLink(params.slug)?.metaDescription) ||
      (params.locale !== "en" &&
        getProjectLink(params.slug)?.localeMetaDescription?.[params.locale as "hi" | "mr" | "gu"]) ||
      getLocalizedField(project.summary, params.locale as Locale),
    // Falling back to `undefined` here used to wipe og:url as well as the
    // image. Spreading urls.openGraph keeps the URL and lets the layout's
    // default card fill in when a project has no cover of its own.
    openGraph: {
      ...urls.openGraph,
      ...(project.coverImage
        ? { images: [urlFor(project.coverImage).width(1200).height(630).url()] }
        : {}),
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const locale = params.locale as Locale;
  if (TEMPLATE_PROJECTS.has(params.slug)) {
    const trail: Crumb[] = [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: JJ.name, path: `/projects/${JJ.slug}` },
    ];
    return (
      <>
        <JsonLd
          data={graph(
            residenceNode({
              locale: "en",
              name: JJ.name,
              slug: JJ.slug,
              description: JJ.heroLine,
              image: `https://www.shreegiriraj.com${JJ.story[0].img.src}`,
              location: "Kandivali West, Mumbai",
              rera: JJ.rera,
            }),
            breadcrumbNode("en", trail),
            faqNode(JJ.faqs.map((f) => ({ question: f.q, answer: f.a }))),
          )}
        />
        <JaswantiJewelPage locale={locale} />
        <RelatedLinks
          links={interlinksForProject(JJ.slug, locale)}
          locale={locale}
          tone="alt"
          heading="More about Kandivali West and buying here"
        />
      </>
    );
  }
  const [fetched, t] = await Promise.all([
    client.fetch<Project>(projectBySlugQuery, { slug: params.slug }),
    getTranslations({ locale, namespace: "projectDetail" }),
  ]);
  const project = repairProjectLocales(params.slug, fetched);
  if (!project) notFound();

  // No summary in this locale means no genuinely localized page. 404 rather
  // than serve the English text under a Marathi URL.
  if (!getLocalizedBody(project.summary, locale)) notFound();

  const trail: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.name, path: `/projects/${params.slug}` },
  ];

  // Plain facts, an answer first block and FAQs, all restating what this
  // page already says. English only, like the rest of the 2026 content.
  const facts = locale === "en" ? getProjectFacts(params.slug) : undefined;
  const awaited = registrationAwaited(params.slug);

  return (
    <>
      <JsonLd
        data={graph(
          residenceNode({
            locale,
            name: project.name,
            slug: params.slug,
            description: getLocalizedField(project.summary, locale),
            image: project.coverImage
              ? urlFor(project.coverImage).width(1200).height(630).url()
              : undefined,
            location: project.location,
            // Only emitted when the project's own MahaRERA number exists. The
            // agent registration is not a substitute for it.
            rera: project.rera,
          }),
          breadcrumbNode(locale, trail),
          ...(facts && facts.faqs.length > 0
            ? [faqNode(facts.faqs.map((f) => ({ question: f.q, answer: f.a })))]
            : []),
        )}
      />
      {/*
        Full bleed hero using the project's own cover image, matching the
        homepage and the service pages.

        The cover was already in Sanity and was only being shown as a card
        beside the text. A project is the most visual page on the site and it
        had the least visual opening.
      */}
      <section className="relative overflow-hidden bg-brand-indigo-deep text-paper">
        {/*
          No project in the CMS carries a cover image yet, so without a
          fallback every project hero rendered as a flat dark band. The real
          cover wins the moment one is uploaded, and nothing here needs
          changing when that happens.
        */}
        {true && (
          <>
            <Image
              src={
                project.coverImage
                  ? urlFor(project.coverImage).width(2000).height(1200).url()
                  : projectFallback(params.slug)
              }
              alt={
                project.coverImage?.alt ||
                `${project.name}${project.location ? `, ${project.location}` : ""}`
              }
              fill
              priority
              sizes="100vw"
              className="hero-kenburns object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: "linear-gradient(100deg, rgba(21,27,61,.92) 0%, rgba(21,27,61,.74) 45%, rgba(21,27,61,.34) 78%, rgba(21,27,61,.55) 100%), linear-gradient(180deg, rgba(21,27,61,.5) 0%, rgba(21,27,61,0) 32%, rgba(21,27,61,.85) 100%)" }}
            />
          </>
        )}
        <div className="wrap relative z-10 py-20 md:py-28">
          <div className="max-w-3xl">
            <Link prefetch={false} href="/projects" className="text-sm text-paper/60 hover:text-white">
              {t("backLink")}
            </Link>
            <h1 className="mt-5 max-w-[20ch] text-4xl text-white md:text-6xl">{project.name}</h1>
            {project.location && (
              <p className="mt-2 text-paper/70">{project.location}</p>
            )}
            {/* No developer name anywhere on a project page (owner rule). */}
            {project.summary && (
              <p className="mt-5 max-w-[40em] text-paper/80">
                {getLocalizedField(project.summary, locale)}
              </p>
            )}
            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href={waLink(
                  awaited ? INTEREST_WA(project.name) : t("whatsappSiteVisit", { name: project.name }),
                )}
                target="_blank"
                rel="noopener"
                className="btn btn-bronze"
              >
                {awaited ? INTEREST_LABEL[locale] : t("ctaPrice")}
              </a>
            </div>
            {project.rera && (
              <p className="mt-6 text-xs text-paper/50">
                {t("reraLabel")}{project.rera}
              </p>
            )}
            {awaited && locale === "en" && <p className="mt-6 text-sm text-paper/70">{INTEREST_NOTE}</p>}
          </div>

        </div>
      </section>

      {/* Answer first, then the facts at a glance. */}
      {facts && (
        <section className="py-12">
          <div className="wrap">
            <div className="max-w-[68ch] rounded-r-xl border-l-[3px] border-bronze bg-paper-alt px-6 py-5">
              <div className="text-[0.56rem] font-bold uppercase tracking-[0.18em] text-bronze-deep">The short answer</div>
              <p className="mt-2.5 text-lg text-ink">{facts.answer}</p>
            </div>
            <h2 className="mt-10 text-2xl text-brand-indigo md:text-3xl">{project.name} at a glance</h2>
            <dl className="mt-5 grid max-w-[68ch] gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {facts.glance.map((g) => (
                <div key={g.label} className="bg-paper p-4">
                  <dt className="text-xs uppercase tracking-wider text-muted">{g.label}</dt>
                  <dd className="mt-1 text-ink">{g.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Configurations */}
      {!awaited && project.configurations && project.configurations.length > 0 && (
        <section className="py-16">
          <div className="wrap">
            <div className="eyebrow">{t("configEyebrow")}</div>
            <h2 className="mt-3 text-3xl text-brand-indigo">
              {t("configHeading", { name: project.name })}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.configurations.map((c, i) => (
                <div key={i} className="rounded-2xl border border-brand-indigo/10 bg-white p-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-bronze-deep">
                    {c.type?.replace(/\s*[–—]\s*/g, " to ")}
                  </div>
                  <div className="my-2 font-display text-2xl text-brand-indigo">
                    {tr(locale, publicPrice(c.displayPrice) ?? "")}
                  </div>
                  <div className="text-sm text-muted">{getLocalizedField(c.note, locale)}</div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-muted">
              {t("priceSheetNote")}
              <a
                href={waLink(t("whatsappPriceSheet", { name: project.name }))}
                target="_blank"
                rel="noopener"
                className="font-medium text-brand-blue underline"
              >
                {t("priceSheetLink")}
              </a>
              .
            </p>
          </div>
        </section>
      )}

      {/* Amenities */}
      {project.amenities && project.amenities.length > 0 && (
        <section className="bg-paper-alt py-16">
          <div className="wrap">
            <div className="eyebrow">{t("amenitiesEyebrow")}</div>
            <h2 className="mt-3 text-3xl text-brand-indigo">
              {t("amenitiesHeading", { name: project.name })}
            </h2>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {project.amenities.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-brand-indigo/15 bg-white px-4 py-2 text-sm text-brand-indigo"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Body */}
      {project.body && (
        <section className="py-16">
          <div className="mx-auto max-w-3xl px-6">
            {(() => {
              // The CMS holds some project bodies as plain text and others as
              // rich text. Plain text handed to the rich text renderer shows
              // nothing at all, so each shape gets its own path.
              const bodyValue = getLocalizedField(project.body, locale) as unknown;
              if (typeof bodyValue === "string") {
                return bodyValue
                  .split(/\n{2,}/)
                  .map((para) => para.replace(/\s*[–—]\s*/g, ", ").trim())
                  .filter(Boolean)
                  .map((para, i) => (
                    <p key={i} className={`text-[1.05rem] leading-relaxed text-ink/85 ${i > 0 ? "mt-5" : ""}`}>
                      {para}
                    </p>
                  ));
              }
              return <PortableTextBody value={bodyValue as never} />;
            })()}
          </div>
        </section>
      )}

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="pb-20">
          <div className="wrap">
            <div className="eyebrow">{t("galleryEyebrow")}</div>
            <h2 className="mt-3 mb-8 text-3xl text-brand-indigo">{t("galleryHeading")}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((img, i) => (
                <Image
                  key={i}
                  src={urlFor(img).width(600).height(450).url()}
                  alt={img?.alt || `${project.name} photo ${i + 1}`}
                  width={600}
                  height={450}
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {facts && facts.faqs.length > 0 && (
        <section className="py-16">
          <div className="wrap">
            <h2 className="text-2xl text-brand-indigo md:text-3xl">Questions about {project.name}</h2>
            <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
              {facts.faqs.map((f) => (
                <details key={f.q} className="group rounded-xl border border-line bg-white px-5 py-3.5 open:shadow-sm">
                  <summary className="cursor-pointer list-none font-medium text-brand-indigo marker:content-none">
                    <span className="flex items-center justify-between gap-4">
                      {f.q}
                      <span className="shrink-0 text-bronze-deep transition group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-[0.97rem] text-ink/75">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <RelatedLinks
        links={interlinksForProject(params.slug, locale)}
        locale={locale}
        tone="alt"
        heading={`More about ${project.name} and buying here`}
      />
    </>
  );
}
