// Photos currently live on the old GoDaddy site (img1.wsimg.com).
// TODO before cancelling GoDaddy: run `npm run fetch-images`, then flip USE_LOCAL to true.
const USE_LOCAL = false;
const REMOTE = "https://img1.wsimg.com/isteam/ip/b521e442-18f7-4e8c-be30-0bbbd04a90ab";

const files = {
  logoCamp: "logo.jpg",
  candyJars: "blob-b847c3e.png",
  candyTable: "blob-f48660c.png",
  boothHoliday: "403887608_686279493599441_5810238361268919336_.jpg",
  booth2: "367088728_631842079043183_1867040538443946946_.jpg",
  booth3: "392915022_668297912064266_1377481521977027367_.jpg",
  pickup: "418594449_589513103364900_5193622068856359053_.jpg",
} as const;

export type ImageKey = keyof typeof files;

export function img(key: ImageKey): string {
  const f = files[key];
  return USE_LOCAL ? `/images/${f}` : `${REMOTE}/${f}`;
}

export const imageFiles = files;
export const imageRemoteBase = REMOTE;
