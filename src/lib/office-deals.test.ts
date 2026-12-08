import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  OFFICE_DEALS,
  POCKET_ASKING_RATES,
  POCKET_GUIDE_SLUGS,
  dealsForArea,
  dealsForPocket,
  perSqft,
  roundedPerSqft,
  roundedSqft,
  formatCrore,
  askingRateText,
} from "./office-deals";

describe("office deals", () => {
  it("holds 14 deals in 7 pockets, two per pocket", () => {
    expect(OFFICE_DEALS).toHaveLength(14);
    const pockets = new Set(OFFICE_DEALS.map((d) => d.pocketSlug));
    expect(pockets.size).toBe(7);
    for (const p of Array.from(pockets)) expect(dealsForPocket(p)).toHaveLength(2);
  });

  it("gives every deal one parking", () => {
    for (const d of OFFICE_DEALS) expect(d.parking).toBe(1);
  });

  it("keeps the price per sq ft sane", () => {
    for (const d of OFFICE_DEALS) {
      expect(perSqft(d)).toBeGreaterThan(15000);
      expect(perSqft(d)).toBeLessThan(45000);
    }
  });

  it("has an asking rate for every pocket", () => {
    for (const d of OFFICE_DEALS) expect(POCKET_ASKING_RATES[d.pocketSlug], d.pocketSlug).toBeTruthy();
  });

  it("splits the deals across the three areas", () => {
    expect(dealsForArea("borivali-west")).toHaveLength(6);
    expect(dealsForArea("kandivali")).toHaveLength(4);
    expect(dealsForArea("malad")).toHaveLength(4);
  });

  it("rounds area to 10 and rate to 100 for display", () => {
    for (const d of OFFICE_DEALS) {
      expect(roundedSqft(d) % 10).toBe(0);
      expect(roundedPerSqft(d) % 100).toBe(0);
    }
    expect(formatCrore(222)).toBe("₹2.22 crore");
  });

  it("words the asking rates, with negotiable where it applies", () => {
    expect(askingRateText("yogi-nagar")).toContain("negotiable");
    expect(askingRateText("ic-colony")).toContain("negotiable");
    expect(askingRateText("mhb-colony")).toContain("to");
  });

  it("has a pocket guide in content/drafts for every pocket", () => {
    for (const d of OFFICE_DEALS) {
      const slug = POCKET_GUIDE_SLUGS[d.pocketSlug];
      expect(slug, d.pocketSlug).toBeTruthy();
      expect(existsSync(join(process.cwd(), "content", "drafts", `${slug}.md`)), slug).toBe(true);
    }
  });
});
