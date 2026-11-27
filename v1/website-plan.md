# Hove Actually: website plan (prototype v1)

## Brief in one paragraph

Hove Actually is a small Hove estate agency (sales only). Sellers matter most: the agency lost a listing to a bigger firm whose website looked more established. The site must show personal service ("one agent from first coffee to completion"), make a valuation request easy, and let buyers contact the responsible agent directly. Feel: calm and modern like a hotel website, personal, works beautifully on a phone. The orange of the logo stays.

Rules from the client: never show commission, never show house numbers, no lettings, no invented reviews or statistics.

## Design direction

- Warm, airy off-white pages with generous space and a refined serif for headings (Newsreader) with a clean sans for body text (DM Sans).
- Logo colours as small details only: orange is the brand colour, burgundy tints the darks, and the yellow and blue houses appear as small touches (the three-house mark, stat bars, step numbers, underline on hover).
- Hero avoids the default text-left, image-right split: big type, one button, and a row of street-level Hove photos below.
- Motion is CSS only and subtle: fade-up on load and on scroll, calm image zoom on hover, card lift, arrow nudge, tri-colour underline. Reduced-motion settings are respected.

## Sitemap

1. Home (built)
2. Property single template (built), one design for all listings
3. Later: Properties archive, Team, Journal archive and article template, thank-you page. Valuation and contact live as sections.

## Home page

1. Header: logo, Buy, Sell, Team, Journal, phone, "Free valuation" (inside the menu on mobile)
2. Hero: "The agent who knows your street", one main button "Request a free valuation", photo strip
3. Proof strip: 9 years, 4 agents, 1 agent per client, 8 homes for sale
4. How we work: office photo, three steps, main CTA repeated
5. Valuation: two fields (street, email), validation and a confirmation state
6. Homes for sale: six cards including Under offer and Sold states
7. Neighbourhoods: eight area cards with the agent for each
8. The team: four agents as rows with call, WhatsApp and email
9. Journal: the three real article titles with placeholder excerpts
10. Closing CTA and footer

## Property single template

1. Breadcrumb, status, title, streets (no house number), price
2. Gallery of five photos
3. Key facts bar
4. About this home, at a glance, living in the neighbourhood
5. Sticky agent card: call (main action), WhatsApp, email. On mobile it becomes a bottom bar.
6. "Own a home nearby?" seller prompt (secondary outline button)
7. More homes

## Build notes

- CSS: LWPR framework. Type scale ratios: mobile 1.2, desktop 1.333 (title-1 is 48px on mobile and 90px on desktop).
- Colours: brand-1 `#E5701B` (logo orange), brand-2 `#A84705` (readable orange text), burgundy-tinted darks, warm lights. Secondary blue `#2E9BDB`, accent yellow `#F7C531`, accent burgundy `#9A2236`, all from the logo.
- Primary buttons use dark text on orange, because white on the logo orange only reaches 3:1 contrast.
- Mobile: rows that invite exploring (photo strip, homes, neighbourhoods) scroll sideways with the next card peeking out.

## Placeholders to replace

- All listing photos, area photos and journal images are temporary Unsplash photos (see image-credits.md).
- Agent portraits are initials in coloured circles until real photos arrive.
- Property description and journal excerpts are placeholder text.
- Hero strip, listing and area photos load from Unsplash, so the pages need an internet connection to show them. The office photo, the two beach hut photos, the seagull photo and the logo are local files in the images folder.
