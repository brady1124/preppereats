// Copies the site photos off the old GoDaddy site into public/images so the new
// site no longer depends on GoDaddy. Run once: `npm run fetch-images`,
// then set USE_LOCAL = true in lib/images.ts.
import { writeFile, mkdir } from "node:fs/promises";

const base = "https://img1.wsimg.com/isteam/ip/b521e442-18f7-4e8c-be30-0bbbd04a90ab";
const files = [
  "logo.jpg",
  "blob-b847c3e.png",
  "blob-f48660c.png",
  "403887608_686279493599441_5810238361268919336_.jpg",
  "367088728_631842079043183_1867040538443946946_.jpg",
  "392915022_668297912064266_1377481521977027367_.jpg",
  "418594449_589513103364900_5193622068856359053_.jpg",
];

await mkdir("public/images", { recursive: true });
for (const f of files) {
  const res = await fetch(`${base}/${f}`);
  if (!res.ok) { console.error(`✗ ${f}: HTTP ${res.status}`); continue; }
  await writeFile(`public/images/${f}`, Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${f}`);
}
