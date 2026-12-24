# Changelog, Margaret Karacho: Career Portfolio

## 2026-12-24 (Phase 3) · Lightbox cleanup, unified `@graph` schema and `llms.txt`

**Goal** — complete the Phase 3 polish from `SEO-AND-ARCHITECTURE.md`: prevent the empty lightbox image from requesting the homepage, consolidate homepage structured data and provide a plain-text site summary for language models.

### What changed
1. **Lightbox `<img>`** — removed the initial `src=""` from `#lightbox-img` in `index.html`; `script.js` sets `src` only when a gallery thumbnail opens the lightbox, so crawlers and browsers never request the homepage as an image.
2. **Homepage JSON-LD** — replaced the standalone `Person` block with one valid `@graph` containing `Person` (`#person`, real GitHub/LinkedIn `sameAs` profiles, `knowsAbout`), `ProfilePage` (`#webpage`, pointing to `#person`) and an `ItemList` of all six standalone project write-up URLs.
3. **`llms.txt`** — added a concise Markdown-style plain-text summary of Margaret Wanja Karacho's background, JKUAT BSc Electrical and Electronic Engineering studies, Technical Director role at RUGE LABS, AWS Certified Cloud Practitioner certification, and direct URLs to all six project pages and three lab notes.
4. **Cache stamps** — bumped CSS/JS references from `?v=2026-12-24c` to `?v=2026-12-24d` across the live HTML pages (the stale `portfolio-preview.html` snapshot was left untouched).
5. **Verification** — HTML nesting, JSON-LD parsing, internal links/assets, JavaScript syntax, sitemap and local HTTP serving all pass.

---

## 2026-12-24 · SEO and multi-page architecture: project write-ups, canonical metadata and 404

**Goal** — implement the `SEO-AND-ARCHITECTURE.md` blueprint: dedicated write-up pages for the Cooking Oil ATM and Kids Tracker, crawler-visible project links, consistent canonical metadata, a complete sitemap and a custom 404 page.

### What changed
1. **New project write-ups** — `projects/cooking-oil-atm.html` and `projects/kids-tracker.html` follow the `projects/malito-v1.html` layout, header, `<main id="main" class="wu">` and footer, with self-referencing canonicals and descriptions. The Oil ATM page shows all nine gallery photographs and covers the ESP32 peripherals (I²C LCD, debounced 4×4 keypad, RC522 RFID, interrupt-driven Hall-effect flow sensing), relay-switched pump and heater with flyback suppression, the KiCad isolated multi-rail 12 V / 5 V / 3.3 V supply, 1.00 L LCD calibration and the M-Pesa Daraja STK Push / C2B Cloudflare Workers bridge, with client IP kept private. The Kids Tracker page shows all twelve gallery photographs and covers the ESP32-S NMEA-0183 UART GPS, I²C OLED telemetry, three-second hold SOS, TP4056 LiPo USB-C charger and boost power chain, ADC voltage-divider calibration, hardware progression and privacy notes.
2. **`projects.js`** — `oil-atm` now uses `images/oil-atm/oil-atm-finished-machine.jpg` as its cover and links to `projects/cooking-oil-atm.html`; `kids-tracker` uses `images/kids-tracker/tracker-enclosure.jpg` and links to `projects/kids-tracker.html`.
3. **Homepage metadata** — fixed the broken JSON-LD `sameAs` profile URLs to the real GitHub and LinkedIn profiles; set the specified description and Open Graph description; replaced the malformed nested `<noscript>` with a single clean fallback inside the Featured Projects section linking every `projects/*.html` write-up.
4. **`sitemap.xml`** — lists the root with priority 1.0 and all six project pages with priority 0.8, all dated 2026-12-24.
5. **`404.html`** — root-relative stylesheet and script, standard topbar/footer, direct links back to `https://margaretkaracho.github.io/` and to every project write-up; marked `noindex`.
6. **Cache stamps** — bumped CSS/JS references from `?v=2026-12-15c` to `?v=2026-12-24c` in `index.html`, `404.html`, `photo-tuner.html`, the project pages and the new lab notes (the stale `portfolio-preview.html` snapshot was left untouched).

**Note:** `robots.txt` already matched the blueprint with the canonical sitemap URL and disallows for `/photo-tuner.html` and `/portfolio-preview.html`; `googlea9235fe77157c658.html` was left untouched. `portfolio-preview.html` remains the stale generated snapshot.

---

## 2026-12-24 (Phase 2) · Standalone lab notes, TechArticle schema, CLS and print polish

**Goal** — complete the second phase of the blueprint: standalone lab-note pages, structured data on every project and lab-note page, layout-shift safeguards and a recruiter-friendly print stylesheet.

### What changed
1. **New lab-note pages** — `lab-notes/dual-boot-workstation.html`, `lab-notes/first-arduino-kit.html` and `lab-notes/first-3d-print.html` follow the `projects/malito-v1.html` layout with self-canonical URLs and `TechArticle` JSON-LD. They expand the existing lab-note material on the Ubuntu/Windows dual-boot and GRUB recovery, the self-taught Arduino lessons, and the Simple Electrics 3D-print attempt, with no invented results.
2. **`projects.js`** — the Arduino, dual-boot and 3D-print lab-note cards now link to their dedicated `lab-notes/*.html` pages.
3. **Crawler fallback** — added a `<noscript>` list inside `index.html#lab-notes` linking all three lab-note pages; the Featured `<noscript>` already links the project write-ups.
4. **`sitemap.xml`** — added all three lab-note URLs with priority 0.7 and `lastmod` 2026-12-24 alongside the root, six project pages and existing namespace.
5. **Structured data** — added valid `TechArticle` JSON-LD blocks (`headline`, author, canonical `url`, `keywords`) to all six `projects/*.html` pages and all three `lab-notes/*.html` pages.
6. **Images and layout shift** — added intrinsic `width`/`height` to the affiliation certificate and Malito v2 flowchart images, lazy loading to below-the-fold images, and descriptive alt text to the lightbox image.
7. **Print stylesheet** — appended `@media print` rules to `styles.css` hiding the topbar/sidebar, filters, footer links and other controls while forcing high-contrast black-on-white typography for PDF export.
8. **Verification** — HTML nesting, JSON-LD parsing, internal `href`/`src` existence across `index.html`, `projects/*.html`, `lab-notes/*.html` and `404.html`, and JavaScript syntax checks all pass.
9. **Image folder cleanup** — moved the loose `malito-v1-rig.jpg`, `malito-tft-trial.jpeg`, `malito-v2-flowchart.png` and `esp32-pinout.jpg` into `images/malito/`, and moved `aws-cloud-practitioner-badge.png` into `images/affiliations/`; updated every live reference. `banner.jpg` and `profile.jpg` stay at `images/` root because the Open Graph and JSON-LD metadata reference those exact paths.

---

## 2026-12-15 (second pass) · Hero tagline trimmed, Arduino photographs set upright and relabelled

**Goal** — remove the irrelevant items from the hero line above the contact buttons, and fix the Arduino photographs that looked out of place (sideways copies, bad crops) and the captions that did not match the Arduino-Embedded-Foundations repo.

### What changed
1. **Hero line** now reads `Embedded Systems · IoT`; "EEE student at JKUAT", "Linux" and "Systems Engineering" are gone. The line was also painted behind the banner (`.banner-wrap` is positioned, `.hero-under` was not), so it never showed on desktop; `.hero-under` now sits above it.
2. **Lesson photographs restored to the repo originals, upright** — `01-blinking-leds`, `05-analog-read`, `07-potentiometer-analog-read`, `08-if-statements`, `09-if-statements-three-leds`, `10-dimmable-leds` and `11-for-loop-two-leds` were stored rotated -90° with the photo lying sideways; they are the repo copies again. `two-bit-binary-counter`, `uno-lcd-seven-segment` and `mega-led-keyboard` were rotated 90° upright, and the black letterbox bands on `01-blinking-leds` were trimmed.
3. **`four-bit-binary-counter.jpeg` renamed to `five-bit-binary-counter.jpeg`** — it is the repo's `3_binary_counter-5bit.jpeg` (five resistors, five LEDs). It now illustrates the five-bit lesson in the write-up, the gallery, the journey slideshow and the "Five-bit binary counter" lab-note photo list; the four-bit lesson keeps its sketch and carries a text link to the Ruge Labs video (`-F1eAVhAcW0`). The intro no longer claims the five-bit build was never photographed.
4. **Duplicates removed** — `09-three-leds-alt-angle.jpeg` (near-duplicate of lesson 9, with a false "Paul McWhorter's lesson open on the laptop behind" caption) and `uno-breadboard-powered.jpeg` (near-duplicate of lesson 5, captioned "Workbench shot from the course") are deleted and no longer displayed.
5. **Captions corrected** — "photographed on a keyboard" → "beside a keyboard", "notebook beside it" → on a breadboard over the notebook, keyboard wording on the Mega and LCD shots fixed, and the write-up no longer says the photos are byte-identical to the repo.
6. **Card cover and lab-note thumb** for the Arduino entry now use the landscape five-bit counter photo instead of the portrait lesson-1 shot, which the 3:2 and 16:10 `cover` windows cropped into an unreadable close-up.
7. **Write-up figures** are centred and capped at `78vh` height (`.wu figure img`) so the portrait lesson photos no longer fill several screens.
8. **Cache stamps** bumped from `?v=2026-11-19r` to `?v=2026-12-15c` on every CSS/JS reference; `HOW-TO-UPDATE.md` example updated to match.

**Note:** `photo-crops.json` stays `{}`; the corrections were made to the image files themselves, following the repo originals. `portfolio-preview.html` remains the stale 33 MB snapshot.

---

## 2026-12-15 · Bring the live site up to the latest package

**Goal** — apply every change listed in the handoff brief, including the files and behaviours that never reached the live site.

### What changed
1. **Missing pages and tools added** — `projects/dual-boot.html` (the lab note behind "The dual-boot that fought back"), `photo-tuner.html` (drag, zoom, ±90° and fine rotate, localStorage, export/import), `photo-crops.json` (`{}`), and `HOW-TO-UPDATE.md`.
2. **Proposed copy corrected** — the status pill and legend now read `Proposed`; the modal note is `<strong>Proposed.</strong> This entry will be updated once the work is verified.` The roadmap summary reads `Completed`, not `Recently Completed`.
3. **"fifth-year" → "final-year"** in the roadmap, the Malito journey story, the Malito project details and About Me.
4. **Interests are clickable** — Writing, Graphic Design and Video Editing link to their respective sites in a new tab, styled identically to the plain chips; Hardware Hacking and Cybersecurity stay plain.
5. **CV behaviour** — both Download CV buttons open the PDF in a new tab and trigger a download through a document-level handler in `script.js`; the anchors no longer carry `download`.
6. **Photo framing system** — `script.js` fetches `photo-crops.json` at runtime, normalises keys (`../` and `./` stripped), applies `translate/scale/rotate`, and re-applies through a MutationObserver to cards, galleries and journey slides. `photo-tuner.html` writes the file.
7. **TELOS footer** added to `index.html` and every write-up, with the Creepster face embedded as a base64 `@font-face` in `styles.css`.
8. **Project naming and status** — Project Malito is titled `Project Malito v1` everywhere with the `Prototype` chip; the Arduino card is `Arduino Fundamentals` while the lab note keeps its full title; skill-table lab links use the full lab-note title.
9. **Photo fit** — project card window is 3:2 with cover + `50% 50%`; gallery, journey-thumbnail and note thumbnails use cover + `50% 42%`; lightbox, modal and write-up figures keep `contain`.
10. **Reference panels** — write-ups carry the exact categories `Related projects`, `Related lab notes`, `External link`, `Supporting documents`.
11. **Cache stamps** bumped from `?v=2026-11-19f` to `?v=2026-11-19r` on every CSS/JS reference.
12. **Small fixes** — broken `#note-arduino-kit` anchors now point at `#note-arduino-foundations`; the Open Graph image points at `margaretkaracho.github.io`; the Ventoy page uses the shared footer.

**Note:** `portfolio-preview.html` remains the old 33 MB generated snapshot; `build_preview.py` is not in this checkout.

---

## 2026-11-19 (sixth pass) · Malito firmware published, write-up aligned to the code, palette moved to PCB emerald green

**Goal** — publish the Malito firmware as a downloadable in the lab note, and change every teal to a PCB emerald green.

### What changed
1. **`documents/project-malito-main.cpp` published** — the firmware verbatim as supplied, with the Blynk token and Wi-Fi credentials already placeholders. The Malito write-up gained a "The firmware" section carrying the PlatformIO project tree, the upload-from-terminal note, a collapsible full listing (471 lines) and a download link. The lab-note card blurb mentions the download.
2. **Write-up aligned to the firmware** — the pin map now shows the two ultrasonic pairs from the code (reservoir GPIO4/15 at 23 cm, farm tank GPIO18/19 at 17 cm), the soil mapping (raw 3200–1200 to 0–100%), the seven sensor-health checks, both tank levels on the LCD screen, the concrete automatic rules (pump fills below 30% and stops at 80%, valve opens below the crop threshold with the farm tank above 15% and closes at threshold plus ten, reservoir below 10% shuts everything down), the 7.5-pulses-per-litre flow maths, and a Blynk V-pin table (V0–V9). The critical-alert event at 10% tank level is noted.
3. **LED section reflects both states honestly** — the published firmware drives the LEDs from tank levels (red with buzzer on low tanks, green when healthy); the stated design decision reties them to soil moisture alone. Both are on the page pending the user's word on which wins.
4. **Palette: PCB emerald green replaces teal everywhere** — `--teal: #0e8a5c`, `--teal-2: #46b98a`, `--teal-ink: #0a6b45` (AA on the grey), plus the grid-pattern tint and code-fold fallbacks. Background, ink and gold unchanged.
5. The firmware file ships in the portfolio ZIP (now 148 members). Playwright verified — fold renders with all 471 lines, download resolves, V-pin table present, emerald computed live, zero console errors.

**Discrepancies between the system-definition document and the firmware, flagged for the user** — (a) the doc described ONE ultrasonic on TRIG 19/ECHO 18, the code runs TWO on 4/15 and 18/19; (b) the doc tied the LEDs to soil moisture, the code ties them to tank levels; (c) the doc's sensor-health list has 6 checks, the code 7. The page follows the code except the LED section which shows both.

**Known limitations (unchanged):** MK logo unapproved · Credly badge date conflict unresolved · Malito walkthrough recording pending · CV is as supplied · phone hardware pass never done · kids-tracker OLED obscurations remain. The improvement-suggestion list from the fourth pass is still awaiting the user's approval.

---

## 2026-11-19 (fifth pass) · Malito write-up rebuilt on the system definition

**Goal** — the user supplied the full Project Malito system definition (hardware architecture document). The write-up now carries the technical depth that was missing.

### What changed
1. **`projects/malito-v1.html` rebuilt around the system definition** — new sections for the complete pin map (14 rows, every GPIO from soil moisture GPIO34 to LCD SCL GPIO22), the five crop thresholds (cactus 20 · maize 35 · beans 50 · tomato 65 · spinach 75 with `cropThresholds[]`), the LED logic (red GPIO14 below threshold, green GPIO13 at or above, both tied to soil moisture alone), water accounting (pump-side GPIO5 vs field-side GPIO17, running litres total), sensor health and alarms (six checks plus the buzzer on GPIO27), the ten-screen LCD cycle, and the Blynk template functions including manual and drain modes (pump off, valve open). Actuator detail now states the pump is MOSFET-driven on GPIO26 and the solenoid valve is relay-driven on GPIO25.
2. **Version 2 list** gained the 12864B V2.0 graphic LCD (128×64, ST7920-class) lined up to replace the 16×2.
3. New `.wu table` styling for the write-up pages. Lab-note blurb updated to match. Verified by Playwright — 17 sections, 3 tables, 25 rows, zero console errors.

**Known limitations (unchanged):** MK logo unapproved · Credly badge date conflict unresolved · Malito walkthrough recording pending · CV is as supplied · phone hardware pass never done · kids-tracker OLED obscurations remain. Colour direction and the improvement-suggestion list from the fourth pass are awaiting the user's approval.

---

## 2026-11-19 (fourth pass) · Photo-identity corrections, journey text-wrap layout, collapsible code and downloads, featured order, resume panel

**Goal** — a large mixed batch. Correct a mislabelled photo, fix copy that read like a conversation instead of a portfolio, make the walkthrough code collapsible and downloadable, rename the journey's Malito stop to "My first project", add the two Roysambu underground-team photos, reframe the dual-boot lesson, surface the resume properly, set the featured-project order, and present the journey photographs as they are with the paragraphs wrapping around them.

### What changed
1. **The mislabelled photo is the two-bit binary counter** — `two-leds-keyboard.jpeg` renamed to `images/arduino/two-bit-binary-counter.jpeg` and captioned for what it is. It now sits at the counter lesson in the walkthrough and at position 2 of the journey slideshow (right after lesson 1). The lesson 2 note no longer claims no photo survives; it says the photograph shows the two-bit counter while the repo's lesson 2 sketch is the four-bit one. Project-card gallery entry corrected too.
2. **Journey photographs keep their own shape and the text wraps** — the dark 16/10 letterbox windows are gone. Each photo renders at its own aspect with the frame hugging it. Portrait groups move into a right-hand rail (`.pg-rail`) beside the stop text so the paragraphs wrap around them; landscape groups drop to the foot of the text at full width. Decided once per group from its first slide. Mobile stacks the rail full width. Verified by screenshot at the Kenya Power stop.
3. **Copy voice** — labels and blurbs that read like instructions to the user were rewritten as portfolio copy (the Chapter 5 group label, the lab-note blurb, the walkthrough standfirst).
4. **Walkthrough code is collapsible and downloadable** — each of the 11 sketches sits in a click-to-open `details` fold with a per-sketch download, and all eleven ship as `documents/arduino-sketches.zip`. The files are also published in `documents/arduino-sketches/`.
5. **The journey says "My first project"** — the Chapter 8 stop title, subtitle, gallery label and link chip, plus the in-story references in chapters 7 and 9. The projects area keeps the name Project Malito.
6. **Two Roysambu underground-team photos published** — `roysambu-underground-cable-termination.jpg` and `roysambu-underground-cable-ends.jpg`, appended to the Roysambu group (now 9), label updated to name the underground cable team.
7. **Dual-boot reframed** — the lab note's takeaway now reads as stated. The saga mostly taught the relevance of Linux in embedded systems, and it was the strongest start to the systems engineering journey. The practical partition lesson stays secondary.
8. **Resume is visible and downloadable** — a Resume panel in About with the CV embedded for reading, plus download and open-in-new-tab actions.
9. **Featured Projects order** — Project Malito, Cooking Oil ATM, Light and Hope Kids Tracker Prototype, Dual-Boot Workstation. Exactly four, in that order, enforced independently of the story sort.
10. **Malito write-up** — gained an explicit "The goal" section drawn from the project overview letter. The existing page already carried the sensors, logic, LCD, firmware and limits; a code-level walkthrough would need the firmware source.
11. Slashes used as prose separators were reduced to commas and "and"; technical ones (66/11 kV, voltage rails) stay. Preview build now embeds documents (CV, PDFs, sketch downloads) so they work in the single-file preview.

**Known limitations (unchanged):** MK logo unapproved · Credly badge date conflict unresolved · Malito walkthrough recording pending · CV is as supplied · phone hardware pass never done · kids-tracker OLED obscurations remain.

---

## 2026-11-19 (third pass) · Parklands photos published, one continuous Arduino slideshow, full Arduino lab-note walkthrough, bench photos rotated to fit

**Goal** — four asks in one batch. Publish the six new substation panel photos as Parklands, make the Arduino journey photos one slideshow from lesson 1 onward, turn the Arduino lab note into a complete picture+code+notes follow-through from the first experiment, and make photos fit their frames by rotation where it helps, always keeping the subject of focus completely in frame.

### What changed
1. **Parklands photos published (6)** — `images/kenya-power/parklands-{tx1-cb-relay-control-panel, panel-meters-relays, cathedral-line-protection-panel, nr-bay-control-mimic, welbeck-feeder-panel, tx2-protection-panel}.jpg`, a new "Parklands, inside the station, the protection and control panels" slideshow group in the Kenya Power stop between Roysambu and Industrial Area. The story gained one honest sentence about being let inside the station among panels not understood at the time. Alts describe visible equipment only, with no SCADA or protection expertise implied. **The A2000-HT meter serial and its asset barcode are blacked out** on the Welbeck panel photo (same rule as the prepaid-meter CIU, user may override). Raw WhatsApp copies stay unpublished in `uploads/`.
2. **Arduino journey photos are now ONE slideshow** — the two Chapter 5 groups merged into a single "One run from the first lesson to the last build" group, 16 slides in the same numerical order as the `Arduino-Embedded-Foundations` repo, lesson numbers added to the alts.
3. **New lab-note write-up `projects/arduino-foundations.html`** — the complete follow-through. All 11 lessons in order, each with its photo where one survives, the full `.ino` sketch as published in the repo, and the notes behind it. Lessons 2, 4 and 6 have no photos and say so. Beyond-course builds keep their existing captions. The lab-note card links "Read the full walkthrough →" with lessons 1 and 11 as card photos. Uses the `pre.tree` code panels plus a new `.wu-sketchname` style.
4. **Rotation/fit pass, subject preserved** — 14 bench photos rotated 90° clockwise so the boards run across the frame (01, 05, 07-pot, 08, 09 ×2, 10, 11, two-leds-keyboard, mega-led-keyboard, uno-breadboard-powered, uno-lcd-seven-segment, timer-ic-flasher white + red). Every circuit stays 100% in frame with no cropping, checked photo by photo on contact sheets. The Serial Monitor screen photo keeps portrait so its text stays readable. People, poles and cabinets keep natural portrait. Originals in `.rot-backups/`.
5. **"unresolved images/ refs: 3" closed** — the three were documentation examples inside the `projects.js` header comment; `build_preview.py` now strips block comments before counting. Genuine unresolved refs are 0.
6. Playwright verified after rebuild: KP groups Roysambu 7 / Parklands 6 / Industrial 10 / Ruaraka 1, Chapter 5 one slideshow "1 / 16", lightbox zoom contain-fit and in-order, walkthrough page 11 stages with 11 code panels and 17 figures all loading, zero console errors. Playwright reinstalled fresh after a sandbox restart.

**Known limitations (unchanged):** MK logo unapproved · Credly badge date conflict (8 May 2025 vs June 2025) unresolved · Malito walkthrough recording pending · CV is as supplied (NAS/Ubuntu note flagged, never edited) · phone hardware pass never done · kids-tracker OLED obscurations remain.

---

## 2026-11-19 (second pass) · Crops corrected per review, photos shown whole, Arduino lessons attached, Kenya Power review started

**Goal** — the first recrop pass zoomed in too hard. The rule you set is to centre the subject of attention with the whole subject visible and zoomed out, and where a photo was already framed well to leave it alone.

### What changed
1. **All 41 originals restored** from `.crop-backups/`, verified byte-identical for the named ones (the ATM prototype photo, the Light and Hope tracker photo and the Ventoy photo are exactly as they were before).
2. **Only two photos got surgery** after the restore. The GRUB menu is centred in frame with the whole menu visible and generous margin. The N4 flight computer board keeps its bench context with only the dead edges trimmed so the whole board sits centred.
3. **Display layer fixed at the source of the slicing.** Every thumbnail and hero window now uses `object-fit: contain`, so cards, gallery thumbs, modal heroes, lab-note thumbs and journey slides always show the complete photo centred instead of a blind middle-band cover slice. This is what made subjects look uncentred and "too zoomed in".
4. **Card grid arrangement kept from the earlier pass** — story order and uniform centred tiles are unchanged.
5. **Arduino lessons attached to the journey.** Chapter 5 (the self-taught stop) now carries two slideshows in the repo's numerical lesson order (1 to 11, matching the Arduino-Embedded-Foundations GitHub repo) followed by the beyond-course builds. Every photo on the GitHub repo was downloaded and checked against the site, all are already here byte-identical, including the misspelled lesson-7 file which is the Serial Monitor photo. The two lesson-11 files in the repo are duplicates of each other. No manual download or reupload is needed for anything there.
6. **Kenya Power photo review completed, one by one, with your assignments.** The numbered review sheet (`kenya-power-review-sheet.jpg`) covered all 18 photos and you assigned each one. Four moved against the earlier unapproved grouping (pole-units-storage to Roysambu, substation-cable-drum to Ruaraka, transformer-nameplate-100kva and transformer-oil-service to Roysambu, transformer-tanks-stacked to Industrial Area). Final grouping, which replaces the earlier unapproved one — Roysambu and the field (7 photos), Industrial Area transformer repair and servicing (10 photos), Ruaraka supply runs (1 photo, substation-cable-drum). Parklands has no photos left after the review, so its slideshow group was removed; the story text still mentions the Parklands rotation. Two alt texts were adjusted to match the assigned locations (the pole-units caption no longer ties to the "cabinets from the fence" Parklands line, and the oil-service caption no longer says "during repair"). The old "10 Kenya Power photos await confirm/revert" open item is now closed by this review.

### What was verified
Featured cards at 1400px show the whole GRUB menu, the whole flight computer board, the entire ATM with panel and measuring cup and the tracker as originally framed. The oil-atm modal gallery shows every photo complete. Chapter 5 renders both labelled slideshows. Console clean, no horizontal overflow, `node --check` clean on journey.js and script.js.

### Files
- `crop_photos.py` reduced to the two approved crops. `journey.js` gained the Chapter 5 photo groups. `styles.css` cover→contain in seven display rules.
- Rebuilt `portfolio-preview.html` (22,110,992 bytes) and `margaret-karacho-career-portfolio.zip` (30,347,889 bytes, 126 members).
- `kenya-power-review-sheet.jpg` (new, review aid, not part of the site).

## 2026-11-19 · Photos recropped to their subjects, project cards arranged as a story

**Goal** — the cooking-oil ATM photo appeared uncentred, the Nakuja flight computer and the dual-boot GRUB screen were sliced blind by the thumbnail windows, and the project cards needed arranging "in a way that makes sense".

### What changed
1. **40 photographs recropped around their subjects** (new script `crop_photos.py`, every crop box reviewed on contact sheets before anything was written). The GRUB menu now fills its frame instead of hiding top-left above a field of dead screen. The N4 flight computer board fills its frame instead of sitting in desk clutter. The finished ATM is centred with its control panel, Simple Electrics branding and measuring cup all inside the frame. The same treatment went to the rest of the oil-atm build shots, the kids-tracker hand-held boards and tracker enclosure, three Malito rig views and the TFT trial, six Kenya Power shots (core assembly, rewinding bench, oven, fuse cartridges, yard), the Lectrotel Ethernet and GSM modules, four Simple Electrics shots, six Arduino portraits and the Blender lab-note screen. Only tighter crops are made, so nothing previously cropped out for privacy (phone numbers, IMEIs, serials, notes) can re-enter a frame.
2. **Deliberately not cropped** — `malito/bench-overview.jpg` (its caption promises nothing is cropped), the CC BY-SA HVDC lineman credit image, schematics, certificates, the badge, profile and banner images, and the already-redacted files.
3. **Card arrangement as a story** — the featured row and the full library now render in journey order (Arduino May 2025 → AC wiring Sep 2025 → dual-boot and KiCad Jan 2026 → Nakuja Feb–Mar 2026 → Malito May 2026 → Cooking Oil ATM and Kids Tracker Jul–Sep 2026), with the roadmap items (Ventoy, NAS, Ubuntu Server) last.
4. **Tiles arranged across** — the project grid became a centred flex layout whose tile width is capped at an exact half or third of the row, so every row holds uniform tiles and any incomplete row sits centred against the container. The earlier dead right-hand space at 1200px and the mismatched bottom-row widths are gone.

### What was verified
Playwright across 320–1400px. No horizontal overflow at any of ten checked widths, tile widths uniform within every row (measured from getBoundingClientRect), ragged rows centred against the container midpoint, featured order reading dual-boot → nakuja → malito → oil-atm → kids-tracker. The oil-atm and Nakuja modals show subject-centred thumbnails. Console clean, `node --check` clean, HTMLParser clean on `index.html` and `portfolio-preview.html`.

### Files
- `crop_photos.py` (new) holds the crop table and can re-preview or re-apply. Originals are backed up to `.crop-backups/` (5.5 MB, outside the ZIP build paths).
- `styles.css` — project-grid rules replaced with the centred flex layout. `script.js` — `renderProjects` now sorts into story order.
- Rebuilt `portfolio-preview.html` (18,890,741 bytes) and `margaret-karacho-career-portfolio.zip` (27,350,719 bytes, 126 members).

Still open — the "unresolved images/ refs: 3" build note remains uninvestigated, phone hardware is still untested, and the Kenya Power photo set still awaits confirm/revert.

## 2026-11-21 · Responsive design repaired, with headless Chromium finally available

**Goal:** the portfolio "was not responding well to shrinking page size", elements disappearing and tiles appearing plain, and almost certainly failing on a phone.

### Root causes found and fixed
1. **One missing closing brace in `styles.css` swallowed most of the responsive layer.** `@media (min-width: 1041px) { .block { margin-bottom: 2.6rem; }` was never closed, so everything after it (all of the 1160 / 1040 / 980 / 760 / 560 / 480 breakpoints and 327 rules) only applied at 1041px and wider. Below that width the page lost its header rescaling, grid collapses, card styles, shadows and the about-photo crop, which is exactly "elements disappearing and appearing plain". Found with `tinycss2`, fixed at the source, parse re-verified, zero errors.
2. **Burger stretched edge-to-edge below 1040px** (flex-column default stretch). Centered the header flex column.
3. **Burger clipped at the right edge above 1040px** (absolute `right: 0` pinned to the wrap border box). Now `right: clamp(10px, 1.6vw, 22px)`.
4. **Education rows rendered as columns.** `.edu` sets `flex-direction: column`; `.edu-badge` and `.affiliation-cert` inherited it, stacking the AWS badge and the SES certificate under the text with a 240px flex-basis height gap. Added row overrides plus `strong { display: block }` for clean label/detail stacking.
5. **Project modal and lightbox could exceed the viewport on short phones.** Added `max-height: 90dvh/92dvh` and `overflow-y: auto`.

### What was verified, with real pixels
Headless Chromium (playwright + `playwright install-deps`) was finally installable in this environment. Screenshots at 320, 375, 480, 560, 640, 700, 800, 900, 980, 1040, 1100, 1160, 1200, 1350 and 1400px confirm: zero horizontal overflow at every width (`scrollWidth == clientWidth`), header/nav/burger behave at each breakpoint, featured grid renders 5/3/2/1-across by width, journey slideshow advances (1/9 → 2/9) and the burger/sidebar open and close with Escape. Console is clean, `tinycss2` parse errors: zero.

Caveat: the Chromium binaries live in the sandbox cache, which does not persist to the saved workspace; the next session may not have playwright. The site itself no longer depends on any of this.

## 2026-11-20 (late night) · The three-USB architecture, published in full

**Goal:** you laid out the three-USB drive architecture (Ventoy 64 GB OS collection, RUGE Engineering Toolkit 16 GB, BLACKBOX ~4 GB experimental) and asked for it to be published on the site, in full.

### What changed
- **New standalone page `projects/ventoy-usb.html`** documents the selected architecture: design intent and the three-drive isolation rule, USB 1's full OS/recovery/pending trees with the "last reported free ~29 GB, 17 ISOs reported, Kali unverified" status box, USB 2's EFI_RESCUE / Debian Live + persistence / RUGE_VAULT layout with the "selected proposal, not verified" status box, USB 3's black-box mandate with "no verified files" status, and a "what done means" checklist for flipping the card to Completed. Fenced ASCII trees on a dark panel, same page skeleton as the Malito write-up, one "Full write-up →" link from the project modal.
- **Project card updated:** summary and details now describe the three drives honestly; stack expanded; `link` points at the new page. Status deliberately stays **In development**, nothing is boot-tested.
- **Honest status framing throughout:** the page states plainly that this is a plan on paper, that Kali is unverified, that pending selections were not confirmed copied, and that USB 2 was never established as a Ventoy drive.
- **Verification status is explicit** rather than implied; nothing claims completion.
- ZIP now member-ships `projects/ventoy-usb.html` (126 members). No chromatic pass; page is text-heavy with one existing photograph.

### Publication note
The full tool inventory is public at your explicit instruction ("public-full"). Registered in MISSING-INFO.md.

## 2026-11-20 (late) · Featured five, JKUAT slideshow, journey photos grouped, Suswa HVDC story

**Goal:** your 2026-11-20 message, act on everything: five featured projects, JKUAT photos in one labelled landscape slideshow, Kenya Power photos grouped by site, a rewritten Lectrotel story (research over building, KiCad and Arduino IDE, Windows then Ubuntu), the full dual-boot story in the lab note, briefer-Nakuja copy, the Suswa HVDC story with licensed internet imagery and a coherent journey gallery implementation.

### What changed
- **Featured Projects are five:** Project Malito v1, Cooking Oil ATM, Light and Hope Kids Tracker, Nakuja N4 (new to featured, cover is the N4 flight computer bench shot), and the Dual-Boot Linux Workstation. `slice` in `script.js` is now 5; the featured grid is 5 columns on wide screens, 3 columns 1100-1299px, 2 below that.
- **Journey photo groups are a landscape slideshow** (new `.jslide` component in `script.js` + `styles.css`): 16:10 on desktop, 4:3 on small screens, arrow keys and on-screen ‹ › buttons with wrap-around, 1/N counter, click-to-zoom through the existing lightbox, screen-reader labels, reduced-motion respected. Each group carries **one shared label** and no per-photo captions, ending the repetitive caption treadmill. Groups render in the wide main column of each chapter.
- **JKUAT:** the four first-year dustpan photographs are one slideshow, labelled "First-year workshop, the folded dustpan assignment".
- **Kenya Power:** all 18 photos now published, grouped as "Industrial Area, transformer repair and servicing" (11), "Parklands, the boxy things that look like cabinets" (2) and "Roysambu and the field, poles, fuses and the yard" (5). Site attribution is visual identification plus your hints, not verified location (see MISSING-INFO).
- **Lectrotel rewrite:** more research than building, the supervisor hands a random PCB and asks for component identification, hours on surface-mount vs through-hole research, "I never utilised the opportunity to its fullest because I fell ill" now appears verbatim in summary and story. Windows then, Ubuntu now, KiCad and Arduino IDE then, PlatformIO in the terminal now.
- **Dual-boot story told fully** in the "The dual-boot that fought back" lab note: ignored Windows-interfering-with-Ubuntu until the Nakuja invitation forced the fix, learned the Git workflow and PlatformIO flashing from the terminal there, then lost work in BOTH Windows 11 and the Ubuntu partition, downgraded to Windows 10, switched off the SSD port Ubuntu sat on, restricted permissions, brought Ubuntu back.
- **Nakuja rewritten:** invited, not applied; school kept the involvement brief, so the copy no longer implies deep participation; Ubuntu as main OS credited to the invitation and the project.
- **Suswa HVDC chapter rewritten** with the facts (±500 kV bipolar, 2,000 MW, ~1,045 km Wolayta Sodo to Suswa, built by KETRACO + EEP, Siemens-Isolux converter consortium, AfDB/AFD/World Bank/GoK financing, commissioned end of 2021, 400 MW PPA, KES 90bn claimed saving, ~9M customers, >99% availability, the huge inductors are smoothing reactors). Your two fence-line photos are one slideshow group; a licensed third frame (Rod Waddington, CC BY-SA 2.0, via Wikimedia Commons) joins it with full attribution and two KETRACO links.
- **Malito and Simple Electrics** photo sets converted to the same one-label slideshow treatment.
- **Colon/semicolon sweep** across journey copy where words work better ("because", commas, "and").

### Verification
- `node --check` clean on `script.js`, `journey.js`, `projects.js`; HTML parser CLEAN on `index.html`; all 50 slideshow photos resolve on disk and every group carries exactly one label; no external scripts remain (only the Credly-free page; internet Suswa image is a plain `<img>`).
- Preview and ZIP rebuilt (includes the new Suswa image and the 10 newly published Kenya Power photos).
- **No browser in this environment:** the slideshow interaction, layout and 4:3/16:10 cropping have not been seen rendered.

## 2026-11-20 (night) · CV downloadable; Credly embed fixed; skill map its own tile; 2020 Blender shots

**Goal:** your 2026-11-20 message: publish the CV behind "Request CV", explain/fix the Credly badge embed, split the skill map into its own floating tile, fix the "Explore my Engineering" CTA, and add the two 2020 Blender photographs to the first-3D-print lab note.

### What changed
- **CV is now a public download.** `documents/Margaret-Karacho-CV.pdf` (your file, unedited) is linked from the About section as "Download CV" (was a "Request CV" mailto); the hidden `cv.pdf` placeholder is gone. The CV ships in the ZIP and the preview. Note: the CV was published exactly as supplied; see MISSING-INFO for the flags it raises (NAS/Ubuntu Server presented as experience though the roadmap shows them planned; supervisor named).
- **Credly badge embed explained and fixed.** The embed never rendered in two environments: the in-app preview has no network access at all, and `cdn.credly.com/assets/utilities/embed.js` also fails wherever it is blocked. The "embed" was therefore a blank box. The embed is replaced with the official badge image served locally (`images/aws-cloud-practitioner-badge.png`), linked to your Credly badge page; no external script remains anywhere on the site.
- **"Explore my Engineering" → "Explore my Engineering Journey"** in the About actions.
- **Skill map is its own floating tile** now: it moved out of the Technical Focus card into a full-width `.card.skill-map-card` (id `#skill-map`) with its own heading, between the Technical Focus row and Engineering Journey. The sidebar "Go deeper" dropdown gained a separate "Skill Map" entry.
- **The two 2020 Blender photographs are in the lab notes.** New `images/lab-notes/blender-2020-screen.jpg` (Blender 2.79 on an HP laptop, Outliner with the multi-object scene) and `blender-2020-two-views.jpg` (split viewports of the same scene), EXIF-corrected and optimised; `first-3d-print` note extended with a captioned photo grid (grid renders via the existing lightbox). The note explains these predate the Simple Electrics print by six years. Lab notes now support optional `photos` arrays in `projects.js`.
- **Flags logged in MISSING-INFO.md:** Credly says the badge was issued 8 May 2025 while the site/CV say the exam was passed in June 2025 (site copy unchanged); CV vs roadmap mismatch for NAS/Ubuntu Server; supervisor name on the public CV.

### Verification
- `node --check` clean on `script.js`, `projects.js`, `journey.js`; HTML parser clean; no external scripts remain (the Credly embed was the last one).
- Preview and ZIP rebuilt (CV and badge included; `uploads/` never included).
- **No visual or browser-interaction pass was possible in this environment** (no Chromium/Chrome). The skill-map tile, the note photo grid and the local badge have not been seen rendered.

## 2026-11-20 (evening) · Malito photo log; enlarged header; one burger, one side menu

**Goal:** your 2026-11-20 message adding eleven Malito photographs and the header enlargement: bigger header overall with a larger primary nav, and the three-line burger made the single, universal menu opening a side bar with every section.

### What changed
- **Malito photo log** (`projects/malito-v1.html`): new section "How it came together, photo by photo" telling the build story in order — wiring plan (the annotated pinout printout, © mischianti.org CC BY-NC-ND), the ESP32 board, the bench stage (parts tray, fittings, dry-fitted delivery line with brass couplings), valve coupling close-up, high-angle plumbing check, front view, workshop context, and the finished v1 reference. Eight images curated into `images/malito/` (resized ≤1600px, optimised, EXIF rotation corrected); the three near-duplicate frames (two extra front views, one blurrier overhead) were not published.
- **Malito card gallery** (`projects.js`) extended to the same eleven images in build order; captions state plainly that mid-build photos are published as taken, and that the reservoir is a repurposed Tilly cooking-fat bucket with branding kept.
- **Header enlarged**: brand mark 58→76px, name .93→1.16rem, small line .63→.72rem, nav font .74→.97rem with wider gaps and a heavier rule, topbar min-height 88→104px. The primary nav (Home · Projects · Journey · Skills · Lab Notes · About Me) is now visually dominant, per your direction. Breakpoints at 1160/1040/760px scaled to match.
- **One burger, three lines only.** The "Menu" text label is gone; the Sections button is retired. The burger is always visible (desktop and phone) and opens a dark side menu listing every section on the page: a "Portfolio" group (Home, Projects, Journey, Skills, Lab Notes, About Me) and a collapsible "Go deeper" dropdown (Featured Projects, Technical Focus & Skill Map, Ultimate Roadmap, Supporting Documents) — `<details>` elements, no library. Backdrop click, Escape, or any link closes it; body scroll locks while open; focus moves to the close button and returns to the burger afterwards. The desktop visible nav stays as the quick path.
- The old `.sections-*`, `.nav-mobile` and `.header-actions` CSS and JS are removed.

### Verification
- `node --check` clean on `script.js`, `projects.js`, `journey.js`; HTML parser clean (index.html, projects/malito-v1.html, portfolio-preview.html).
- Preview and ZIP rebuilt.
- **No visual or browser-interaction pass was possible in this environment** (no Chromium/Chrome). The enlarged header proportions, the new side menu (animation, focus behaviour) and the photo log layout have not been seen rendered.

## 2026-11-20 (later) · MK monogram, header rebuild, skills split, Fabrication & Manufacturing focus

**Goal:** your follow-up batch: Nakuja links to the Nakuja site, a first 3D print Lab Note (Simple Electrics), Kenyan HVDC school-tour photos (Chapter 7), the KiCad assignment card, the header rebuild with a plain-list burger, the MK monogram from the uploaded reference, separate Affiliations and Interests tiles, a 30-discipline skill map with Fabrication & Manufacturing as a technical focus, and the Lectrotel stop reshuffle.

### What changed
- **Nakuja mentions now point to https://nakujaproject.com/** and the N4 flight computer mention points to the `nakujaproject/N4-Flight-Software` repo.
- **New Lab Note** "The first 3D print, at Simple Electrics" (Jul–Sep 2026, Simple Electrics): Blender (2020) → PrusaSlicer → a Creality printer; the bed ran under-temperature and the filament did not match; the print never finished; no public artefact yet. Section 30 of the skill map links here.
- **New journey stop (Chapter 7) "JKUAT School Tours"** with the two approved Suswa HVDC (KETRACO) photographs only; the share.google link is used as a photo link, not a website. Chapters renumbered; Malito, Simple Electrics and RUGE LABS are now Chapters 8–10.
- **KiCad PCB Design Module Assignment** card: Jan 2026, Completed, schematics only; both setbacks recorded (files lost in a dual-boot reinstall; components redrawn from a datasheet in one night).
- **Header rebuilt**: hexagon replaced by the MK monogram (same geometry as the uploaded reference, dark M/K with a thin light inner line); the small line now reads **Career Portfolio** with no engineering discipline named; nav is Home · Projects · Journey · Skills · Lab Notes · About Me; below 1041px the row collapses to a burger that opens a plain, collapsible-free list of the same six links. The desktop Sections panel is unchanged and still works.
- **Skills split**: the left column is now the Skills card followed by separate **Affiliations** and **Interests** cards; the Education & Certifications card stays on the right. New Fabrication skill block (FDM printing/PrusaSlicer, Blender basics, sheet-metal forming).
- **Technical Focus** gained **Fabrication & Manufacturing**, and the filter row shows it; no existing project is tagged with it yet, so selecting it shows an empty grid rather than inventing evidence.
- **Skill map** now covers **30 disciplines**; new row 30 is 3D Printing (FDM) → Fabrication & Manufacturing, “None yet”, linked to the first-3D-print note.
- **Experience order** now runs Simple Electrics → gap-year line → Lectrotel → Kenya Power.
- **Lectrotel stop** cleaned: the context bullets now carry the substantive learnings (C, microcontrollers, peripherals, KiCad, breadboard/555 work, 3D print week ending 28 June 2024) instead of any “very very” phrasing; lessons rewritten accordingly.
- **favicon.svg** and the header mark are the MK monogram drawn as white-face letterforms with a dark outer outline and a thin dark inner inline (the style of the uploaded reference), on a light tile with a dark frame; `projects/malito-v1.html` uses the same geometry.
- The **Fabrication & Manufacturing** empty state now says the 3D-printing work lives in Lab Notes, and points to the first-3D-print note, until a project is tagged with the core.
- **Dustpan photos** from Simple Electrics moved to Chapter 1 (JKUAT) gallery as requested.

### Verification
- `node --check` clean on `script.js` and `journey.js`; HTML parser clean (index.html and portfolio-preview.html); no “brand-mark-hex” references remain outside the preview build, which is regenerated from source.
- Preview and ZIP rebuilt.
- **No visual or browser-interaction pass was possible in this environment** (no Chromium/Chrome). The stacked header, the MK monogram at small sizes, the burger panel and the split Skills grid have not been seen rendered.

## 2026-11-20 · Linux/Dell galleries; SES certificate; links; header and logo redesign

**Goal:** your 2026-11-20 message adding the GRUB, Ventoy and Dell sticker photographs, the SES Editorial Committee certificate, and requesting wording, status, link, header and logo changes.

### What changed
- Copied the four publishable images into the build (`images/linux/grub-boot-menu.jpg`, `images/linux/ventoy-boot-menu.jpg`, `images/linux/dell-inspiron-11-sticker.jpg`, `images/affiliations/ses-editorial-committee-certificate-2023.jpg`); nothing in `uploads/` is referenced.
- Wired the GRUB photo into the **Dual-Boot Linux Workstation & Security Testing Setup** card (cover + pop-up gallery), the Ventoy photo into the **Ventoy Multiboot USB Toolkit** card, and the Dell sticker into the **Linux Network-Attached Storage (NAS)** card (planned; the build has not happened).
- **Ventoy Multiboot USB Toolkit** moved from Planned to **In development**, with the photographed Ventoy boot menu as evidence. It is not marked completed and will not be until the USB drives and boot images are built and tested. Minimal details, no invented specs.
- The **SES Editorial Committee certificate** now renders beside the **Editorial Committee Member** affiliation (thumbnail opens the existing lightbox). The certificate shows name, SES Editorial Committee, BEST 2023, 2023 only.
- **“academic break” replaced with “gap year”** across the source page, data files, docs and this changelog; no medical detail is added anywhere, and none should be.
- **Chapter 5** renamed to **Hardware and Linux Terminal Autodidact**; **Chapter 6** retitled to **Linux Stops Being an Experiment** (the Nakuja stop).
- **Journey “Read more”** is now a full-width bar across the bottom of each chapter card, not a small pill.
- Every plain-text mention of **JKUAT** links to https://www.jkuat.ac.ke/, **Paul McWhorter** to the Arduino playlist, and **RUGE LABS / Ruge Labs** (any capitalisation) to http://rugelabs.com (site not deployed; the domain is yours). Links apply wherever mentions render (cards, pop-ups, journey, lab notes, static text). The RUGE LABS stop’s organisation field now carries the link.
- **Header redesigned and centred**: large hexagonal MK/node mark centred above the name, short visible nav (Home, Projects, Journey, Skills) beneath with a hairline divider, and a **Sections** button that toggles one flat, two-column list. The previous Work / Learn / Connect burger is gone. **Contact was removed from the header** (that entry was an unauthorised addition; the pre-existing Contact section and footer are untouched) and **Professional Experience** is not in the Sections menu.
- **MK mark replaced entirely** with a hexagon-based MK/node mark (engineering/infrastructure) in the header and in `favicon.svg`; the geometric badge is gone.

### Sensitive-info review
- GRUB frame: Ubuntu, advanced Ubuntu options, memtest86+, Windows Boot Manager on /dev/sda1, UEFI Firmware Settings only; no usernames, paths, hostnames or serials.
- Ventoy frame: Boot in normal / wimboot mode, File checksum, Return to previous menu only; no usernames, device UUIDs or filenames. The Ruge Labs watermark in the source photograph was cropped out.
- Dell sticker: branding and feature icons only; no service tag or asset tag.
- SES certificate: name, SES Editorial Committee, BEST 2023 and year 2023 only; no registration number, ID or contact details.
- The first three originals carry the existing Ruge Labs watermark; only the edited copies under `images/` are published.

### Verification
- Preview and ZIP rebuilt; scripts pass `node --check`; HTML parser clean; ZIP member count and the four new images checked.
- **No visual or browser-interaction pass was possible in this environment** (no Chromium/Chrome). The centred header, the hexagon MK mark, the Read-more bar and the certificate lightbox have not been seen in a rendered page.
- To be explicit about earlier entries too: their “Verification” sections describe build, parse and ZIP checks only; none of them included a visual pass.

## 2026-11-20 · Lectrotel gallery; full navigation; All Projects core filters; logo replacement

**Goal:** your message adding the nine Lectrotel attachment photographs and requesting the burger menu, All Projects Technical Core filters, a full MK-logo replacement, the Kenya Power/AWS chapter wording, a separate Self-taught Arduino & Linux stop, and the Cooking Oil ATM status wording.

### What changed
- Added nine cleaned Lectrotel attachment photographs under `images/lectrotel/` and wired them into the **Lectrotel Microsystems** journey stop. Barcode/serial strings are redacted; client-board identifiers are withheld or blurred; papers are cropped out; the set is captioned as illness-limited, introductory evidence, not as proof of independent product design.
- Reworked the header to a grid layout with the brand left, a short visible nav, and a burger control. The burger exposes every real section through collapsible **Work**, **Learn** and **Connect** groups, including About and Professional Experience; the visible desktop nav no longer risks an overflowing About link or an overfull row.
- Replaced the MK monogram with a fully new geometric corporate badge and matching `favicon.svg`: dark slate rounded square, restrained gold keyline, off-white M and gold K, no gradient.
- Added self-explanatory **Technical Core** filter buttons with counts to **All Projects**, alongside the existing **Context** filters; removed the sentence that explained where to click.
- Renamed the Kenya Power chapter to your wording ("EEE is just poles and transformers now huuuuh....?"), changed the AWS & Linux chapter to **Discovering Linux**, added a distinct **Self-taught Arduino & Linux** stop in Chapter 5, renamed the Nakuja chapter to **Linux Stops Being an Experiment for Nakuja**, and renumbered later chapters.
- Changed the Cooking Oil ATM status from **Completed** to **Product built** across the card and roadmap labels; added the same Product built status pill to the legend and styles.
- The Lectrotel illness limitation is stated in plain text: all retrieved attachment photographs are shown, but illness kept the attachment from being used to its fullest; learnings are listed as introductory, including component identification, circuits, KiCad, microcontrollers, peripherals, C and introductory Atmega/STM32 exposure.

### Verification
- Preview and ZIP rebuilt; scripts pass `node --check`; HTML parser clean; ZIP member count and new `images/lectrotel/` files checked.


## 2026-11-20 · Simple Electrics attachment context photos added

**Goal:** your message adding the Creality 3D-printer, client fault-finding board, PCB drill/rotary-tool kit and KADA 936 soldering-station photographs.

### What changed
- Added four cleaned photographs to the **Simple Electrics** journey-stop gallery (`images/simple-electrics/`):
  - Creality 3D printer in the attachment workshop (the near-duplicate lower-resolution framing was not added);
  - populated control board shown during fault-finding practice, with client details withheld;
  - small rotary drill kit for PCB drilling and rework;
  - KADA 936 constant-temperature soldering station after unboxing.
- Updated the Simple Electrics stop's context list to mention the 3D-printing introduction and the fault-finding walkthrough without claiming a completed print or a repaired board.
- One fault-finding board photograph was cropped so the background laptop screen is not published; the visible board markings carry no client identity.

### Naming note
- The red-cased tool is best called a **mini PCB drill**, **rotary tool** or **hobby engraver/drill kit**; “Dremel” is a common generic name but a brand. It is not the soldering station.
- The bench unit is a **KADA 936 constant-temperature soldering station**.

### Verification
- Preview and ZIP rebuilt; scripts pass `node --check`; HTML parser clean; ZIP member count and the four new `images/simple-electrics/` files checked.

## 2026-11-20 · Cooking Oil ATM photographs; Skill Map moved; corporate header refresh

**Goal:** your messages adding the Cooking Oil ATM build photographs and asking for the header, logo, typography and Technical Focus/Ultimate Roadmap layout to be reworked.

### What changed
- Added nine Cooking Oil ATM photographs under `images/oil-atm/` and wired them into the **Cooking Oil ATM** pop-up gallery on the project card (`projects.js`). The set runs from plywood stock and the cut cabinet sections, through the controller box, LCD calibration and bench work, to the panel and the finished machine.
- Moved the complete **SKILL MAP** table into the **Technical Focus** card on the left, so the left column is no longer sparse; **THE ULTIMATE ROADMAP** on the right now keeps the Focus Map checklist and the collapsed Recently Completed list.
- Replaced the two Skill Map explanation blocks with one sentence: “These are the 29 skill-map disciplines I am working towards; only documented evidence is linked, and ‘None yet’ means no public artefact so far.”
- Redesigned the **MK** monogram as a more corporate geometric mark: dark gradient tile, gold keyline, Off-white M, teal K, and a thin gold baseline.
- Tightened the header: larger-style but restrained mark, bolder wordmark and navigation, left-aligned brand with the nav pushed right, no burger menu, and smaller type/gaps at narrower widths so About stays inside the bar; at ≤760px the nav wraps to a second line instead of clipping.
- No navigation behaviour changes beyond the above; the nav is still always visible.

### What was excluded and why
- Three Cooking Oil ATM terminal/desktop screenshots were excluded from publication:
  - one shows client firmware source and local file paths on a development machine;
  - one shows toolchain installation and USB device listings, with a development hostname;
  - one shows a compile/upload log with the same hostname, a device MAC address, and cache paths containing the client sketch name.
- One control-box photograph was cropped to remove the workshop poster behind it, so its printed phone number is not published.
- If you want the terminal frames included after all, screens would need to be fully anonymised first; say the word.

### Verification
- Preview and ZIP rebuilt; scripts pass `node --check`; HTML parser clean; ZIP member count and new `images/oil-atm/` files checked.

## 2026-11-20 - Light and Hope Kids Tracker photo set added

**Goal:** your message "these are for the Light and Hope Tracker prototype, from the breadboard prototyping to the strip-board prototyping, still at Simple Electrics of course."

### What changed
- Twelve supplied bench photographs were cleaned up, letterbox video bars removed where present, saved under `images/kids-tracker/`, and attached to the **Light and Hope Kids Tracker Prototype** card gallery in `projects.js` (the black enclosed unit opens as the card cover).
- The pop-up gallery now tells the build sequence: enclosed unit, live OLED status, SOS countdown, breadboard rig, strip-board build, battery chain, multimeter check, soldering bench with the printed 'ESP32 + GPS + GSM' sheet, ESP-32S/GPS detail frames, and the Ubuntu workstation.
- `details` was updated to say these are photographs of the prototype and that one live GPS coordinate display was deliberately obscured; the note that all photos were pending publication was removed.

### Privacy and redactions
- The live OLED photo originally displayed real GPS coordinates. The whole GPS block is now covered with a "GPS HIDDEN" label before publication; the source original remains in `uploads/` only.
- Both Ubuntu workstation screenshots had their screens pixelated before publication; the first exposed a short sudo username/hostname and a package-mirror IP address, the second was an unreadably dense screen.
- The two very similar ESP-32S frames were both kept because the grip and side shown differ; say if you want one dropped.
- The Arduino batch, the 17-file Kenya Power batch, and the SIM900 sticker redaction were not touched in this round.

### Captions
- Captions are factual: stage (breadboard/strip-board/enclosure), what is visibly happening, and Simple Electrics attribution. They make no claim about the client's wider system, deployment, code, or performance.

### Verification
- Preview and ZIP rebuilt; scripts pass `node --check`; HTML parser clean; ZIP member count and the presence of the new `images/kids-tracker/` set checked.

## 2026-11-20 - N4 flight computer photo wired into Nakuja; Simple Electrics workbench gallery added

**Goal:** your message "the two images with the label N4 FLIGHT COMPUTER are for Nakuja; the rest are new components I interact with at Simple Electrics; I don't know if it's relevant; I want to add more images."

### Nakuja (N4)
- Deduplicated the identical N4 pair byte-for-byte (SHA-256 dd106c849018, both 899x1599); one copy saved as `images/nakuja/n4-flight-computer.jpg`.
- It is now the Nakuja Project card's photo (gallery entry, so the card cover and the modal gallery share it) and the Nakuja journey stop's photo. Captions are factual: ESP-32S module, GY-NEO6MV2 GPS, XBee-S3B footprint, HW-125 microSD breakout, N4 FLIGHT COMPUTER silkscreen, photographed on my bench.

### Simple Electrics workbench gallery
- Nine bench photos wired into the **Simple Electrics** journey stop photo grid (`images/simple-electrics/`), captioned as workbench components with no project attribution: STM32 Nucleo-144 in front of a printed COOKING OIL ATM document (720x1280, video letterbox removed); Raspberry Pi 3 Model B+ with camera ribbon, two angles; GPRS Shield for Arduino UNO, underside; SIM900 GSM/GPRS shield **with its identity sticker (IMEI) redacted first**; blue STM32 minimal board with loose yellow pin headers; red 9-pad capacitive touch-key strip; GOOD PUMPS 12 V (9-14.4 V) 6 L/min 70 W diaphragm pump; bin of paper-taped axial resistors.
- The asks in MISSING-INFO.md were updated (Simple Electrics and Nakuja supplies marked; the machine/prototype shots are still wanted).

### Kenya Power (found already processed; nothing new listed)
- A 17-file batch (transformer yard, rewinding-workshop, fuse links) turned out to be the same photographs already processed into `images/kenya-power/` as the eight listed gallery photos plus nine deliberately unlisted ones. This round appended nothing to that gallery. `images/kenya-power/pole-units-storage.jpg` was added as a cropped variant of the unlisted `transformer-yard.jpeg` (finger artifact removed); it stays unlisted. The HIAB crane truck photo remains excluded (identifiable faces). The yard/HIAB batch and the Arduino batch are cheaply reversible; say the word and anything listed here changes.

### Notes
- Not newly published: the mischianti.org ESP32 pinout is the one third-party image already in the build (`images/esp32-pinout.jpg`), credited in its caption and the README; the uploads/ copy stayed out. The LinkedIn logo PNG and the AI "Engineering Portfolio" mock render also stayed out. Every photo newly published is yours.
- Everything in this entry is reversible; say the word and any of it changes.

### Verification
- Preview and ZIP rebuilt; node `--check` clean on all scripts; HTML parser clean (index.html, portfolio-preview.html); ZIP member count checked.

## 2026-11-20 - Role line swapped, device-width shell widened, profile crop reworked

**Goal:** your three follow-ups, straight from your message.

### About identity row
- The title line beside the photo is now **Technical Director at RUGE LABS** (was the banner title).

### Big screens (laptop through 4K)
- The page shell (`.wrap`, also used by header and footer) widened from **1240px to 1400px**; the hero text block matches. Less empty grey on large panels; the deliberate grey gutters remain beyond 1400px (full-bleed hero unchanged).
- Device pass on the small end: cards get tighter padding at 480px, nav links get taller touch targets at 760px. Breakpoints now behave as: >1400px shell capped at 1400px; 1100-1400px featured grid 4-up; 980-1100px two-column layouts intact, featured grid 2-up; 600-980px layout stacks (About above Featured; roadmap card stacks below Technical Focus); 480-600px single-column cards and 2-up core buttons; below 480px single-column cards everywhere. The SKILL MAP table never reflows; it scrolls horizontally on narrow screens or foldables (~280-400px outer displays included), and the Journey photo chips wrap. Tablet (768-1024px) gets the stacked two-col layout with the table scrolling as needed; portrait foldables behave as phones; unfolded they behave as tablets. The sticky header wraps to two lines instead of ever showing a burger.
- Anchor scrolling: sections carry `scroll-margin-top` so the sticky bar never clips a jumped-to section.

### Profile photo crop
- The crop was re-done with the **whole head in frame** plus air above (source 400x400, crop box 36,0 to 364,328, no zoom). The two corner artifacts in the source (a red arc top-centre, a logo sliver top-right) sit in the corners and are clipped away by the circular avatar.
- Circle object-position adjusted to `50% 42%`.

### Verification
- Preview and ZIP rebuilt; HTML parser clean.

## 2026-11-20 - LinkedIn-style identity row in About; About closer rewritten

**Goal:** your two follow-ups.

### About: identity row (LinkedIn-style)
- The portrait is now a **circle** (92px, 76px on phones) at the top of the About card, beside the name **Margaret Karacho** and the line **Electrical and Electronics Engineer** (the title used on your banner; swap the two lines if you want the student line instead). The below-text centred placement from the previous round is gone.

### About: closing line
- "Outside the lab, I am a poet first and an avid follower of wherever creativity leads me." Grammar fix applied: the stray "by" before "creativity" is removed ("wherever creativity leads me", not "wherever by creativity leads me"); the quadruple full stop is a single full stop.

### Verification
- Preview and ZIP rebuilt; HTML parser clean; `node --check` unchanged code paths only.

## 2026-11-20 - Navigation, footer, SKILL MAP pager, MK mark, About photo below the text

**Goal:** your latest corrections, straight from your message.

### Header and navigation
- Nav **Projects** now scrolls to **#all-projects** (the full grid), not the featured block.
- New **Roadmap** nav link scrolls to THE ULTIMATE ROADMAP (`#roadmap`).
- The header **Contact button is removed** (the contact section and the mail links already say it); nothing else changed in the header layout, which stays always-visible and clickable at every width.
- Section anchors get `scroll-margin-top: 76px` so the sticky header does not cover a section after a jump.

### Journey chapters
- The plus-icon toggle is replaced with a **labelled "Read more / Show less" pill** — the whole stop header remains clickable, and the control now says what it does (see chat for the reasoning you asked for).

### Footer
- "Back to top" link removed (no arrow, no sentence). Left: **Hosted on GitHub Pages**; right: **© 2026 Margaret Wanja Karacho · Juja, Kenya**, pinned to the far right.

### Underlining
- The old `.about a` / `.where a` / `.edu a` / `.org-link` rule gave every inline link a permanent teal underline; worse, at higher specificity it repainted the About CTA buttons dark-on-dark. Underlines are gone; inline links are teal-ink, bold on hover gets the underline back. Buttons are never underlined.

### About Me photo and the MK mark
- The floating portrait is reworked: it now sits **below the text**, centred, 190px (150px on phones), same rounded treatment everywhere.
- Header monogram replaced with a new **MK mark** (dark tile, white M, teal K joined at a circuit node) also written to `favicon.svg`. The profile photo lives only in About Me now.

### SKILL MAP pagination
- The table now shows **8 disciplines per page** with **Prev / 1 / 2 / 3 / 4 / Next** controls, an announced status line ("Disciplines 1-8 of 29"), `aria-current` on the active page; without JS all 29 rows render as before.

### Voluntary Research
- The floating "N4 firmware support" chip inside the Nakuja Project article is removed.

### Contact
- Copy is now exactly: **"Open to projects and collaboration. Email is the fastest way to reach me."**

### Verification
- `node --check` clean; HTML parser clean; preview and ZIP rebuilt.

## 2026-11-20 - Renames, list cells, profile photo, full-width banner, permanent nav

**Goal:** your latest corrections, straight from your message.

### Naming
- **Current Focus** is now **FOCUS MAP CHECKLIST**.
- The 29-discipline block is now **SKILL MAP**.
- The table's **Technical Core** column is now **Technical Focus** (caption and note reworded to match).
- The Ultimate Roadmap title stays as you named it.

### SKILL MAP table cells
- Where a discipline links **more than one project or lab note**, the cell now shows a compact **bulleted list** instead of middle-dot separators. Single links stay inline.

### Collapsibles (finally settled)
- **Recently Completed** is the only collapsible left (`<details>`), like you asked; it opens on click.
- The header burger menu is **removed entirely**. The full navigation (Home, Projects, Journey, Experience, Skills, Lab Notes, About, Contact) is always visible and clickable at every width, on laptop and phone alike; on narrow screens it wraps to two lines and shrinks instead of collapsing. The Malito v1 write-up page header matches.

### Profile photo
- `uploads/linkedinprofilepic.jpeg` was cropped to a face-centred square (source kept in uploads, never published raw) and saved as `images/profile.jpg`. It now appears in **two** places: as the circular **header avatar** (replacing the SVG monogram) and as a rounded **134px portrait inside About Me**, floating right of the text. Say the word if you want it only in one of the two, or larger/smaller.

### The robotic hand reaches from the wall
- The hero banner is now **full-viewport-width** (it used to be inset inside the centred 1240px container), so the arm enters from the absolute left edge of the screen on every device; the page background grey is unchanged, which is why the banner never shows a seam. On phones the text under the banner re-centres automatically. No image editing was needed: the hand already touches the left edge of the file; the inset was the layout's doing.

### Verification
- `node --check` clean; HTML parser clean; preview and ZIP rebuilt.

## 2026-11-20 - Chapter 2 rename, the roadmap table, footer + mention links, device pass

**Goal:** your round of design/content corrections, straight from your message.

### Naming and headings
- The roadmap card is now **THE ULTIMATE ROADMAP** (was "Skill Map & Current Focus"); the six-core Technical Focus card is unchanged.
- The "dangerous systems engineer" phrase in About Me is no longer bolded.
- **Chapter 2 is now "Math, Poles and Transformers?"**: a creative, almost-question title for the disillusioned-EEE chapter (you wanted "is EEE just math and boring transformers and poles?", phrased sideways). Rename freely if you want another angle.

### The 29 disciplines, now a table
- The list is replaced by an actual **table**: `# | Discipline | Technical Core | Projects | Lab Notes`. Projects and lab notes link in place (project pop-ups, `#note-*` anchors). Disciplines with no public artefact read **"None yet"**; Malito v2 and RUGE LABS items are labelled proposed / in development. Horizontal scroll on small screens; the table cannot claim mastery, it maps evidence.

### Removed the collapsibles
- "Recently completed" and the 29-discipline list are no longer wrapped in `<details>`/`<summary>`; everything is visible on load. (You said you did not like the collapsible header thingy.)

### Buttons, icons, header
- The Gmail multi-color envelope is replaced with a minimal **stroke envelope** (same language as the rest of the line icons) beside LinkedIn and GitHub.
- On laptop the full header nav stays visible and clickable; the burger (collapsed menu) only appears at 960px and below, i.e. phone territory.
- **Every mention of the three attachment companies is now clickable** wherever it appears as plain text: "Simple Electrics" lands on simpleelectrics.co.ke, "Lectrotel"/"Lectrotel Microsystems" on lectrotel.com, "Kenya Power" on kplc.co.ke. Implemented as a runtime text-node linkifier in script.js (modals included), so cards, journey stops, lab notes and the roadmap table are covered automatically; links already in place point at the company roots (Simple Electrics used to point at /homepage.html). README and MISSING-INFO linked the same way.
- **Footer**: left side now reads "Hosted on GitHub Pages" (the "Plain HTML, CSS & JavaScript" tail is removed); center stays "© 2026 Margaret Wanja Karacho · Juja, Kenya". The Malito write-up page footer matches.

### Device comfort
- Grid children can now shrink below content width (`.two-col > * { min-width: 0 }`) so the table and other wide content scroll inside their card instead of stretching the page; `min-width` guard added on the focus row too.
- The table carries `min-width: 720px` with horizontal overflow scrolling on narrow screens; font-size steps down at 760px.

### Verification
- `node --check` on journey.js, script.js, projects.js; HTML parser clean; zero downward arrows; zero em dashes; preview and ZIP rebuilt.

## 2026-11-20 - Portfolio polish: icons, rewritten About, skill map, chapter renames, Lectrotel completed

**Goal:** act on the long list of content and design corrections, straight from your message.

### Header, hero, buttons
- Removed every vertically downward arrow (chip links, journey/lab-note references). Upward and diagonal arrows kept.
- Removed the invisible banner overlay; added a proper **Email button beside LinkedIn and GitHub** (hero and contact).
- LinkedIn button now carries the **LinkedIn logo** (blue rounded square, white glyph); Email button carries a **Gmail-style envelope** (red flap, yellow body, blue and green bars); GitHub keeps its mark.
- Removed the og: description slogan and footer tagline ("Dangerously competent. Deliberately becoming." appears nowhere anymore); footer now reads "Writing poetry with components."

### About Me, rewritten in your voice
- Grammar corrected, humor and cheek kept; story intact (child opening electronics, calculator fixing, math fatigue, Lectrotel, Arduino kit). Fifth-year EEE at JKUAT; the **dangerous systems engineer** line stays, with your reasoning: a dangerous person not only understands a system, they manipulate it to do their own bidding.
- Removed: the "based in Juja" line, the graduating-year mention, the "Seven stops" style lede. The CTAs are now two equal filled buttons: **Explore my Engineering** and **Request CV**.

### Technical Focus, Current Focus, Skill Roadmap
- Technical Focus hint line removed (the six core filter buttons stay; that filter is one you liked).
- Roadmap/dream-speak intro deleted. The section is now one renamed card, **"Skill Map & Current Focus"**: **Current Focus** first (as of November 2026): RUGE LABS architecture in development (Founder, since Oct 2026); Ubuntu Server (will take over the Windows HDD partition, Planned); NAS Server (old Dell laptop being modified, coming soon, Planned); proposed fifth-year project, awaiting supervisor approval, Nov 2026 (Proposed). A collapsed **Recently completed** checklist follows (Malito v1, Cooking Oil ATM, Kids Tracker prototype, AWS CCP), then **The 29 Disciplines**, each mapped to the technical core(s) it feeds. The request for a permanent section rename is noted; final name TBD with you.
- Removed: the dual-boot repair entry, the "Embedded systems & firmware" entry, the "Next layer: C, RTOS & Embedded Linux" entry, the roadmap dream intro, and the RUGE/Ubuntu/NAS "planned" chips under Technical Director.
- **RUGE LABS**: "where" reduced to "Emerging multidisciplinary engineering enterprise"; the white highlighted Founder line is now plain body text.

### Journey
- Intro is now just "The story of my becoming."
- **Chapter renames and renumbering:** Ch1 Enrolment to JKUAT; **Ch2 Where the Light Comes From** (Kenya Power, its own chapter); Ch3 Discovering Embedded Systems (Lectrotel); **Ch4 Linux Stops Being an Experiment** (AWS & Linux); Ch5 Building the First Real System (Nakuja Project and Project Malito v1, with Malito as "continued") and Ch5 Building Systems for the Real World (Simple Electrics); **Ch6 Charting My Own Path** (RUGE LABS). Kenya Power now stands alone in Chapter 2, so the earlier "Kenya Power = Chapter 1 continued" framing is gone.
- **Lectrotel reverted to Completed** (eight weeks JKUAT requires). Story now says you completed the attachment but never utilised it to its fullest: you fell ill and were admitted to hospital. The red banner and "Incomplete" pill are gone.
- **Malito v1**: the "mostly alone" / "I did most of it" phrasing is gone; group project stated plainly; v2 stays proposed-not-approved.
- **Kids Tracker** renamed to "Light and Hope Kids Tracker Prototype".

### Experience
- Technical Director: "where" reduced to the enterprise line; the Founder line lost its white highlight; the planned-work chips are gone.
- Nakuja Project heading links straight to the repo; the separate repo chip was removed.
- **SES Leader**, **EEE Course Representative** and **Editorial Committee (certificate)** added under Leadership/Affiliations; SES Leader has no year on the site yet.

### Typography
- **All em dashes removed site-wide** (153 occurrences); titles use " - ", prose uses commas, colons, semicolons.
- All downward arrows removed; diagonal/upward arrows kept.

### Not published
- `ENE211-0259-2021 Abstract .pdf` stays unpublished (registration number inside).
- The nine component photos and the SIM900 IMEI question remain open with you.

## 2026-11-20 - Journey honesty pass: enrolment arc, Lectrotel interrupted, Malito v1 stops; logbooks removed; ATM completed

**Goal:** make the timeline match how the story actually unfolded, straight from your words.

### Engineering Journey (`journey.js`)
- **Chapter 1 retitled "Enrolment to JKUAT"** (Kenya Power stop: "Enrolment to JKUAT (continued)").
- **JKUAT stop rewritten:** you enrolled but your heart was not in EEE at first, the math was a lot, and you never developed much interest until the Lectrotel attachment. Lessons updated to match.
- **Lectrotel stop: status Completed → "Incomplete".** You did not finish the attachment, you fell ill and took a gap year, and you did not complete all the objectives. The story and a new stop note say exactly that, alongside the fact that the experience shifted and rejuvenated your energy to learn EEE. Added `.s-other` pill styling so "Incomplete" renders properly.
- **New stop added: Project Malito v1 (Chapter 5, May 2026, Microprocessors II).** Your story verbatim: first project ever; first time code uploaded from terminal to ESP32; first time using PlatformIO from the terminal; first time learning solenoid valves exist, and the first mistake (a pressure-dependent valve instead of an electrically operated one); group work where you did most of it, including buying the parts and the code; self-taught the Arduino basics. It is noted as the basis of your proposed fifth-year project, **Malito v2, Precision Irrigation of Saline Soils in Coastal Kenya** (PLC-based multi-zone irrigation with salinity monitoring), **not yet approved by your supervisor**. The stop carries the v1 rig + TFT trial photos, the write-up link and the redacted overview PDF.
- **Malito removed from the Simple Electrics stop** (it was a 4th-year Microprocessors II academic project, not the attachment). The Malito card's `journey` now points at the Malito stop; the Journey roadmap item ("Malito v2") is reworded with the same "not yet approved" caveat and stays **Planned**.
- **Cooking Oil ATM card: status Prototype → Completed**, you said one ATM was made to completion. Wording claims only that; no end-to-end test/litre-accuracy claims were invented. Kids Tracker card stays "Prototype".

### Supporting Documents (`index.html`, README, MISSING-INFO)
- **"Attachment Logbooks" category removed per your instruction.** Remaining groups: **Offer Letters** (Simple Electrics, Kenya Power), **Reports** (Kenya Power, Lectrotel, Simple Electrics), **Letters of Recommendation** (Kenya Power), six cards, all request-gated, unchanged.

### Not published
- `ENE211-0259-2021 Abstract .pdf` (Malito v2 proposal) is **not published**, it carries your registration number and your supervisor's name and is not yet approved. Mentioned in text only.
- The nine new component photos (STM32 Nucleo, Raspberry Pi 3 B+ + camera, GOOD PUMPS 12 V diaphragm pump, resistor stock, red touch-key panels, SIM900 GSM module + GPRS shield, ST-Link probe) are **not yet wired in**, which card each belongs to is still open (see chat).

## 2026-11-20 - Supporting Documents: categories + request-only; Kenya Power photo set trimmed; caption verification

**Goal:** make every supporting document “published but request-gated”, group the Supporting Documents section by type, and correct photo captions against the actual files.

### Supporting Documents (`index.html`, `styles.css`)
- Section now grouped into four labelled categories: **Attachment Offer Letters** (Simple Electrics; new **Kenya Power offer letter** pending entry, you said it is on your phone), **Attachment Logbooks** (×3), **Attachment Reports** (Kenya Power 93 pp, Lectrotel 56 pp, Simple Electrics pending), **Letters of Recommendation** (Kenya Power).
- **Nothing is hosted publicly anymore.** The two redacted report PDFs were moved from `documents/` to `uploads/redacted/` (outside the public build/zip). Their cards now offer “Request a copy ✉” (mailto) instead of a direct PDF link; the Engineering Journey stops link the same request addresses. Redacted copies are shared privately by email after redaction review.
- Kenya Power **offer letter** added as a new pending entry (category Offer Letters).
- README rewritten to document the request-gated flow and the redaction review checklist.

### Engineering Journey, Kenya Power stop (`journey.js`)
- Photo set trimmed from 17 to the **8 strongest**: nameplate, oil barrel, substation cable drum, rewinding section, OVEN NO. 2, core-limb assembly, damaged windings, wound core with bushings. The other nine remain in `images/kenya-power/`, unlisted.
- All captions and alt texts re-verified against the actual files (contact-sheet + zoomed inspection): nameplate verified (SANBIAN SCI-TECH, 3-phase 100 kVA, ONAN 50 Hz, 11000 → 433 V, Dyn11, “PROPERTY OF KENYA POWER AND LIGHTING CO.”); cable-drum truck is at a live substation; “pole-mounted transformer” caption was wrong for the actual image and the photo was dropped; REWINDING SECTION wall stencil verified.
- Large sets now render as a compact thumbnail grid in the stop panel; captions travel to the lightbox (visually-hidden figcaption).

### Other fixes
- `script.js`: core-card filter now scrolls to `#all-grid` (not `#all-projects`); Kenya Power Journey data entry restored after an editing slip.
- `projects.js`: Arduino Mega 2560 photo alt corrected (no pencil in frame).
- Arduino photo captions re-audited against the actual images (09-three-leds-alt-angle ✓ three LEDs + potentiometer on wooden desk; uno-lcd-seven-segment ✓ Uno + 16×2 LCD + red 7-segment; mega-led-keyboard ✓ Mega 2560 + red/yellow LEDs on laptop keyboard).
- `.nojekyll` / zip contents unchanged: `uploads/` (incl. `uploads/redacted/`) is never shipped.

## 2026-11-20 - Kenya Power photos assimilated; attachment reports published (redacted)

**Goal:** bring the Kenya Power attachment period (May – Jul 2023) into the portfolio with authentic photos and both JKUAT attachment reports as Supporting Documents.

### Engineering Journey, Kenya Power stop (`journey.js`, `images/kenya-power/`)
- 17 photos added with captions: transformer oil service barrel, 100 kVA nameplate (rating plate, SANBIAN SCI-TECH, ONAN, Dyn11), transformer yards and bushings, fuse cartridges, substation cable drum, rewinding section, oven no. 2, core and coil close-ups, laminations stack, damaged windings, emptied tank, wound core assembly, stacked tanks, pole-mounted transformer.
- Photos resized to ≤1600 px and recompressed (~140 KB each). The HIAB crane truck photo (02.41.02 (1)) is **excluded**, it shows identifiable faces; awaiting your decision.
- Journey stop now links the redacted Kenya Power report; the Lectrotel stop links the redacted Lectrotel report. **(Superseded 2026-11-20: both reports are now request-gated via email and removed from the public build; the photo set was trimmed to 8.)**

### Supporting Documents (`index.html`)
- **KPLC ATTACHMENT REPORT.pdf** → `documents/kenya-power-attachment-report-redacted.pdf` (93 pp): registration number on the cover blacked out (true content redaction), all metadata stripped.
- **Lectrotel Report 2024.pdf** → `documents/lectrotel-attachment-report-redacted.pdf` (56 pp): registration number on the cover blacked out; "Francis Mwangi", "George Wamathu", "Anderson" blacked out on the dedication/acknowledgment page; metadata stripped. Company owner's name kept; flag in chat if you want it removed.
- Both PDFs were scanned page-by-page (contact sheets), no photos with identifiable people found; Lectrotel front-end screenshot shows artwork only.
- Both report cards in Supporting Documents are now published ("Open PDF ↗"), matching the criteria card notice; logbooks, recommendation letter and Simple Electrics offer letter remain pending.
- Pending list reduced to six; two reports moved to published.

### Docs
- README and MISSING-INFO updated (published reports, redaction notes, photo handling, truck-photo decision pending).

## 2026-11-20 - Supporting Documents corrected

**Goal:** Supporting Documents now means attachment-grade official documentation only.

- **Removed** the Project Malito overview and the AWS Certified Cloud Practitioner credential card from the Supporting Documents section. The Malito overview PDF stays linked where it belongs, the Malito write-up page (`projects/malito-v1.html`) and the Engineering Journey ("Building Real Systems" stop). AWS Cloud Practitioner lives in Education & Certifications (with the Credly badge), and the Journey stop now links the Credly badge instead of `#documents`.
- **Added eight pending entries**, exactly the documents of attachment criteria you listed: logbooks ×3 (Kenya Power, Lectrotel, Simple Electrics), reports ×3, the Kenya Power letter of recommendation, and the Simple Electrics industrial attachment offer letter (captioned as confirming the placement, not an endorsement). All marked "Not yet published · available on request", no file is linked until it exists and has passed redaction.
- Section copy now states the criteria; README documents what counts as a Supporting Document and how to publish one; MISSING-INFO lists the eight files to supply (with redaction notes).
- No documents were invented and nothing was published: pending cards carry no buttons.

## 2026-11-20 - Arduino fundamentals photo set assimilated

**Goal:** bring the gap-year Arduino coursework (May 2025, after AWS Cloud Foundations) into the portfolio with real photos, verified against the source repo.

### The first Arduino kit and microcontroller fundamentals (`projects.js`)
- Was a placeholder ("To be confirmed"); now a **Completed** Learning entry, evidence: sketches, photos, repo.
- Date set to **May 2025 · gap year** (repo commits 6–11 May 2025); overlaps the AWS coursework period (credential June 2025), see MISSING-INFO to confirm exact dating.
- 16-photo gallery added. **9 photos are byte-identical (md5) to images in `margaretwanja/Arduino-Embedded-Foundations`** and are captioned with their lesson number: lesson 1 blinking LEDs, 3 5-bit binary counter, 5 analog read, 7 potentiometer analog read (×2), 8 if statements, 9 if statements three LEDs (+1 extra angle), 10 dimmable LEDs, 11 for-loop two LEDs.
- Not in the repo, captioned descriptively and flagged for notes: Uno breadboard shot, two-LED keyboard shot, Uno + Mega 2560 LED shots, Uno + 16×2 LCD + 7-segment shot, and two stand-alone 8-pin DIP IC flasher photos (555-style, discrete components, not Arduino).
- Context, details and stack rewritten; cores now Embedded Systems + Software Development; linked from the "AWS & Linux" Engineering Journey stop and from roadmap item 12 (Embedded Systems & Firmware).
- Paul McWhorter's YouTube channel credited in the Journey stop; repo linked after your approval (see the next entry).

### Project Malito (`projects.js`)
- The TFT display photo is added to the Malito gallery as a module trialled for Malito (v1 shipped with the 16×2 I²C LCD). It was **not** part of the gap-year Arduino set.

### Lab Notes (`projects.js`)
- New note "The first Arduino kit and microcontroller fundamentals, learning notes" summarising the eleven-sketch progression.

### Journey (`journey.js`)
- "AWS & Linux" stop now references the Arduino coursework (May 2025), links Paul McWhorter's channel and opens The first Arduino kit and microcontroller fundamentals from the stop.

### Docs
- MISSING-INFO updated: Arduino photos supplied; remaining asks are the Credly badge URL, date confirmation and notes on the unmatched circuits.

### Not changed
- Dates from repo commit history only; everything else marked for confirmation.

## 2026-11-20 - Decisions applied: repo linked, Credly badge embedded, AWS dates corrected

- **Repo linked** (user approved): the The first Arduino kit and microcontroller fundamentals card now links `https://github.com/margaretkaracho/Arduino-Embedded-Foundations` (renders on the card's "GitHub repo ↗" button in the pop-up), and the "AWS & Linux" Engineering Journey stop links it too, alongside Paul McWhorter's channel.
- **Off-repo photos kept** in the Arduino set per user: the LCD/7-segment build is captioned as an Arduino build, and both stand-alone 8-pin DIP flasher photos are captioned as part of the same self-teaching period (non-Arduino, discrete IC work). Lessons 2, 4 and 6 (which have no photos) are documented in the gallery notes and the lab note, and the repo link covers their sketches and demo videos.
- **AWS coursework dates corrected** per user: coursework **Jan – Apr 2025**, exam **passed June 2025**. Updated in Education & Certifications and the Journey stop.
- **Credly badge embedded** in Education & Certifications (official embed, badge id 17f2d6cd-12b8-4468-b288-af90e0f40949) plus a plain "View badge on Credly ↗" link for environments where the embed doesn't render (e.g., offline preview).

## 2026-11-19 - Information architecture iteration

**Goal:** improve organisation, accuracy and maintainability, not a redesign.

### Data model (`projects.js`)
- Added six approved Project Categories: **Academic, Personal, Attachment, Research, Learning, RUGE LABS** (was five; **Research** added).
- Every project now has `category` (context of origin), `context` (short origin phrase), `cores` (one or more of the six Technical Cores) and an optional `gallery`.
- Existing projects re-categorised per instruction: Malito → Academic (Microprocessors II Course Requirement); Cooking Oil ATM and Light and Hope Kids Tracker → Attachment (Fourth-Year Industrial Attachment - Simple Electrics); Nakuja → Research (Voluntary Research Contribution); NAS and Ubuntu Server → Learning (AI-assisted infrastructure learning); Dual-Boot → Learning (Linux experimentation); AC Wiring → Personal (independent practical electrical work).
- Three explicit placeholder entries added without invented details: **KiCad PCB Design Assignment** (Academic, Electrical Engineering, "To be confirmed"), **The first Arduino kit and microcontroller fundamentals** (Learning, Embedded Systems, "To be confirmed"), **Ventoy Multiboot USB Toolkit** (Learning, Linux & Infrastructure, Planned until tested).
- Statuses kept truthful: Ubuntu Server and Linux NAS remain **Planned**; placeholders claim nothing. Featured Projects are Malito, Cooking Oil ATM, Kids Tracker and Dual-Boot.
- Cover photo (`image`) is now separate from the `gallery` list; gallery entries carry `src`, `alt` and optional `caption`.

### Technical Cores are functional (`index.html`, `script.js`, `styles.css`)
- The six Technical Core cards are now buttons. Selecting one filters the Projects grid by field; clicking it again clears the filter. A filter bar announces the active core with a clear button.
- Category filter (context) and Core filter (field) combine; a friendly empty state offers to clear the Core filter.
- Core buttons are keyboard accessible (`aria-pressed`, visible focus ring) and sized for mobile.

### Project galleries and lightbox (`script.js`, `styles.css`, `index.html`)
- The pop-up now shows the cover photo plus the gallery as a responsive grid; each photo enlarges in a modal lightbox (Esc or backdrop close, focus returns to the triggering button). Single-image projects look the same as before (backward compatible).
- All pop-up/gallery images lazy-load and fall back to "Photo coming soon" if missing. No stock or AI hardware imagery.
- Cards show a small ▦ photo-count badge and the project's Technical Cores line.

### Experience section (`index.html`)
- Renamed navigation label back to **Experience**; heading is now **Professional & Research Experience**.
- The three compulsory JKUAT placements are grouped under **JKUAT Industrial Attachments** with after-Second/Third/Fourth-Year labels: Kenya Power (May–Jul 2023), Lectrotel Microsystems (Jun–Aug 2024, Gearbox, Avon Centre address retained), Simple Electrics (Jul–Sep 2026). The Lectrotel–Simple Electrics gap carries one neutral line: *Gap year, followed by AWS Cloud Foundations coursework*.
- **Nakuja** is separate under **Voluntary Research** and is not described as an attachment or employment.
- **RUGE LABS** retained under its own **Leadership** group; no invented clients or capabilities.
- **AWS Cloud Foundations / Certified Cloud Practitioner** moved to **Education & Certifications** (certification, not employment).

### Roadmap and Journey (`index.html`, `journey.js`, `script.js`)
- The 29 disciplines remain the Engineering Skill Roadmap in original order/names, framed strictly as a learning journey. Selected disciplines now link to documented projects where evidence exists (`→` links); no percentages, no auto-completion.
- Every Journey stop carries a `kind` pill, Academic coursework / Independent learning / Compulsory attachment / Voluntary research / RUGE LABS, so the story stays distinct from the factual Experience records.
- Journey links to the placeholder projects (JKUAT → KiCad PCB; Lectrotel → Arduino Fundamentals; AWS & Linux → Dual-Boot + Ventoy).

### Filters, edge cases
- All six categories always appear as filter chips in their fixed order, even when empty (a zero count shows as a dashed chip with a tooltip), so **RUGE LABS** is discoverable before its first project is documented.
- The empty state now explains exactly what is missing and offers the right reset: *"No RUGE LABS projects are documented yet, Show all projects"*, or *"No Research projects use the Linux & Infrastructure core, Clear the Technical Core filter"*.

### Docs
- README updated for the six categories, galleries, Technical Core filtering and the roadmap's evidence rule.
- Added `CHANGELOG.md` (this file) and `MISSING-INFO.md` (what I still need to supply).

### Not changed
- Light-grey-blue aesthetic, robotic-hand hero, signature, typography, responsiveness, animations, card style, visual identity, untouched.
- 29 disciplines, six Technical Cores, six Project Categories, names fixed per approval.
- No planned project was marked completed; no achievements, dates or results were invented.

## 7th pass — Palette, labelling, and the working papers (Nov 2026)

**Colour.** The accents are plain green now. `--green #128c3e`, `--green-2 #3fae62`, `--green-ink #0d6b2e`, with the map grid in green. The variable names changed too, nothing in the stylesheets says teal or emerald any more.

**Labels that follow the slides.** Every slideshow shows a caption under the photo that describes that photo, and it changes as the slideshow moves. The Simple Electrics gallery is sorted into four labelled categories, development boards (the STM32 Nucleo-144 and the blue STM32 minimal board), the blue SIM900/GPRS shields, the Raspberry Pi 3 B+ with its camera, and the tools and bench work. The Cooking Oil ATM photos and the kids tracker photos joined that stop under their own labels.

**Request a copy.** The Kenya Power and Lectrotel report links now open a small window. A visitor picks where the copy should reach them, their email or their WhatsApp number, and the request prepares itself in their mail app, ready to send. The site copy stopped mentioning redactions. The papers speak for themselves.

**Lab notes.** Each lab note card carries a thumbnail now, and the dual-boot note grew into a full write-up, "The dual-boot that fought back". It covers why Windows kept overwriting the Ubuntu boot, the BitLocker lockout and the Windows side returning as if the laptop had time travelled, the downgrade to Windows 10 and the restricted file permissions, and how the invitation to the Nakuja Project finally forced the fix.

**Malito v2.** The "Version 2" section now follows the project proposal itself. Precision Irrigation of Saline Soils in Coastal Kenya, a PLC-based multi-zone system with six coastal zones, microcontroller sensor acquisition, an HMI dashboard and a laboratory-scale prototype under Eng. Muiga. A clean typeset copy of the proposal is downloadable from the page and the archive. Not yet approved by my supervisor.

**Consistency.** Every page carries the same header and footer now, one brand and one navigation.

**Artifacts.** Rebuilt. The single-file preview is ~31.6 MB. The zip is ~39.7 MB with 149 members and no unresolved images.
