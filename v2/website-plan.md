# Hove Actually, prototype v2 plan

Scope of this round: Home page and single property page only.

## Section order (Home)
1. Hero: full-screen masonry collage of Hove street scenes. Title "We know your streets", one line of copy, one quiet link "Browse homes for sale". Mobile shows 3 tiles under a shaded text area.
2. How we work: eyebrow and title on top, then image (with small stats, agent faces and "Meet the Team") beside the three steps.
3. Neighbourhoods: one-row carousel running off the right edge, each card shows "Your agent" with a face.
4. Homes for sale: six cards, status labels in the logo colours at 50%.
5. Latest news: 1 featured article and 4 smaller ones, labels Buying or Selling.
6. Free valuation: the one main call to action, image background with dark overlay, above the footer.
Footer: light.

## Decisions
- Primary button: black, white text, orange with black text on hover. Secondary: black text link with arrow, orange on hover, no underline.
- Type scale ratios 1.15 mobile and 1.27 desktop, tighter line heights (100 to 120% titles, 150% body).
- Team section removed; "Meet the Team" links to a future team.html. Nav no longer has a Team link.
- Agent portraits cropped to circles (images/agents), full portraits kept as *-full.jpg for the team page.

## Next
Team page, Neighbourhood pages, Sell page, Latest news archive and article template.

## Sitemap (all pages built in v2)
- index.html: Home
- properties.html: Homes for sale archive (filters by status, bedrooms and agent)
- property-single.html: Property template
- sell.html: Sell (reasons, how selling works, questions, free valuation form)
- team.html: Team (four agents with full portraits and direct contact)
- neighbourhoods.html: Neighbourhoods archive (12 areas, 3 per agent)
- neighbourhood-single.html: Neighbourhood template (Brunswick Town as example)
- news.html: Latest news archive (filter Buying or Selling)
- article-single.html: Article template
- contact.html: Contact (office, agents, message form)
- thank-you.html: Confirmation page after the contact form

Shared: one style.css, one script.js (forms, filters, carousel), same header and footer on every page.

## Placeholders
All article text, news titles and excerpts, agent bios, neighbourhood text and the extra listings (7 to 12) are placeholders. Dates are placeholders. The valuation form and contact form do not send anything yet.
