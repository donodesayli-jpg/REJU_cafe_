# Project memory

## Product intent & audience

- Single-page site for "REJU CAFE", a plant-filled cafe in Nagpur serving rice bowls in woven baskets and a grill-and-share menu.
- Audience: locals seeking a slow, relaxed lunch spot; site should feel hand-made, not templated.
- Ten sections in order: Sticky nav, full-screen Hero, marquee 1, Intro, tabbed/two-column Menu, marquee 2, Story (with coral pull-quote), Gallery bento grid, Visit Us + reservation form, Footer.
- Photos come from direct Pexels image URLs (images.pexels.com): plants-and-lamps interior, rice bowls in baskets, grill platter with ribs/fries, coffee on wooden table, food flat lay. Reused with different crops (object-position) for the 6-tile gallery. Every `<img>` has an onError fallback showing a solid #1F4D3A block.
- Reservation form is client-side only (thank-you message on submit); no backend.
- Explicitly no maps, map icons/placeholders, emojis, or extra libraries beyond `aos`.

## Brand personality & voice

- Warm, unhurried, personal, lightly playful (e.g. "closed Tuesdays, we sleep too!", "Made with a lot of chai.").
- Menu items/prices are user-supplied; treat dish names and prices as fixed. Prices in Rs.

## Visual design & UX direction

- Palette: cream #FBF6EC bg, near-black #1E1A16 text, forest green #1F4D3A, marigold #F4B63F, coral #E4572E (accent only). No gradients, no emojis.
- Fonts: Fraunces (headings), DM Sans (body), via Google Fonts.
- Hero: full-screen interior photo with dark overlay; headline "Rice, fire and a lot of plants."; subline "A little cafe in Nagpur where lunch takes its time."; buttons "See the menu", "Book a table".
- Sticky nav (logo "REJU", links: Menu, Story, Gallery, Visit), mobile hamburger, smooth scrolling.
- AOS scroll animations (duration 800, once) with fade-up/left/right/zoom-in and staggered delays; respect prefers-reduced-motion.
- Two pure-CSS infinite marquees (duplicated content, pause on hover): forest-green strip (cream text) rightward default, marigold strip (dark text) opposite direction.
- Thin 1px borders, no heavy shadows; one photo tilted 2deg; left-aligned, slightly uneven layout; max-w-6xl, compact py-14 spacing, no empty areas.
- Menu styled like printed cards: name, description, dotted line, price; photo beside the two-column lists.
- Gallery: 6-tile bento grid with hover zoom.

## Decisions, constraints & rationale

- Vite + React + Tailwind + lucide-react + `aos` (import "aos/dist/aos.css", AOS.init({duration:800, once:true})); `@/` path alias (global instructions live in `.bolt/prompt`).
- Replaced earlier map approach entirely: no map embed, no API key, no map icons — per user constraint.
- Full menu data captured: Bowls (Basket 280, Crispy Chicken 340, Red Rice Veg 300, Egg and Greens 260), Grill and Share (Reju Platter 690, Sticky Ribs 420, Smoky Wings 320, Loaded Fries 220), Drinks (Orange Mint Cooler 140, Filter Coffee 110, Cold Brew 170, Masala Chai 80), Sweets (Banana Fritters 160, Brownie 180).
- Story copy: "REJU started with two friends, a borrowed grill and a long argument about what a good lunch should be." plus large coral pull-quote.
- Intro facts: 4 bowls / 11 to 11 daily / 1 secret chilli.
- Footer: dark green, big "REJU CAFE", nav links, "Made with a lot of chai."
- Build must pass without errors; show finished site only; user prefers concise, low-token responses.

## Open questions & assumptions

- Exact shop address and phone number still placeholders ("[shop no, locality], Nagpur"); phone pending from user.
- No backend/booking system assumed beyond the client-side form.
- Pexels URLs are hotlinked; if any fail, the onError fallback shows a solid green block — could later swap to local `/public/images/` copies.