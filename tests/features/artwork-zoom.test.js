import { describe, expect, it } from "vitest";
import { clampView, zoomAbout, zoomGeometry, zoomImageStyle } from "../../src/features/artwork/useArtworkZoom.js";

describe("artwork zoom", () => {
  it.each([
    ["a 3200 × 4000 master in a phone stage", { width: 350, height: 574 }, { width: 3200, height: 4000 }, true, 9.142857],
    ["a 360 × 450 master already shown near its own pixels", { width: 350, height: 574 }, { width: 360, height: 450 }, false, 1.028571],
    ["a small master that the stage already enlarges", { width: 900, height: 820 }, { width: 360, height: 450 }, false, 0.548780],
    ["an image that has not loaded yet", { width: 900, height: 820 }, { width: 0, height: 0 }, false, 1],
  ])("stops at the master's own pixels for %s", (_label, box, natural, zoomable, maxScale) => {
    const geometry = zoomGeometry(box, natural);

    expect(geometry.zoomable).toBe(zoomable);
    expect(geometry.maxScale).toBeCloseTo(maxScale, 5);
  });

  it("never zooms past full resolution and keeps the image covering the stage", () => {
    const box = { width: 350, height: 574 };
    const geometry = zoomGeometry(box, { width: 3200, height: 4000 });

    const view = zoomAbout({ scale: 1, x: 0, y: 0 }, 50, { x: 170, y: 280 }, box, geometry);
    expect(view.scale).toBeCloseTo(geometry.maxScale, 5);
    expect(Math.abs(view.x)).toBeLessThanOrEqual((geometry.fit.width * view.scale - box.width) / 2);
    expect(Math.abs(view.y)).toBeLessThanOrEqual((geometry.fit.height * view.scale - box.height) / 2);

    expect(clampView({ scale: 0.2, x: 400, y: -400 }, box, geometry)).toEqual({ scale: 1, x: 0, y: 0 });
  });

  it.each([
    ["fitted", 1, 1, undefined],
    ["zooming in from the fitted layout", 4, 1, 4],
    ["resting at its zoomed layout", 4, 4, 4],
    ["pinching further from a zoomed layout", 8, 4, 8],
    ["zooming back out from a zoomed layout", 1, 4, 1],
  ])("shows the same size whether transform or layout carries it: %s", (_label, scale, layoutScale, shown) => {
    const box = { width: 350, height: 500 };
    const style = zoomImageStyle({ scale, x: 12, y: -8 }, box, layoutScale);
    if (shown === undefined) {
      expect(style).toBeUndefined();
      return;
    }
    const transformScale = Number(style.transform.match(/scale\((.+)\)/)[1]);
    expect(Number.parseFloat(style.width ?? box.width) * transformScale).toBeCloseTo(box.width * shown, 5);
    expect(Number.parseFloat(style.height ?? box.height) * transformScale).toBeCloseTo(box.height * shown, 5);
    expect(style.transform).toContain("translate3d(12px, -8px, 0)");
  });

  it("keeps the point under the finger in place while zooming", () => {
    const box = { width: 800, height: 800 };
    const geometry = zoomGeometry(box, { width: 4000, height: 4000 });
    const point = { x: 120, y: -80 };

    const view = zoomAbout({ scale: 1, x: 0, y: 0 }, 2, point, box, geometry);
    // The image point that was under `point` at scale 1 is still under it.
    expect((point.x - view.x) / view.scale).toBeCloseTo(point.x, 5);
    expect((point.y - view.y) / view.scale).toBeCloseTo(point.y, 5);
  });
});
