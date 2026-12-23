import { describe, expect, it } from "vitest";
import { isLocaleChoice, localeChoiceHref, localeHref, resolveLocale } from "../../src/domain/locale.js";

describe("localized route contract", () => {
  it("uses real Ukrainian paths and preserves functional URL state", () => {
    expect(localeHref("/", "uk")).toBe("/uk/");
    expect(localeHref("/gallery.html?art=july-pines&collection=golden#work", "uk"))
      .toBe("/uk/gallery.html?art=july-pines&collection=golden#work");
  });

  it("removes both the path prefix and legacy language query for English", () => {
    expect(localeHref("/uk/contact.html?lang=uk&message=hello", "en"))
      .toBe("/contact.html?message=hello");
    expect(localeHref("/gallery.html?lang=uk&art=magnet", "uk"))
      .toBe("/uk/gallery.html?art=magnet");
  });

  it.each(["en", "uk"])("marks a link that is itself a %s choice and keeps its URL state", (locale) => {
    const choice = new URL(localeChoiceHref("/uk/gallery.html?art=magnet#work", locale), "https://branchstone.art");

    expect(choice.pathname).toBe(locale === "uk" ? "/uk/gallery.html" : "/gallery.html");
    expect(choice.searchParams.get("art")).toBe("magnet");
    expect(choice.hash).toBe("#work");
    expect(isLocaleChoice(choice.search, locale)).toBe(true);
    expect(isLocaleChoice("?art=magnet", locale)).toBe(false);
  });

  it.each([
    [["uk-UA", "en-US"], "uk"],
    [["ru", "uk"], "uk"],
    [["en-US", "ru", "uk"], "en"],
    [["pl", "de"], "en"],
    [[undefined], "en"],
  ])("follows the first site language in %j", (languages, expected) => {
    expect(resolveLocale({ pathname: "/", languages })).toBe(expected);
    expect(resolveLocale({ pathname: "/", languages, stored: "uk" })).toBe("uk");
  });
});
