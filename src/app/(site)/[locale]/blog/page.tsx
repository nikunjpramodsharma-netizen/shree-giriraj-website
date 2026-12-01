import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import EnglishLink from "next/link";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { postsQuery } from "@/sanity/queries";
import { getLocalizedField, type Locale, type LocalizedValue } from "@/lib/i18n-content";
import { pageUrls } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { type Crumb } from "@/components/Breadcrumbs";
import { graph, breadcrumbNode, itemListNode } from "@/lib/schema";
import { postVisual } from "@/lib/blog";
import { BlogFilter } from "@/components/BlogFilter";
import { getAllPosts, type Post as MdPost } from "@/lib/posts";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "blogPage" });
  return {
    ...pageUrls(params.locale, "/blog"),
    title: t("metaTitle"),
    description: t("body"),
  };
}

type Post = {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: LocalizedValue<string>;
  mainImage?: any;
  publishedAt: string;
  author?: string;
  categories?: string[];
};

/**
 * A card excerpt of at most 24 words. Whole sentences are kept where they fit,
 * otherwise the first sentence is cut at a word boundary. Cards used to print
 * the full 40 to 60 word answer, which made every card a wall of text.
 */
function excerpt(text: string | undefined, max = 24): string | undefined {
  if (!text) return undefined;
  const clean = text.replace(/\s+/g, " ").trim();
  // \s, not s: written as /s+/ this stripped every letter s from the cards
  // ("Duty i  charged on ..."), live until 16 November 2026.
  const sentences = clean.match(/[^.!?]+[.!?]+(?:\s|$)/g) ?? [clean];
  let out = "";
  for (const raw of sentences) {
    const next = (out + raw).trim();
    if (next.split(" ").length > max) break;
    out = next;
  }
  if (out) return out;
  const words = sentences[0].trim().split(" ");
  return words.slice(0, max).join(" ").replace(/[,;:]$/, "") + "…";
}

/** The three reading paths at the top of the index, by existing post slug. */
const START_HERE: { topic: string; slug: string; lead: string }[] = [
  { topic: "Buying", slug: "buy-first-flat-in-mumbai", lead: "Your first flat, step by step" },
  { topic: "Prices", slug: "1-bhk-price-borivali-kandivali-malad", lead: "What a 1 BHK costs here" },
  { topic: "Selling", slug: "society-noc-for-sale-of-flat-mumbai", lead: "The society NOC for a sale" },
  { topic: "MHADA", slug: "mhada-flat-transfer", lead: "How a MHADA flat changes hands" },
];

/** The flats for sale pages, offered to every reader of the index. */
const FOR_SALE: { place: string; href: string }[] = [
  { place: "Borivali West", href: "/areas/borivali-west/flats-for-sale" },
  { place: "Kandivali West", href: "/areas/kandivali/flats-for-sale" },
  { place: "Malad West", href: "/areas/malad/flats-for-sale" },
];

function formatDate(d: string, locale: string) {
  return new Date(d).toLocaleDateString(locale === "en" ? "en-IN" : locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function BlogPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  const [posts, t] = await Promise.all([
    client.fetch<Post[]>(postsQuery).catch(() => [] as Post[]),
    getTranslations({ locale, namespace: "blogPage" }),
  ]);

  /**
   * Markdown posts are English only and live in the repo. Without this the
   * index read from Sanity alone and said "no posts published yet" while
   * thirteen drafts sat one route away, which is exactly the sort of dead end
   * the rest of the site is built to avoid.
   */
  const mdPosts: MdPost[] = locale === "en" ? getAllPosts() : [];
  const ready = mdPosts.filter((p) => p.isReady);
  const drafts = mdPosts.filter((p) => !p.isReady);
  const nothingAtAll = (!posts || posts.length === 0) && mdPosts.length === 0;

  /**
   * Structured data. Both index pages had none in any locale.
   *
   * The ItemList carries only what a reader can actually reach and Google
   * should actually index: published Sanity posts plus the markdown posts that
   * pass the readiness gate. Drafts are rendered on the page for review but
   * are served noindex, so listing them here would be the same contradiction
   * the sitemap just stopped making.
   */
  const trail: Crumb[] = [
    { name: "Home", path: "/" },
    { name: t("heading"), path: "/blog" },
  ];
  const listed = [
    ...(posts ?? []).map((p) => ({
      name: p.title,
      path: `/blog/${p.slug.current}`,
    })),
    ...ready.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })),
  ];

  return (
    <>
      <JsonLd
        data={graph(breadcrumbNode(locale, trail), itemListNode(locale, listed))}
      />
      <section className="relative overflow-hidden bg-brand-indigo-deep text-paper">
        <Image
          src="/blog/paperwork.jpg"
          alt="Hands stamping an official property document"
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
          <div className="eyebrow text-bronze">{t("eyebrow")}</div>
          <h1 className="mt-3.5 text-4xl md:text-5xl">{t("heading")}</h1>
          <p className="mt-4 max-w-[40em] text-paper/75">{t("body")}</p>
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          {/* The empty state is only ever reached on hi, mr and gu, because the
              English index has the markdown posts. It used to show the CMS
              copy "no posts yet, add your first article here" followed by a
              link to /studio, so three things went wrong at once: the link
              rendered as /hi/studio and 404ed, a reader was pointed into the
              CMS, and the sentence was addressed to the owner rather than to
              them. It now says, in their language, that the articles are in
              English, and links to them. */}
          {nothingAtAll && (
            <p className="text-muted">
              {t("englishOnly")}{" "}
              <EnglishLink prefetch={false} href="/blog" className="text-brand-blue underline">
                {t("readInEnglish")}
              </EnglishLink>
              .
            </p>
          )}

          {ready.length > 0 && (
            <div className="mb-14">
              <h2 className="text-2xl text-ink">Start here</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {START_HERE.map((c) => {
                  const post = ready.find((p) => p.slug === c.slug);
                  if (!post) return null;
                  return (
                    <EnglishLink
                      prefetch={false}
                      key={c.slug}
                      href={`/blog/${c.slug}`}
                      className="group flex flex-col rounded-2xl border border-brand-indigo/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="text-xs font-semibold uppercase tracking-wider text-bronze-deep">{c.topic}</div>
                      <div className="mt-2 text-lg text-brand-indigo">{c.lead}</div>
                      <p className="mt-2 flex-1 text-sm text-muted">{excerpt(post.answer)}</p>
                      <div className="mt-4 text-sm font-semibold text-brand-indigo group-hover:underline">Read the article</div>
                    </EnglishLink>
                  );
                })}
              </div>
            </div>
          )}

          {ready.length > 0 && (
            <div className="mb-14 rounded-2xl border border-bronze/30 bg-paper-alt p-6 md:p-8">
              <h2 className="text-xl text-ink md:text-2xl">Looking for a flat to buy?</h2>
              <p className="mt-2 max-w-[60ch] text-sm text-ink/75">
                Tell us the size, your budget and the pocket on WhatsApp and we send the flats that fit, usually the same day. Or see what is for sale now:
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                {FOR_SALE.map((f) => (
                  <li key={f.href}>
                    <EnglishLink prefetch={false} href={f.href} className="text-brand-indigo underline underline-offset-4 hover:text-ink">
                      Flats for sale in {f.place}
                    </EnglishLink>
                  </li>
                ))}
                <li>
                  <EnglishLink prefetch={false} href="/guides/new-projects-borivali-west" className="text-brand-indigo underline underline-offset-4 hover:text-ink">
                    New projects
                  </EnglishLink>
                </li>
              </ul>
            </div>
          )}

          {ready.length > 0 && (
            <BlogFilter
              cards={ready.map((p) => {
                const v = postVisual(p);
                return { slug: p.slug, title: p.title, category: p.category, answer: excerpt(p.answer), readingMinutes: p.readingMinutes, image: v.image, alt: v.alt };
              })}
            />
          )}

          {posts && posts.length > 0 && (
            <div className={`grid gap-8 md:grid-cols-2 lg:grid-cols-3 ${ready.length > 0 ? "mt-12" : ""}`}>
              {posts.map((post) => (
                <Link prefetch={false}
                  key={post._id}
                  href={`/blog/${post.slug.current}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-brand-indigo/10 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                >
                  {post.mainImage && (
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={urlFor(post.mainImage).width(700).height(440).url()}
                        alt={post.mainImage?.alt || post.title}
                        width={700}
                        height={440}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    {post.categories && post.categories.length > 0 && (
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-bronze-deep">
                        {post.categories[0]}
                      </div>
                    )}
                    <h2 className="text-xl text-brand-indigo">{post.title}</h2>
                    {post.excerpt && (
                      <p className="mt-2 flex-1 text-sm text-muted">
                        {getLocalizedField(post.excerpt, locale)}
                      </p>
                    )}
                    <div className="mt-4 text-xs text-muted">
                      {post.author ? `${post.author} · ` : ""}
                      {formatDate(post.publishedAt, locale)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Drafts are listed separately and plainly labelled. They are all
              noindex, so this section is for the owner reviewing on the
              deployment rather than for a visitor arriving from search. */}
          {drafts.length > 0 && (
            <div className={ready.length > 0 ? "mt-16" : ""}>
              <h2 className="text-2xl text-ink">In progress</h2>
              <p className="mt-2 max-w-[60ch] text-sm text-muted">
                {drafts.length} article{drafts.length === 1 ? "" : "s"} written
                and waiting on the local detail only we can add. Each is set to
                noindex until it is finished.
              </p>
              <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
                {drafts.map((p) => (
                  <li key={p.slug} className="bg-paper">
                    <Link prefetch={false}
                      href={`/blog/${p.slug}`}
                      className="group flex h-full flex-col p-5 transition-colors hover:bg-paper-alt"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-semibold text-ink group-hover:text-brand-indigo">
                          {p.title}
                        </span>
                        <span className="mt-0.5 shrink-0 rounded-full border border-line px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider text-muted">
                          {p.openMarkers.length} open
                        </span>
                      </div>
                      {p.answer && (
                        <p className="mt-2 line-clamp-3 text-sm text-ink/70">
                          {p.answer}
                        </p>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
