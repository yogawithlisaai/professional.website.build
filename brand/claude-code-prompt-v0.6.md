# Prompt for Claude Code: redo yogawithlisarose.com in the Yoga with Lisa Rose brand

Before you paste: download the "YWLR Branding" Google Drive folder and put its files in a folder called brand/ at the top of the website repo. Then open Claude Code in the repo and paste everything below the line.

---

I'm redoing my website, yogawithlisarose.com, to match my new brand kit. The brand materials are in my Google Drive folder "YWLR Branding" (https://drive.google.com/drive/folders/1o5JYqB3O8L2yrxgADofkjfAkJ0P5t3xt) and I've copied them into the brand/ folder in this repo:

- brand/Yoga_with_Lisa_Rose_Brand_Kit_v0.6.pdf: the brand kit. It is the source of truth for colors, type, logo, voice and copy.
- brand/brand-tokens.css: colors, fonts, sizes, radii and button styles as CSS variables.
- brand/logo-mark.svg: the flat logo mark (two drops meeting at one point), for small sizes and the header.
- brand/logo-tile-watercolor.png: the watercolor logo on its espresso tile, for app icons and social share images.

Please do this:

1. **Read first.** Read the brand kit PDF and brand-tokens.css, then look through this repo and tell me in a few lines how the site is built (framework, where styles live, which pages exist) before you change anything.

2. **Design tokens.** Copy brand-tokens.css into the site's styles and load it on every page. Replace every hard-coded color, font family and border radius with the matching variable. Fonts are Space Grotesk and IBM Plex Mono, loaded free from Google Fonts; remove any other web fonts.

3. **Logo and icons.** Put logo-mark.svg beside the wordmark "yoga with lisa rose" (lowercase, Space Grotesk 300, letter-spacing 0.18em) in the header. Generate favicons from logo-mark.svg at 16, 32 and 48 px, plus a 180 px apple-touch icon and a 512 px icon from logo-tile-watercolor.png. Use logo-tile-watercolor.png in the Open Graph / social share image.

4. **Look and feel**, following pages 2 and 3 of the kit:
   - Paper (#F8F4EF) background, espresso text, sand cards with 14px rounded corners.
   - Lowercase headlines in Space Grotesk 300; body copy in sentence case.
   - Small IBM Plex Mono labels with numbered sections, like "01 · welcome", "02 · classes".
   - One large photo per section, full width or in a soft arch. Replace photo grids.
   - Wild rose pink (--wild-rose) only for membership and community moments. Evergreen (--evergreen) for anything about retreats or Aethera.

5. **Copy.**
   - About page: add "the story" from page 1 of the kit, plus the welcome story from the front of the welcome card on page 3, starting "hello, beautiful."
   - Footer: "wild roses (n.) People who grow anywhere, from many roots, building a culture of their own and holding space for both their petals and their thorns. A resilient generation."
   - Legal line in the footer: "© 2027 Lisa Eshun-Wilson and Associates, LLC, dba Yoga with Lisa Rose." Replace any "Yoga with Lisa LLC" or "Yoga with Lisa Rose LLC" anywhere on the site.
   - Retreat pages: label them "Yoga with Lisa Rose × Aethera".
   - Greetings: "hello, beautiful." when writing to one person; "hello, beauties" when writing to a group (newsletter signups, community pages).
   - Never use em dashes in any copy you write or edit.

6. **Don't break anything.** Keep every page URL, booking and payment link, form, embed and analytics tag working exactly as it is. If something is unclear, ask me instead of guessing.

7. **Check your work.** Run the site locally. Screenshot the home, about, classes and retreat pages at desktop (1440px) and phone (390px) widths, look at each one, and fix anything that overflows, is hard to read or doesn't match the kit. Then give me a short list of every file you changed and anything you'd like me to decide.

Don't deploy until I've looked at the screenshots and said yes.
