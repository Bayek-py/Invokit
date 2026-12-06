// Post-build fix for Next.js 16 static export (runs automatically via "postbuild").
//
// `next build` writes client-router segment payloads as nested folders, e.g.
//   out/tools/gst-calculator/__next.tools/gst-calculator/__PAGE__.txt
// but the browser requests the flat, dot-joined name:
//   out/tools/gst-calculator/__next.tools.gst-calculator.__PAGE__.txt
// On a static host that file 404s and client-side navigation renders a blank page.
// This copies every nested payload to its flat name. Originals are kept.

import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

if (!existsSync(OUT)) {
  console.error("fix-export: ./out not found — run `next build` first.");
  process.exit(1);
}

let copied = 0;

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of filesUnder(p)) {
        const flat = `${name}.${relative(p, file).split(sep).join(".")}`;
        const target = join(dir, flat);
        if (!existsSync(target)) {
          copyFileSync(file, target);
          copied++;
        }
      }
    } else if (name !== "_next") {
      walk(p);
    }
  }
}

walk(OUT);
console.log(`fix-export: wrote ${copied} flat segment payload(s).`);
