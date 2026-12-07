import { describe, expect, it } from "vitest";
import { isDisposableEmail, isValidPhone, sentTooFast, toSheetText } from "@/lib/lead-guard";

describe("lead spam checks", () => {
  it("accepts real phone numbers in the ways people write them", () => {
    for (const p of ["9324974133", "+91 93249 74133", "093249-74133", "(022) 2890 1234", "+44 20 7946 0958"]) {
      expect(isValidPhone(p), p).toBe(true);
    }
  });

  it("rejects the words and stubs bots put in the phone field", () => {
    for (const p of ["tamen", "ab", "12345", "call me", "93249 abc 74133", "1234567890123456"]) {
      expect(isValidPhone(p), p).toBe(false);
    }
  });

  it("flags throwaway inboxes and leaves real ones alone", () => {
    expect(isDisposableEmail("Terrix72@mailchuwee.com")).toBe(true);
    expect(isDisposableEmail("someone@sub.mailinator.com")).toBe(true);
    expect(isDisposableEmail("buyer@gmail.com")).toBe(false);
    expect(isDisposableEmail(undefined)).toBe(false);
  });

  it("treats a send under three seconds as a bot, and a missing timing as a person", () => {
    expect(sentTooFast(800)).toBe(true);
    expect(sentTooFast(12000)).toBe(false);
    expect(sentTooFast(undefined)).toBe(false);
  });

  it("keeps a +91 phone and formula-like text as plain text in the sheet", () => {
    expect(toSheetText("+91 98765 43210")).toBe("'+91 98765 43210");
    expect(toSheetText("=HYPERLINK(1)")).toBe("'=HYPERLINK(1)");
    expect(toSheetText("9876543210")).toBe("9876543210");
    expect(toSheetText(undefined)).toBe(undefined);
  });
});
