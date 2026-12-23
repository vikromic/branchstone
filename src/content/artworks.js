import englishSource from "../../docs/json_data/artworks.json";
import ukrainianSource from "../../docs/json_data/ukr/artworks_uk.json";
import {
  buildArtworkRecords,
  catalogStatsFor,
  localizeCatalog,
} from "../domain/catalog.js";
import detailManifest from "./artwork-detail-media.json";
import { streamPrimaryMedia } from "./artwork-media.js";
import { assetUrl } from "./asset-url.js";

const previewModules = import.meta.glob(
  "../assets/artwork-index/*.webp",
  { eager: true, import: "default", query: "?url" },
);

const detailModules = import.meta.glob(
  "../assets/artwork-detail/*.webp",
  { eager: true, import: "default", query: "?url" },
);

const urlsByName = (modules) => Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [
    path.slice(path.lastIndexOf("/") + 1, -".webp".length),
    url,
  ]),
);

const previews = urlsByName(previewModules);
const detailUrls = urlsByName(detailModules);

// Keyed by master path: the master's pixel size and its lighter derivatives.
const detailMedia = Object.fromEntries(
  Object.entries(detailManifest).map(([path, { width, height, sources }]) => [path, {
    width,
    height,
    sources: sources.map(({ name, width: sourceWidth }) => {
      if (!name) return { url: assetUrl(path), width: sourceWidth };
      if (!detailUrls[name]) throw new Error(`Missing artwork detail derivative: ${name}`);
      return { url: detailUrls[name], width: sourceWidth };
    }),
  }]),
);

export const artworkRecords = Object.freeze(buildArtworkRecords({
  englishArtworks: englishSource.artworks,
  ukrainianArtworks: ukrainianSource.artworks,
  primaryMedia: streamPrimaryMedia,
  previews,
  detailMedia,
}));
export const artworkById = new Map(artworkRecords.map((artwork) => [artwork.id, artwork]));

export function getCatalog(locale = "en") {
  return localizeCatalog(artworkRecords, locale, assetUrl);
}

export const catalogStats = Object.freeze(catalogStatsFor(artworkRecords));
