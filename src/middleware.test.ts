import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { pathToRegexp } from "next/dist/compiled/path-to-regexp";
import middleware, { config } from "./middleware";
import { ENGLISH_ONLY_SECTIONS, englishOnlyRedirects, localeRewrites } from "../locale-routes.mjs";
import { ENGLISH_ONLY_PREFIXES } from "./lib/seo";

describe("home page language detection (middleware, '/' only)", () => {
  it("runs only on the home page", () => {
    expect(config.matcher).toEqual(["/"]);
  });

  it.each([
    ["hi-IN,hi;q=0.9", "/hi"],
    ["mr-IN,mr;q=0.9", "/mr"],
    ["gu-IN,gu;q=0.9", "/gu"],
  ])("sends a first time %s visitor to %s", (lang, prefix) => {
    const res = middleware(new NextRequest("https://example.com/", { headers: { "accept-language": lang } }));
    expect(res.headers.get("location")).toContain(prefix);
  });

  it("leaves an English visitor on /", () => {
    const res = middleware(new NextRequest("https://example.com/", { headers: { "accept-language": "en-US,en;q=0.9" } }));
    expect(res.headers.get("location")).toBeNull();
  });

  it("respects an existing NEXT_LOCALE cookie over Accept-Language", () => {
    const res = middleware(
      new NextRequest("https://example.com/", { headers: { "accept-language": "hi-IN,hi;q=0.9", cookie: "NEXT_LOCALE=mr" } }),
    );
    expect(res.headers.get("location")).toContain("/mr");
  });
});

describe("locale rewrites (next.config, no function CPU)", () => {
  const rule = localeRewrites().beforeFiles[0];
  const re = pathToRegexp(rule.source, []);

  it("maps every unprefixed English page onto /en", () => {
    expect(rule.destination).toBe("/en/:path");
    for (const p of ["/projects", "/areas/malad/real-estate-agency", "/blog/charkop-kandivali-west", "/tools/home-loan-emi-calculator", "/cardamom", "/hindi"]) {
      expect(re.test(p), p).toBe(true);
    }
  });

  it("leaves locales, internals, the studio, the card and files alone", () => {
    for (const p of ["/", "/en", "/hi", "/hi/projects", "/mr/blog", "/gu/services/rentals", "/api/lead", "/_next/static/x.js", "/_vercel/insights", "/studio", "/studio/desk", "/card", "/card/pramod-sharma.vcf", "/sitemap.xml", "/robots.txt", "/llms.txt", "/blog/hero.jpg"]) {
      expect(re.test(p), p).toBe(false);
    }
  });
});

describe("English only sections", () => {
  it("match ENGLISH_ONLY_PREFIXES in seo.ts", () => {
    expect(ENGLISH_ONLY_SECTIONS.map((s) => `/${s}`)).toEqual([...ENGLISH_ONLY_PREFIXES]);
  });

  it("send a prefixed URL permanently to the English page, except the translated blog", () => {
    const [bare, deep] = englishOnlyRedirects();
    const bareRe = pathToRegexp(bare.source, []);
    const deepRe = pathToRegexp(deep.source, []);
    expect(bare.permanent && deep.permanent).toBe(true);
    expect(deepRe.test("/mr/tools/home-loan-emi-calculator")).toBe(true);
    expect(bareRe.test("/hi/contact")).toBe(true);
    expect(deepRe.test("/gu/areas/kandivali")).toBe(true);
    expect(bareRe.test("/hi/blog") || deepRe.test("/hi/blog/x")).toBe(false);
    expect(deepRe.test("/hi/services/rentals")).toBe(false);
  });
});
