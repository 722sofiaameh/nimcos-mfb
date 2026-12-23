// Fails the build if placeholder text reached any rendered page.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Local builds write pages to server/app. Builds with an adapter, as on Vercel, write them to
// server/route-cache, so search the whole folder.
const root = ".next/server";
const rendered = readdirSync(root, { recursive: true }).filter((file) => /\.(html|rsc|body|meta)$/.test(file));

if (!rendered.some((file) => file.endsWith("index.html"))) {
  console.error(`No rendered HTML found in ${root}. Run this after next build.`);
  process.exit(1);
}

const failures = rendered.flatMap((file) => {
  const text = readFileSync(join(root, file), "latin1");
  const index = text.indexOf("TODO");
  return index === -1 ? [] : [`${file}: ...${text.slice(Math.max(0, index - 40), index + 60)}...`];
});

if (failures.length > 0) {
  console.error(`"TODO" found in rendered pages:\n${failures.join("\n")}`);
  process.exit(1);
}
console.log(`Checked ${rendered.length} rendered files: no "TODO" found.`);
