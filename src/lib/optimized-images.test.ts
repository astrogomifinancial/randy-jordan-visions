import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const dir = "src/assets/optimized";

/** Reads every "ispe" (image size) box in an AVIF file. */
function sizes(file: string) {
  const data = readFileSync(`${dir}/${file}`);
  const found: [number, number][] = [];
  for (let at = data.indexOf("ispe"); at !== -1; at = data.indexOf("ispe", at + 4)) {
    found.push([data.readUInt32BE(at + 8), data.readUInt32BE(at + 12)]);
  }
  return found;
}

// macOS writes odd-sized AVIFs that Chrome cannot decode, which shows a blank photo.
describe("optimized AVIF images", () => {
  it.each(readdirSync(dir).filter((f) => f.endsWith(".avif")))("%s has even dimensions", (file) => {
    const all = sizes(file);
    expect(all.length).toBeGreaterThan(0);
    for (const [width, height] of all) expect([width % 2, height % 2]).toEqual([0, 0]);
  });
});
