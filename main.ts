// The Product Photo Prompt Formula
// make.fun bounty: u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b
// Fill-in template locking angle, lens, light, background and style
// as slots, plus one filled example that mirrors the template exactly.
// Swap only the slot values; keep every other word fixed for a series.

import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Template: Studio product photo of [PRODUCT], [ANGLE: 45-degree hero / flat lay / straight-on], [LENS: 85mm, f/8, tack-sharp front to back], [LIGHT: large softbox left, white bounce card right, no harsh shadow], [BACKGROUND: seamless matte COLOR], [STYLE: clean e-commerce, true color, soft floor shadow], centered, generous margins, no props, no text.",
  "",
  "Example: Studio product photo of a matte ceramic mug, 45-degree hero, 85mm f/8 tack-sharp, large softbox left, white bounce card right, seamless matte warm-beige background, clean e-commerce, true color, soft floor shadow, centered, generous margins, no props, no text.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
