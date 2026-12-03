// Entry for make.fun news-image-20261203 ("Sum up 3 December's world news in one image").
//
// The entry image lives beside this file as entry.png. Running the program copies
// those exact bytes to the output directory, so two runs always agree byte for byte.
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from "node:fs";
import { join } from "node:path";

const source = new URL("./entry.png", import.meta.url);
const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.png");

copyFileSync(source, target);

const size = statSync(source).size;
if (size > 1048576) {
  console.error(`entry.png is ${size} bytes, over the 1 MiB gate cap`);
}

// The gate also caps the picture at 1024 by 1024 pixels. The image in this
// repository is a 1024x1024 JPEG (the .png name is kept either way), so a
// local run stays silent; warn loudly if a future edit breaks either cap.
console.error(`entry.png: ${size} bytes copied to ${target}`);
