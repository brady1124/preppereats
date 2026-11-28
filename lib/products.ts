// ⚠️ SAMPLE CATALOG. The old GoDaddy shop had no products listed, so these names,
// prices and descriptions are placeholders based on what PrepperEats posts on
// Facebook/Instagram (peppermint, watermelon gummies, rainbow candy, holiday mixes,
// freeze-dried fruit). Replace with the client's real list before launch.
// Prices are in cents. Once Square is live, these can be loaded from the Square Catalog instead.

export type Category = "candy" | "seasonal" | "pantry";

export type Product = {
  slug: string;
  name: string;
  category: Category;
  price: number; // cents
  size: string;
  blurb: string;
  description: string;
  colors: [string, string]; // tile gradient until real product photos exist
  emoji: string;
  badge?: string;
  featured?: boolean;
};

export const categories: { id: Category; label: string; tagline: string }[] = [
  { id: "candy", label: "Freeze-Dried Candy", tagline: "Your favorites, puffed up and extra crunchy." },
  { id: "seasonal", label: "Seasonal", tagline: "Small batches for the holidays and festival season." },
  { id: "pantry", label: "Prepper Pantry", tagline: "Freeze-dried fruit and snacks that keep for the long haul." },
];

export const products: Product[] = [
  {
    slug: "rainbow-crunch",
    name: "Rainbow Crunch",
    category: "candy",
    price: 800,
    size: "4 oz bag",
    blurb: "Our best seller. Fruity chewy candy, puffed and cracked open.",
    description:
      "The one everybody grabs at the booth. Classic fruit chews go into the freeze dryer and come out light, airy and loud when you bite them. Same flavor, all crunch.",
    colors: ["#ff5a5f", "#ffb400"],
    emoji: "🌈",
    badge: "Best seller",
    featured: true,
  },
  {
    slug: "sour-rainbow-crunch",
    name: "Sour Rainbow Crunch",
    category: "candy",
    price: 800,
    size: "4 oz bag",
    blurb: "The sour version. Puckery dust on every piece.",
    description: "All the crunch of Rainbow Crunch with a sour coating that hits first and fades into fruit.",
    colors: ["#7ed957", "#ffde59"],
    emoji: "😝",
  },
  {
    slug: "watermelon-gummies",
    name: "Watermelon Gummies",
    category: "candy",
    price: 900,
    size: "3 oz bag",
    blurb: "Gummy watermelon slices turned into crispy little clouds.",
    description: "Gummies grow to about twice their size in the freeze dryer and turn crisp all the way through. A summer festival favorite.",
    colors: ["#ff6b8b", "#5cc46a"],
    emoji: "🍉",
    featured: true,
  },
  {
    slug: "taffy-puffs",
    name: "Taffy Puffs",
    category: "candy",
    price: 900,
    size: "3 oz bag",
    blurb: "Salt water taffy that melts the second it hits your tongue.",
    description: "Taffy puffs up into a marshmallow-like shape with a crisp shell and a melt-away center. Mixed flavors in every bag.",
    colors: ["#9b8cff", "#ff9bd2"],
    emoji: "🍬",
    featured: true,
  },
  {
    slug: "caramel-chews",
    name: "Caramel Crunch",
    category: "candy",
    price: 900,
    size: "3 oz bag",
    blurb: "Soft caramels turned into buttery, crunchy bites.",
    description: "Rich caramel flavor without the sticky teeth. These shatter like toffee and dissolve fast.",
    colors: ["#c98a3c", "#f2d091"],
    emoji: "🍮",
  },
  {
    slug: "candy-sampler",
    name: "Booth Sampler",
    category: "candy",
    price: 2200,
    size: "3 bags",
    blurb: "Can't pick? Get three of our top bags in one box.",
    description: "Rainbow Crunch, Watermelon Gummies and Taffy Puffs. A good gift and the easiest way to find your favorite.",
    colors: ["#111111", "#ff5a5f"],
    emoji: "🎁",
    badge: "Gift pick",
    featured: true,
  },
  {
    slug: "peppermint-puffs",
    name: "Peppermint Puffs",
    category: "seasonal",
    price: 800,
    size: "3 oz bag",
    blurb: "Soft peppermints, freeze dried. Even the horses love them.",
    description: "Cool, sweet and gone in a second. Back every fall through the holidays while supplies last.",
    colors: ["#e63946", "#ffffff"],
    emoji: "🎄",
    badge: "Holiday",
    featured: true,
  },
  {
    slug: "christmas-treats-mix",
    name: "Christmas Treats Mix",
    category: "seasonal",
    price: 1200,
    size: "6 oz tub",
    blurb: "A red and green holiday mix in a gift-ready tub.",
    description: "Peppermint, red and green chews and a few surprises. Made in small batches for the season.",
    colors: ["#1d6b3a", "#e63946"],
    emoji: "🎅",
    badge: "Holiday",
  },
  {
    slug: "strawberry-slices",
    name: "Strawberry Slices",
    category: "pantry",
    price: 1000,
    size: "1.5 oz bag",
    blurb: "Just strawberries. Crunchy, tart, and shelf stable.",
    description: "Real fruit with nothing added. Snack on them, crush them over oatmeal, or put them in the pantry for later.",
    colors: ["#d7263d", "#f46036"],
    emoji: "🍓",
  },
  {
    slug: "apple-chips",
    name: "Apple Crisps",
    category: "pantry",
    price: 900,
    size: "1.5 oz bag",
    blurb: "Crisp apple slices with a long shelf life.",
    description: "Freeze drying keeps the flavor and color of fresh apples. Light enough for a go-bag, good enough for a lunchbox.",
    colors: ["#8bc34a", "#ffeb3b"],
    emoji: "🍏",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}
