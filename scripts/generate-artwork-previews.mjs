import { execFile } from "node:child_process";
import { mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import { dirname, resolve } from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { streamPrimaryMedia } from "../src/content/artwork-media.js";

const run = promisify(execFile);
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const previewDirectory = resolve(root, "src/assets/artwork-index");
const detailDirectory = resolve(root, "src/assets/artwork-detail");
const nextDetailDirectory = `${detailDirectory}-next`;
const detailManifest = resolve(root, "src/content/artwork-detail-media.json");

// Masters above this weight get delivery derivatives for the detail dialog.
const heavyMasterBytes = 300_000;
const detailWidth = 1280;
const largeDetailWidth = 1920;
// A large derivative that saves less than this is not worth publishing.
const largestUsefulShare = 0.75;

const masterPath = (path) => resolve(root, "docs", path);

// Full composition only, never wider than the master. The master's color
// profile stays embedded: many masters are Display P3 and turn dull without it.
async function encode(source, output, width) {
  await run("cwebp", [
    "-quiet", "-mt", "-m", "6", "-q", "82", "-metadata", "icc",
    "-resize", String(width), "0", source, "-o", output,
  ]);
}

async function masterSize(path) {
  const { stdout } = await run("sips", ["-g", "pixelWidth", "-g", "pixelHeight", masterPath(path)]);
  const value = (name) => Number(stdout.match(new RegExp(`${name}: (\\d+)`))?.[1]);
  const size = { width: value("pixelWidth"), height: value("pixelHeight") };
  if (!size.width || !size.height) throw new Error(`Unreadable artwork master: ${path}`);
  return size;
}

async function forEachConcurrently(items, task) {
  const queue = [...items];
  await Promise.all(Array.from({ length: availableParallelism() }, async () => {
    while (queue.length) await task(queue.shift());
  }));
}

await mkdir(previewDirectory, { recursive: true });
await forEachConcurrently(Object.entries(streamPrimaryMedia), ([id, media]) => (
  encode(masterPath(media.path), resolve(previewDirectory, `${id}.webp`), Math.min(720, media.width))
));

const { artworks } = JSON.parse(await readFile(resolve(root, "docs/json_data/artworks.json"), "utf8"));
const dialogPaths = new Set(Object.values(streamPrimaryMedia).map(({ path }) => path));
for (const artwork of artworks) {
  const directory = artwork.main_image.slice(0, artwork.main_image.lastIndexOf("/") + 1);
  dialogPaths.add(artwork.main_image);
  for (const image of artwork.images ?? []) dialogPaths.add(`${directory}${image}`);
}

// Encoded aside and swapped in whole, so a failed run leaves the last good set.
await rm(nextDetailDirectory, { recursive: true, force: true });
await mkdir(nextDetailDirectory, { recursive: true });
const details = {};
await forEachConcurrently([...dialogPaths].sort(), async (path) => {
  const { size: masterBytes } = await stat(masterPath(path));
  if (masterBytes <= heavyMasterBytes) return;
  const { width, height } = await masterSize(path);
  const name = path.replace(/^img\//, "").replace(/\.[^.]+$/, "").replaceAll("/", "--");
  const widths = [Math.min(detailWidth, width)];
  // A second size, for large high-density screens, only when it adds real detail.
  if (width >= detailWidth * 1.1) widths.push(Math.min(largeDetailWidth, width));
  const sources = widths.map((sourceWidth) => ({ name: `${name}-${sourceWidth}`, width: sourceWidth }));
  for (const [index, source] of sources.entries()) {
    const output = resolve(nextDetailDirectory, `${source.name}.webp`);
    await encode(masterPath(path), output, source.width);
    if (index > 0 && (await stat(output)).size > masterBytes * largestUsefulShare) {
      await rm(output);
      // Without a file of its own, the largest source is the master itself.
      sources[index] = { width };
    }
  }
  details[path] = { width, height, sources };
});

await rm(detailDirectory, { recursive: true, force: true });
await rename(nextDetailDirectory, detailDirectory);
const sortedDetails = Object.fromEntries(Object.entries(details).sort(([a], [b]) => a.localeCompare(b, "en")));
await writeFile(detailManifest, `${JSON.stringify(sortedDetails, null, 2)}\n`);

console.log(`Generated ${Object.keys(streamPrimaryMedia).length} artwork previews at up to 720 px and detail derivatives for ${Object.keys(details).length} heavy masters.`);
