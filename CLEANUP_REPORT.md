# Site Cleanup Audit

Audit only — nothing has been moved or deleted. Branch: `cleanup-unused-files`.

**Scope:** every `.html` page (44) and every image/media file (jpg/jpeg/png/webp/gif/svg/mp4/pdf — 158), checked against every `.html`, `.css`, `.js`, `.xml`, `.txt`, `.json` and `.md` file in the repo (59 text files searched), for a literal reference to the filename anywhere — `href`, `src`, `url()`, inline `style="background-image"`, meta tags (`og:image`, `twitter:image`, canonical, favicons), `sitemap.xml`, `robots.txt`, and JS. No `vercel.json`/`netlify.toml`/`_redirects`/manifest file exists in this repo. `nav.js` and `ga4-events.js` were checked by hand too — neither builds filenames dynamically (no template-string paths), so a basename search should catch everything a page can actually load.

## Summary

- **USED:** 105 files (35 pages, 70 images/media) — a live reference found.
- **UNUSED:** 65 files, all images/media — no reference found anywhere, and not in a protected category. **Total size: 73.2 MB.**
- **UNSURE:** 16 files — flagged below, not recommended for deletion without your call.
- **Excluded from the audit entirely, per your instructions** (never flagged as unused even though some technically have no in-repo reference): the `brand/` folder (4 files), `privacy.html`, the whole `favicon/` folder (7 files), and four legacy favicon-pattern files outside that folder (`favicon-dark.png`, `images/apple-touch-icon.png`, `images/favicon-16.png`, `images/favicon-32.png`, `images/favicon.png`) — 16 files total.

A few things worth knowing before you approve anything:

- **`google7eb3942a87cd5b62.html`** is a Google Search Console verification file. It's never linked from anywhere on purpose — Google fetches it directly. Keep it.
- **5 pages are already redirect stubs**, not orphans: `on-demand.html`, `aethera.html`, `blog-old.html`, `class-schedule.html`, and `private-sessions.html` all meta-refresh/JS-redirect to a live URL. Nothing links to them internally by design — they exist to catch old bookmarks, backlinks and search results. I've left these out of the UNUSED table; they're doing their job.
- **`archive/class-schedule.html` and `archive/private-sessions.html`** are the original full pages that those two redirects replaced, kept for reference and already not linked from the live site. Your call whether "unused" should include them.
- **`post-template.html`** is a blank scaffold for writing new blog posts (placeholder "EDIT:" text), not a real page.
- Three images that match your "social share images" rule but aren't currently wired to any page's `og:image`/`twitter:image` tag — `images/og-minimal.jpg`, `images/og-espresso.jpg`, `images/og-instagram.jpg` — I've left out of UNUSED per your instruction, flagged in UNSURE instead.
- `images/popup.jpg` — you told me earlier this is staged for an upcoming feature, so it's listed in UNSURE, not UNUSED.
- `official-headshot-for-email.png`, `official-logo-for-email-sig.png`, and `ugc-cadence.mp4` have no in-repo reference but look like assets meant for use outside the website (email signature, a planned video feature) — can't confirm from the repo alone.

---

## UNUSED — no reference found, 73.2 MB total

| File | Size | Last commit |
|---|---|---|
| images/8-limb-pose.jpg | 1.1 MB | 2026-11-20 |
| images/FuturesFoundation-FiscalSponsor-ZelleQRCode.jpg | 157 KB | 2025-12-01 |
| images/USDC.jpg | 22 KB | 2025-10-22 |
| images/aug19-greenyogi-flyer-default.jpg | 91 KB | 2025-11-11 |
| images/card-cta-default.jpg | 2.2 MB | 2025-11-07 |
| images/card-journal-default.jpg | 170 KB | 2025-09-21 |
| images/card-journal-hover.jpg | 253 KB | 2025-09-30 |
| images/card-mindshift-hover.jpg | 2.2 MB | 2026-06-20 |
| images/card-oneonone-default.jpg | 346 KB | 2025-11-29 |
| images/card-retreats-default-old.jpg | 117 KB | 2026-06-20 |
| images/card-retreats-default.jpg | 2.8 MB | 2026-06-20 |
| images/card-retreats-hover.jpg | 103 KB | 2026-05-24 |
| images/card-wellness-default.jpg | 468 KB | 2025-10-22 |
| images/card-wellness-hover.jpg | 1.6 MB | 2025-10-22 |
| images/connect-lisa-flipped.jpg | 1.3 MB | 2026-01-20 |
| images/corporate-backup.jpg | 106 KB | 2025-10-20 |
| images/costa-rica-beach.jpg | 140 KB | 2026-04-02 |
| images/costa-rica-ocean.jpg | 380 KB | 2026-04-02 |
| images/donate.jpg | 607 KB | 2025-11-21 |
| images/donate.pdf | 196 KB | 2025-11-21 |
| images/founder-gallery/personal-1.jpg | 118 KB | 2026-05-25 |
| images/founder-gallery/personal-3.jpg | 113 KB | 2026-05-25 |
| images/founder-gallery/personal-5.jpg | 155 KB | 2026-05-25 |
| images/founder-gallery/personal-6.jpg | 117 KB | 2026-05-25 |
| images/founder.jpg | 3.2 MB | 2025-10-21 |
| images/greenyogi-logo-notext.jpg | 797 KB | 2026-08-16 |
| images/grinnell-logo.jpg | 11 KB | 2026-09-04 |
| images/icons/doc.svg | 0 KB | 2025-12-09 |
| images/icons/github.svg | 2 KB | 2025-12-09 |
| images/icons/tiktok.svg | 5 KB | 2025-12-09 |
| images/ig/ig8.jpg | 99 KB | 2026-05-25 |
| images/ig/ig9.jpg | 141 KB | 2026-05-25 |
| images/ig/ig10.jpg | 94 KB | 2026-05-26 |
| images/instructor-lisa.jpg | 827 KB | 2026-04-02 |
| images/instructor-sandra.jpg | 1.5 MB | 2026-04-02 |
| images/instructor-sara.jpg | 1.8 MB | 2026-04-02 |
| images/lift-0.jpg | 1.3 MB | 2026-01-20 |
| images/lull-0.jpg | 1.2 MB | 2026-01-20 |
| images/mountain-sunrise-one.jpg | 2.6 MB | 2026-06-20 |
| images/oneonone-hero-2.jpg | 381 KB | 2026-10-19 |
| images/oneonone-hero-card-0.jpg | 262 KB | 2026-11-20 |
| images/oneonone-hero-card.jpg | 849 KB | 2026-11-20 |
| images/preview-1.jpg | 1.6 MB | 2025-11-10 |
| images/preview.jpg | 1.5 MB | 2025-11-10 |
| images/science/mtc-makeup.jpg | 1.2 MB | 2026-10-19 |
| images/science/mtc-science.jpg | 30 KB | 2026-10-19 |
| images/science/mtc1.jpg | 3.2 MB | 2026-10-19 |
| images/science/mtc10.jpg | 892 KB | 2026-10-19 |
| images/science/mtc11.jpg | 344 KB | 2026-10-19 |
| images/science/mtc12.jpg | 2.8 MB | 2026-10-19 |
| images/science/mtc14.jpg | 1.9 MB | 2026-10-19 |
| images/science/mtc2.jpg | 3.4 MB | 2026-10-19 |
| images/science/mtc3.jpg | 217 KB | 2026-10-19 |
| images/science/mtc4.jpg | 2.3 MB | 2026-10-19 |
| images/science/mtc5.jpg | 5.5 MB | 2026-10-19 |
| images/science/mtc6.jpg | 1.2 MB | 2026-10-19 |
| images/science/mtc7.jpg | 2.4 MB | 2026-10-19 |
| images/science/mtc8.jpg | 1.5 MB | 2026-10-19 |
| images/science/mtc9.jpg | 2.4 MB | 2026-10-19 |
| images/sept19-greenyogi-flyer-default.jpg | 92 KB | 2025-11-11 |
| images/teach.jpg | 2.0 MB | 2026-03-15 |
| images/teaching.jpg | 354 KB | 2026-10-20 |
| images/yoga-crow.jpg | 361 KB | 2026-10-19 |
| images/yoga-ondemand-hero-default.jpg | 3.5 MB | 2026-11-20 |
| images/yoga-oneonone-hero.jpg | 4.9 MB | 2026-11-20 |

No pages came up genuinely unused — every orphaned page already has a redirect stub (see UNSURE) or is one.

Notable groups here: the `card-*-default/hover.jpg` set (8 files) looks like an old homepage card grid replaced by the current `#explore-cards` carousel; the whole `images/science/` folder (14 files, ~30 MB) and `instructor-*.jpg`/`founder.jpg`/`teach.jpg`/`teaching.jpg` look like an earlier homepage layout; `USDC.jpg` and the Zelle QR code image look superseded by `images/zelle.jpg` (which giveback.html and login.html do use); `preview.jpg`/`preview-1.jpg` and `donate.jpg`/`donate.pdf` have no page referencing them at all.

---

## UNSURE — 16 files, don't delete without your say-so

| File | Why it's unsure |
|---|---|
| google7eb3942a87cd5b62.html | Google Search Console verification file — fetched directly by Google, never linked. Keep. |
| aethera.html | Already a redirect stub → aetherayoga.com/bali.html. Not linked internally by design. |
| blog-old.html | Already a redirect stub → blog.html. Not linked internally by design. |
| class-schedule.html | Already a redirect stub (root) → book.yogawithlisarose.com. |
| private-sessions.html | Already a redirect stub (root) → book.yogawithlisarose.com. |
| on-demand.html | Already a redirect stub → classes.yogawithlisarose.com/library. |
| archive/class-schedule.html | Original full page before it was archived; kept for reference, not linked live. |
| archive/private-sessions.html | Original full page before it was archived; kept for reference, not linked live. |
| post-template.html | Blank authoring scaffold for future blog posts, not a real page. |
| images/popup.jpg | You told me this is staged for an upcoming feature, not yet wired up. |
| images/og-instagram.jpg | Matches your "social share image" naming, not currently wired to any page's og:image. |
| images/og-minimal.jpg | Same — unused og:image draft, protected per your rule. |
| images/og-espresso.jpg | Same — unused og:image draft, protected per your rule. |
| official-headshot-for-email.png | No in-repo reference; looks like an email-signature asset used outside the site. |
| official-logo-for-email-sig.png | Same — looks like an email-signature asset used outside the site. |
| ugc-cadence.mp4 | No in-repo reference; name suggests a planned content feature, can't confirm. |

---

## USED — 105 files

### Pages (35)
| File | Referenced in |
|---|---|
| about-lisa-eshun-wilson.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +34 more |
| accessibility.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +34 more |
| ai-yoga-instructor-personalized-wellness.html | blog.html, sitemap.xml, MEMBERSTACK_AUDIT.md |
| bali-yoga-retreat-women-30s.html | sitemap.xml, MEMBERSTACK_AUDIT.md |
| blog.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +35 more |
| corporate-packages.html | corporate-wellness.html, links.html, sitemap.xml |
| corporate-wellness.html | giveback.html, bali-yoga-retreat-women-30s.html, accessibility.html, +34 more |
| create-account.html | login.html, robots.txt, MEMBERSTACK_AUDIT.md |
| data-protection.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +34 more |
| enduserlicenseagreement.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +34 more |
| free-members.html | MEMBERSTACK_AUDIT.md |
| giveback.html | sitemap.xml, MEMBERSTACK_AUDIT.md |
| index.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +36 more |
| links.html | sitemap.xml |
| login.html | corporate-wellness.html, welcome.html, membership.html, +5 more |
| membership.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +36 more |
| mindshift-ai.html | sitemap.xml, ga4-events.js |
| philosophy.html | links.html, sitemap.xml, about-lisa-eshun-wilson.html |
| plant-based-diet-period-pain.html | blog.html, sitemap.xml |
| premium.html | MEMBERSTACK_AUDIT.md |
| privacy.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +34 more |
| signin.html | login.html, create-account.html, robots.txt, +1 more |
| signup.html | waiver.html, robots.txt, ga4-events.js, +1 more |
| student-wellness.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +33 more |
| submit-review.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +34 more |
| terms.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +34 more |
| vinyasa-yoga-berkeley-beginners-first-class.html | blog.html, sitemap.xml, MEMBERSTACK_AUDIT.md |
| waitlist.html | index.html, sitemap.xml, MEMBERSTACK_AUDIT.md, +1 more |
| waiver.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +34 more |
| welcome.html | MEMBERSTACK_AUDIT.md |
| wellness.html | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +34 more |
| yoga-for-burnt-out-women-over-30.html | blog.html, sitemap.xml, MEMBERSTACK_AUDIT.md |
| yoga-perimenopause-movement-hormones.html | blog.html, sitemap.xml |
| yoga-workplace-stress-resilience.html | blog.html, sitemap.xml |
| yoga.html | MEMBERSTACK_AUDIT.md |

### Images / media (70)
| File | Referenced in |
|---|---|
| favicon-light.png | yoga-workplace-stress-resilience.html, yoga-perimenopause-movement-hormones.html, ai-yoga-instructor-personalized-wellness.html, +5 more |
| favicon/favicon-dark-16.png | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +40 more |
| favicon/favicon-dark-180.png | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +40 more |
| favicon/favicon-dark-32.png | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +40 more |
| favicon/favicon-light-16.png | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +40 more |
| favicon/favicon-light-32.png | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +40 more |
| green-instagram.png | links.html |
| green-tiktok.png | links.html |
| green-x_twitter.png | links.html |
| green-youtube.png | links.html |
| images/1-classpack.jpg | archive/private-sessions.html |
| images/3-classpack.jpg | archive/private-sessions.html |
| images/5-classpack.jpg | archive/private-sessions.html |
| images/adamah-logo.jpg | index.html |
| images/ai-instructor-cover.JPG | ai-yoga-instructor-personalized-wellness.html |
| images/bali-retreat.jpg | index.html, links.html |
| images/bali-yoga-retreat-women.JPG | bali-yoga-retreat-women-30s.html |
| images/blog-ai-yoga.jpg | blog.html |
| images/blog-burnout-women.jpg | blog.html |
| images/blog-perimenopause.jpg | blog.html, yoga-perimenopause-movement-hormones.html |
| images/blog-vinyasa-beginners.jpg | blog.html |
| images/blog-workplace-stress.jpg | yoga-workplace-stress-resilience.html, blog.html |
| images/burnout-cover.JPG | yoga-for-burnt-out-women-over-30.html |
| images/card-mindshift-default.jpg | index.html |
| images/connect-lisa.jpg | index.html, about-lisa-eshun-wilson.html |
| images/corporate-band.jpg | corporate-wellness.html |
| images/corporate-hero.jpg | corporate-wellness.html, index.html, corporate-packages.html |
| images/corporate-staff.jpg | corporate-wellness.html |
| images/crypto.jpg | login.html |
| images/founder-banner.jpg | index.html |
| images/founder-gallery/personal-2.jpg | index.html |
| images/greenyogi-logo.jpg | index.html |
| images/icons/calendar.svg | index.html, welcome.html, premium.html |
| images/icons/email.svg | index.html, welcome.html, premium.html |
| images/icons/instagram.svg | index.html, welcome.html, premium.html |
| images/icons/music.svg | welcome.html, premium.html |
| images/icons/whatsapp.svg | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +33 more |
| images/icons/x-twitter.svg | welcome.html, premium.html |
| images/icons/youtube.svg | index.html, welcome.html, premium.html |
| images/ig/ig1.jpg | index.html |
| images/ig/ig2.jpg | index.html |
| images/ig/ig3.jpg | index.html |
| images/ig/ig4.jpg | index.html |
| images/ig/ig5.jpg | index.html |
| images/ig/ig6.jpg | index.html |
| images/ig/ig7.jpg | index.html |
| images/lean.jpg | blog.html, index.html, plant-based-diet-period-pain.html, +1 more |
| images/legacy.jpg | wellness.html |
| images/levelup.jpg | welcome.html, premium.html |
| images/lift.jpg | welcome.html, premium.html |
| images/lisa-rose-backbend-retreat.jpg | links.html, philosophy.html |
| images/lisa-rose-breathwork-retreat.jpg | about-lisa-eshun-wilson.html |
| images/lisa-rose-san-francisco-yoga-hero.jpg | index.html, waiver.html, submit-review.html, +6 more |
| images/logo-mark.svg | corporate-wellness.html, giveback.html, bali-yoga-retreat-women-30s.html, +28 more |
| images/lull.jpg | welcome.html, premium.html |
| images/lustre.jpg | wellness.html |
| images/og-brand-share.jpg | index.html |
| images/og-linen.jpg | accessibility.html, blog.html, terms.html, +8 more |
| images/oneonone-band.jpg | archive/private-sessions.html |
| images/oneonone-hero-1.jpg | archive/private-sessions.html, archive/class-schedule.html |
| images/student-grad.jpg | corporate-wellness.html, student-wellness.html |
| images/teaching-banner-flipped.jpg | index.html |
| images/vinyasa-yoga-berkeley-cover.png | vinyasa-yoga-berkeley-beginners-first-class.html |
| images/wellness-hero.jpg | index.html, welcome.html, wellness.html, +1 more |
| images/yoga-inperson-1.jpg | free-members.html, archive/class-schedule.html |
| images/yoga-inperson.jpg | accessibility.html, terms.html, enduserlicenseagreement.html, +2 more |
| images/yoga-ondemand.jpg | index.html, welcome.html, premium.html, +1 more |
| images/yogaforkids-banner.jpg | giveback.html |
| images/yogaforkids.jpg | giveback.html |
| images/zelle.jpg | giveback.html, login.html |

---

## Excluded (never evaluated for removal, per your rule 5)

brand/Yoga_with_Lisa_Rose_Brand_Kit_v0.6.pdf, brand/old-versions/Yoga_with_Lisa_Rose_Brand_Kit_v0.4.pdf, brand/logo-mark.svg, brand/logo-tile-watercolor.png, privacy.html, favicon/favicon-dark-192.png, favicon/favicon-dark-48.png, favicon/favicon-dark-512.png, favicon/favicon-light-180.png, favicon/favicon-light-192.png, favicon/favicon-light-48.png, favicon/favicon-light-512.png, favicon-dark.png, images/apple-touch-icon.png, images/favicon-16.png, images/favicon-32.png, images/favicon.png
