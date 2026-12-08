import { waLink } from "@/lib/config";
import {
  DEALS_ASKING_NOTE,
  DEALS_NOTE,
  DEALS_SOURCE_NOTE,
  OFFICE_DEALS_PERIOD,
  POCKET_GUIDE_SLUGS,
  formatCrore,
  roundedPerSqft,
  roundedSqft,
  type OfficeDeal,
} from "@/lib/office-deals";

/**
 * Flats our office closed, as a plain table. No dates, buildings, societies or
 * client names are shown; area is rounded to the nearest 10 sq ft. This is a
 * record, not an offer: it carries no price or product markup on purpose, and
 * the notes beside the figures are shared from office-deals.ts so every page
 * says the same thing. English only, so the pocket links are plain anchors.
 */
export function OfficeDeals({
  deals,
  place,
  id = "office-deals",
  heading,
}: {
  deals: OfficeDeal[];
  place?: string;
  id?: string;
  heading?: string;
}) {
  if (deals.length === 0) return null;
  const message = `Hi Shree Giriraj, I would like a price check for my flat${place ? ` in ${place}` : ""}. It is a ___ BHK of about ___ sq ft in ___ (pocket).`;
  return (
    <section className="mt-12" aria-labelledby={id}>
      <h2 id={id} className="text-2xl text-ink md:text-3xl">
        {heading ?? `Flats our office closed, ${OFFICE_DEALS_PERIOD}`}
      </h2>
      <p className="mt-3 max-w-[68ch] text-ink/80">
        Closed by our office between June and December 2026{place ? `, in ${place}` : ""}. Here is what each flat
        agreed at.
      </p>
      <div className="mt-5 overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
          <caption className="sr-only">Flats closed by our office, final agreed price, June to December 2026</caption>
          <thead className="bg-paper-alt text-xs uppercase tracking-wider text-muted">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Pocket</th>
              <th scope="col" className="px-4 py-3 font-semibold">Flat</th>
              <th scope="col" className="px-4 py-3 font-semibold">Area</th>
              <th scope="col" className="px-4 py-3 font-semibold">Final agreed price</th>
              <th scope="col" className="px-4 py-3 font-semibold">Per sq ft</th>
              <th scope="col" className="px-4 py-3 font-semibold">Parking</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line bg-white">
            {deals.map((d) => (
              <tr key={`${d.pocketSlug}-${d.bhk}`}>
                <th scope="row" className="px-4 py-3 font-medium text-brand-indigo">
                  <a
                    href={`/blog/${POCKET_GUIDE_SLUGS[d.pocketSlug]}`}
                    className="underline decoration-bronze/50 underline-offset-4"
                  >
                    {d.pocket}
                  </a>
                </th>
                <td className="px-4 py-3 text-ink/85">{d.bhk} BHK</td>
                <td className="px-4 py-3 text-ink/85">about {roundedSqft(d).toLocaleString("en-IN")} sq ft</td>
                <td className="px-4 py-3 font-semibold text-ink">{formatCrore(d.priceLakh)}</td>
                <td className="px-4 py-3 text-ink/85">about ₹{roundedPerSqft(d).toLocaleString("en-IN")}</td>
                <td className="px-4 py-3 text-ink/85">{d.parking}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 max-w-[68ch] text-sm text-ink/80">{DEALS_SOURCE_NOTE}</p>
      <p className="mt-2 max-w-[68ch] text-sm text-ink/80">{DEALS_NOTE}</p>
      <p className="mt-2 max-w-[68ch] text-sm text-ink/80">{DEALS_ASKING_NOTE}</p>
      <p className="mt-4 text-sm">
        <a
          href={waLink(message)}
          target="_blank"
          rel="noopener"
          className="font-semibold text-brand-indigo underline underline-offset-4"
        >
          Want the same for your flat? Ask for a price check
        </a>
        <span className="text-muted"> Free, no obligation.</span>
      </p>
    </section>
  );
}
