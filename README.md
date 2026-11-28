# PrepperEats website

New site for PrepperEats LLC (freeze-dried candy, Eastern NC). Next.js App Router, built to deploy on Vercel.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero, featured products, how freeze drying works, local shops, events, newsletter |
| `/shop`, `/shop/[slug]` | Shop by category and product pages |
| `/cart` | Cart (saved in the browser) and Square checkout button |
| `/find-us` | Pickup retailers with directions, festivals, wholesale callout |
| `/about` | Our story |
| `/contact` | Contact form (questions, custom orders, events, wholesale) |

## What's still a placeholder

Search the code for `TODO`, `PLACEHOLDER` and `⚠️` to find each one.

- **Products and prices** (`lib/products.ts`): sample catalog. The old GoDaddy shop listed no products, so names and prices are guesses based on the business's social posts. Product images are drawn tiles until real photos exist.
- **Square checkout** (`lib/square.ts`, `app/api/checkout/route.ts`): fully wired to Square's Payment Links API but switched off. With no keys set, "Check out" shows an "opening soon" notice. To turn it on, add `SQUARE_ACCESS_TOKEN`, `SQUARE_LOCATION_ID`, and `SQUARE_ENVIRONMENT` (`sandbox` first, then `production`) in Vercel → Project → Settings → Environment Variables. See `.env.example`.
- **Newsletter and contact forms**: show a thank-you message but don't send anywhere yet. Connect an email service once the client chooses one.
- **Event dates** (`lib/places.ts`): example events from Facebook, dates TBA.
- **Photos** (`lib/images.ts`): still loaded from the old GoDaddy site. Before cancelling GoDaddy, run `npm run fetch-images` and set `USE_LOCAL = true`.
- **Allergen statement** on product pages: needs the client's real wording.

## Deploying to Vercel

Import the GitHub repo in Vercel (framework preset: Next.js, no extra settings). Set `NEXT_PUBLIC_SITE_URL` to the final domain. Then point `preppereats.com` at Vercel and drop the redirect to preppereatsllc.com.
