# About this site

Notes for the next agent. What the site is for, anything the owner asked for that isn't obvious from the pages, and any interactive part with its tag and the page it is on. Keep it short. Rules that hold for every Carapace site are in `AGENTS.md`, not here.

- This is a trial site for evaluating Carapace. Moonglide Roller Arena is made up, and so are its events, prices, phone number, email and hours. A notice on every page says so.
- The look is a 1970s roller disco: Shrikhand headings, five stripes (`--stripe-1` to `--stripe-5` in `theme.css`), sun rays, arches and crooked posters. By day it is cream and burnt orange, by night plum and gold.
- The week is a collection, `content/events/`, one file a night. `order` is the day, 1 for Monday to 7 for Sunday. `lineup` needs all seven.
- Two blocks of the site's own, in `src/blocks.mjs`, each with a small script. `lineup` moves tonight's event to the front, by the visitor's clock (home and `/events/`). `disco` is the mirror ball and its button (home). Its lights drift, never flash, and stop by themselves.
- `/groove/` is a quiz and `/parties/` a price calculator, both made with Carapace's own `input`, `calc` and `visible`.
- `src/assets/share/` holds the picture a shared link shows, one a page, named after the page with `-` for `/`. The headline, and an event's time and price, are drawn in, so replace the picture when those words change. `Site.astro` picks it. An event's `image` is only its card's photo.
- Photos are from Wikimedia Commons. Add or swap one, and update `/credits/` in the same change: most licences ask for the credit.
- `url` in `content/site.json` is the free Cloudflare address. Change it when the site gets a domain of its own.
