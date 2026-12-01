import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { ContactCTA } from "@/components/ContactCTA";
import { graph, breadcrumbNode, itemListNode, faqNode } from "@/lib/schema";
import { pageUrls } from "@/lib/seo";
import { TOOLS } from "@/lib/tools";
import { TOOL_AUDIENCE, TOOLS_HUB_FAQS } from "@/lib/tool-audience";

export const revalidate = 86400;

const TOOL_LOCALE = "en";

/**
 * The planned tools, from plan/14-free-tools.md. Listed here so the page shows
 * the shape of what is coming, but only built tools are linked. Same readiness
 * rule as the guides hub: never link into a hole.
 */
/**
 * All seven planned tools are built, so there is nothing left to preview
 * here. Kept as an empty list rather than deleted, because the next tool to
 * be planned goes straight back in.
 */
const PLANNED: string[] = [];

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  if (params.locale !== TOOL_LOCALE) return {};
  return {
    title: "Free property calculators for Mumbai",
    description:
      "Free Mumbai property calculators: stamp duty, rent agreement duty, carpet area, BMC property tax, EMI and rental yield. No signup, no email.",
    ...pageUrls(params.locale, "/tools", [TOOL_LOCALE]),
  };
}

export default function ToolsIndex({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  if (locale !== TOOL_LOCALE) notFound();

  const trail: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Tools", path: "/tools" },
  ];

  return (
    <article>
      <JsonLd
        data={graph(
          breadcrumbNode(locale, trail),
          itemListNode(
            locale,
            TOOLS.map((t) => ({ name: t.title, path: `/tools/${t.slug}` })),
          ),
          faqNode(TOOLS_HUB_FAQS.map((f) => ({ question: f.q, answer: f.a }))),
        )}
      />

      <header className="relative overflow-hidden bg-brand-indigo-deep text-paper">
        <Image
          src="/moment-keys-2.jpg"
          alt="Paperwork and keys on a desk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(100deg, rgba(21,27,61,.92) 0%, rgba(21,27,61,.74) 45%, rgba(21,27,61,.34) 78%, rgba(21,27,61,.55) 100%), linear-gradient(180deg, rgba(21,27,61,.5) 0%, rgba(21,27,61,0) 32%, rgba(21,27,61,.85) 100%)" }}
        />
        <div className="wrap relative z-10 py-20 md:py-28">
          <Breadcrumbs trail={trail} tone="dark" />
          <div className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
            Tools
          </div>
          <h1 className="mt-3 max-w-[18ch] text-3xl text-white md:text-5xl">
            Free property calculators for Mumbai
          </h1>
          <p className="mt-5 max-w-[58ch] text-paper/80">
            No signup, no email, nothing behind a form. The numbers are yours. If one of them raises a
              question, we are a message away.
          </p>
        </div>
      </header>

      <div className="wrap py-12">
        <div className="mb-10 max-w-[68ch] text-ink/85">
          <p>
            These free calculators cover the numbers around buying, selling and renting a flat in Mumbai. Buying? Start
            with the <Link prefetch={false} href="/tools/stamp-duty-calculator-mumbai" className="text-brand-indigo underline underline-offset-4">stamp duty calculator</Link> and
            the <Link prefetch={false} href="/tools/home-loan-emi-calculator" className="text-brand-indigo underline underline-offset-4">home loan EMI calculator</Link>.
            Selling? Try the <Link prefetch={false} href="/tools/capital-gains-calculator-property" className="text-brand-indigo underline underline-offset-4">capital gains calculator</Link>.
            Renting? Use the <Link prefetch={false} href="/tools/rent-agreement-stamp-duty-calculator-mumbai" className="text-brand-indigo underline underline-offset-4">rent agreement stamp duty calculator</Link>.
          </p>
          <p className="mt-3">
            Tell us your size, budget and pocket on WhatsApp and we send the flats in Borivali, Kandivali and Malad that
            fit, usually the same day.
          </p>
        </div>
        <ul className="grid gap-6 md:grid-cols-2">
          {TOOLS.map((t) => (
            <li key={t.slug}>
              <Link prefetch={false}
                href={`/tools/${t.slug}`}
                className="group block h-full rounded-xl border border-line bg-paper p-6 transition-colors hover:bg-paper-alt"
              >
                <h2 className="text-xl text-ink group-hover:text-brand-indigo md:text-2xl">
                  {t.title}
                </h2>
                {TOOL_AUDIENCE[t.slug] && (
                  <p className="mt-2 text-sm font-semibold text-ink">{TOOL_AUDIENCE[t.slug]}</p>
                )}
                <p className="mt-2 text-sm text-ink/70">{t.answer}</p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 max-w-[68ch]">
          <h2 className="text-2xl text-ink md:text-3xl">Common questions</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {TOOLS_HUB_FAQS.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-semibold text-ink">{f.q}</dt>
                <dd className="mt-2 text-ink/75">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>

        {PLANNED.length > 0 && (
        <div className="mt-12 max-w-[68ch]">
          <h2 className="text-lg text-ink">Being built next</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {PLANNED.map((p) => (
              <li
                key={p}
                className="rounded-full border border-line px-3 py-1.5 text-sm text-muted"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
        )}
      </div>

      <ContactCTA locale={locale} formLocation="tools-index" />
    </article>
  );
}
