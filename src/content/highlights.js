import englishHighlights from "../../docs/json_data/highlights.json";
import ukrainianHighlights from "../../docs/json_data/ukr/highlights_uk.json";

const ukrainianHighlightById = new Map(
  ukrainianHighlights.highlights.map((highlight) => [highlight.id, highlight]),
);

const highlightImageDimensions = Object.freeze({
  "img/highlight/voyageDallas-2025.jpeg": { imageWidth: 940, imageHeight: 675 },
  "img/highlight/letting_in_the_light.webp": { imageWidth: 2048, imageHeight: 1536 },
  "img/highlight/yifang-blog.jpeg": { imageWidth: 940, imageHeight: 675 },
  "img/highlight/voyge-dallas-2026.jpeg": { imageWidth: 940, imageHeight: 681 },
  "img/highlight/renaCharles2026.jpeg": { imageWidth: 960, imageHeight: 1280 },
});

export function getHighlights(locale) {
  const records = englishHighlights.highlights.map((highlight) => {
    const localized = locale === "uk"
      ? { ...highlight, ...(ukrainianHighlightById.get(highlight.id) ?? {}) }
      : highlight;
    return {
      ...localized,
      ...(highlightImageDimensions[localized.image] ?? {}),
    };
  });
  return records.reverse();
}
