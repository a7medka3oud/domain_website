# NameVault — Premium Domain Marketplace

موقع marketplace احترافي لبيع وعرض أسماء الدومينات بشكل premium، مبني بالكامل بـ **Vue 3 + TypeScript + Vite**.

A premium domain marketplace — not a generic listing site. Every domain reads like a brand asset: NameScore, brand tone, taglines, and a logo direction, not just a price tag.

---

## Tech Stack

| Tool | Use |
|---|---|
| **Vue 3** (`<script setup>`) | Component framework |
| **TypeScript** | Type safety across data, store, and components |
| **Vite** | Dev server + build tool |
| **Vue Router 4** | 7 routes, lazy-loaded per page |
| **Pinia** | Global state — search, filters, sort, compare list |
| **Tailwind CSS** | Design system (colors, type scale, spacing) |
| **GSAP** | Hero entrance animation, domain name reveal |
| **VueUse** | `useDebounceFn`, `watchDebounced`, `useWindowScroll` |

---

## Getting Started

\`\`\`bash
npm install
npm run dev        # http://localhost:5173
\`\`\`

\`\`\`bash
npm run build       # type-checks then builds to dist/
npm run preview     # serve the production build locally
\`\`\`

**Requires Node 18+.**

---

## Project Structure

\`\`\`
src/
  assets/                  # static images
  components/
    common/                 # AppHeader, AppFooter, FAQAccordion
    marketplace/             # DomainCard, DomainSearchBar, FilterChips,
                              # CollectionGrid, TrustBadgeRow
    domain-detail/           # (reserved — detail page currently
                              # composes its sections inline)
  composables/
    useSort.ts               # sort metadata + pure sortDomains() comparator
    useDomainFilters.ts      # URL query-param sync + debounced search
  data/
    domains.ts                # 12 sample domains, full brand copy each
    collections.ts            # 6 curated collections
    faq.ts                    # FAQ entries by category
  pages/
    Home.vue                  # hero, featured domains, philosophy, collections, CTA
    Browse.vue                 # full grid + filters + sort
    DomainDetail.vue            # single domain — brand analysis + mockup
    Collections.vue             # all collections, anchor-linked
    Sell.vue                    # seller submission form
    HowItWorks.vue               # 5-step process + transfer details
    FAQ.vue                      # accordion FAQ, category sidebar
  router/index.ts             # route definitions, scroll behavior
  stores/domainsStore.ts      # Pinia: search/filter/sort state
  styles/globals.css          # design tokens, Tailwind layer components
\`\`\`

---

## Design System

Colors, type, and spacing all live in \`tailwind.config.js\` and \`src/styles/globals.css\` — change a token once, it updates everywhere.

\`\`\`
Midnight Navy   #07111F   background
Deep Blue       #0E1B2E   cards
Ice White       #EAF0F6   primary text
Slate Gray      #7C8A96   secondary text
Accent Cyan     #4DE1FF   interactive, search, scores
Accent Gold     #D6B25E   premium-only accents (badges, premium prices)
\`\`\`

**Type:** Space Grotesk (headings) / Manrope (body) — loaded via Google Fonts in \`index.html\`.

**Rule the whole site follows:** gold is reserved for premium-tier signals only (premium badge, premium price, "One-Word" badge). Cyan is the default interactive/accent color everywhere else. Don't mix them on the same element.

---

## How the data flows

1. \`src/data/domains.ts\` is the single source of truth — 12 domains, each with \`whyItWorks\`, \`bestFor\`, \`brandIdeas\`, \`potentialTaglines\`, \`logoStyle\`, \`nameScore\`, etc.
2. \`stores/domainsStore.ts\` (Pinia) holds the *current view* of that data — search query, active category/tags/sort, and a \`filteredDomains\` computed that combines them all.
3. \`composables/useSort.ts\` owns the actual sort comparator (\`sortDomains\`) and the list of sort options shown in the UI — the store imports it rather than duplicating the switch-statement.
4. \`composables/useDomainFilters.ts\` mirrors the store's filter state into the URL query string (debounced), so a filtered Browse view (e.g. \`/browse?category=Fintech&sort=score\`) is shareable and survives a refresh.

**To add a 13th domain:** add one object to the \`domains\` array in \`src/data/domains.ts\`. It will automatically appear in Browse, in any Collection that references its \`id\`, and be searchable — no other file needs to change.

**To add a new sort mode:** add one entry to \`sortOptions\` and one \`case\` to \`sortDomains\` in \`composables/useSort.ts\`. \`FilterChips.vue\` and the store both pick it up automatically.

---

## Notable implementation details

- **Adaptive hero type size** (\`DomainDetail.vue\`): the big domain-name heading scales its \`font-size\` based on \`domain.name.length\` — short names like *Zeyt* get the full dramatic treatment, long names like *EgyptFintech* automatically step down so the name never collides with its \`.tld\`.
- **NameScore bar**: renders at its real width immediately (not hidden until hover) so a person scanning the grid can compare quality at a glance; hover just brightens it slightly.
- **Price shimmer**: the \`.shimmer-text\` utility (animated gold gradient) is applied only to premium-domain prices, per the original brief's animation spec.
- **Debounced search**: typing updates a local ref immediately (so the input feels instant) but only commits to the Pinia store — and therefore re-filters the grid — after a short pause, via VueUse's \`useDebounceFn\`.

---

## Replacing the sample data with real domains

Everything is static/mock data — there's no backend. To go live you'd typically:

1. Replace \`src/data/domains.ts\` / \`collections.ts\` with calls to your own API (e.g. inside \`onMounted\` in \`Browse.vue\`, or as a Pinia action that fetches and populates \`domains.value\`).
2. Wire \`Sell.vue\`'s \`submit()\` function to a real endpoint instead of the \`alert()\` placeholder.
3. Wire the newsletter form in \`Home.vue\` (\`subscribe()\`) to an email provider.
4. "Buy Now" / "Make an Offer" buttons in \`DomainDetail.vue\` are currently static — connect them to your checkout/escrow flow.

---

## Browser support note

Icons in this build use plain Unicode glyphs (◈ ◉ ▣ ⬡) rather than an icon font/SVG library, kept deliberately within well-supported Unicode ranges (Geometric Shapes, Misc Symbols & Arrows) so they render consistently across modern browsers without an extra dependency.
