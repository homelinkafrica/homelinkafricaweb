# HomeLink Africa website

The marketing site for the HomeLink Africa product suite, built with Next.js 16, Tailwind CSS v4 and TypeScript. Every page is statically generated, and fonts are self-hosted through Fontsource.

## Run it locally

```bash
yarn install
yarn dev      # http://localhost:3000
yarn build    # production build
```

## Pages

| Route | What's on it |
| --- | --- |
| `/` | Hero, the suite map, live products, audiences, principles |
| `/products` | The whole suite, grouped by status (live, in development, roadmap) |
| `/products/[slug]` | One page per product, generated from `src/content/products.ts` |
| `/solutions/[slug]` | Landlords, property managers, tenants, from `src/content/audiences.ts` |
| `/pricing`, `/about`, `/contact` | Plans, story and roadmap, and a contact form that opens WhatsApp |

## Editing content

- **Contact details and price:** `src/lib/site.ts`. Fill in `whatsappNumber`, `email` and `url` before going live.
- **Products:** `src/content/products.ts`. To add a product, add an entry, then pick its `stage` and `status` (`live`, `building` or `planned`). The navigation, footer, product pages, suite map and sitemap update on their own. Moving a product from `planned` to `live` updates its badge everywhere.
- **Audiences:** `src/content/audiences.ts`.
- **Product illustrations:** `src/components/mockups.tsx`. These are HTML, not images, so you edit them like any other component.
- **Colours and fonts:** the `@theme` block in `src/app/globals.css`.

## Deploy

- **Vercel:** import the repo and add your domain. The Hobby plan is enough.
- **Your own VPS:** run `yarn build && yarn start` behind Nginx or PM2.
