# AGENTS.md

Static personal portfolio for Margaret Karacho. Plain HTML/CSS/JS, served by GitHub Pages from the repo root of `main` (`margaretkaracho.github.io`). No package manager, build step, test suite, or CI. Pushing to `main` publishes the live site. Keep `.nojekyll`.

`HOW-TO-UPDATE.md` explains the editorial workflow; `README.md` is intentionally empty (the owner cleared it on Dec 15 2026). `CHANGELOG.md` and `MISSING-INFO.md` are long, partly historical records. When they disagree with the code, trust the code.

## Run and verify

- Preview: `python3 -m http.server 8000` in this directory, open http://localhost:8000. Opening `index.html` directly also works.
- Check JS syntax after edits: `node --check script.js && node --check projects.js && node --check journey.js`.
- There is no test suite or HTML validator. Verify by loading the site and checking the affected cards, filters, modals, journey stop, and browser console.
- `?edit` (e.g. http://localhost:8000/?edit) marks project cards that still lack a cover photo.

## Where content lives

- `projects.js` — `PROJECTS` and `LAB_NOTES` data (cards, galleries, write-up links).
- `journey.js` — `JOURNEY`, the ten Engineering Journey stops.
- `index.html` — static CV copy, nav, skill map table, roadmap, Supporting Documents; loads the three JS files at the bottom.
- `script.js` — renders cards, journey, notes, filters, modals and lightbox; also applies `photo-crops.json` framing and the CV open-and-download behaviour. Edit for behaviour, not content.
- `projects/*.html` — standalone write-ups; `projects/malito-v1.html` is the template for new ones. Every write-up ends with the TELOS footer and, where applicable, the reference panel (`Related projects`, `Related lab notes`, `External link`, `Supporting documents`).
- `styles.css` — colours are CSS variables in `:root` at the top.
- `images/`, `documents/` — public assets. `documents/project-malito-main.cpp` is published firmware; `documents/arduino-sketches/` holds lesson code.
- `photo-tuner.html` — standalone framing tool; writes `photo-crops.json` (`{"path": {"x":0,"y":0,"zoom":1,"rotate":0}}`).
- `photo-crops.json` — runtime framing data applied by `script.js`; keys are site-root paths with leading `../`/`./` ignored.
- `HOW-TO-UPDATE.md` — the owner's terminal guide.
- `portfolio-preview.html` — 33 MB generated single-file snapshot with assets inlined. Do not hand-edit; no generator script exists in this checkout, so it will not update when source files change.

## Data rules that break rendering or links

- `category` must be exactly one of: `Academic`, `Personal`, `Attachment`, `Research`, `Learning`, `RUGE LABS`.
- `cores` must use the exact names in `CORE_ORDER` in `script.js`: `Systems Engineering`, `Embedded Systems`, `Electrical Engineering`, `Linux & Infrastructure`, `IoT & Connectivity`, `Software Development`, `Fabrication & Manufacturing` (7, not the "six" in README).
- IDs are cross-referenced (`projects: [...]`, `journey`, `lab`, `#project-…`, `#stop-…`, `#note-…`). Renaming one means updating every reference.
- Statuses are free text but styled by prefix in `statusClass()` in `script.js`; do not invent near-duplicates. Projects currently use `Completed`, `Product built`, `Prototype`, `In development`, `Proposed`. Journey stops use `Completed`, `In progress`, `Planned`.
- `featured: true` should remain five or fewer (currently five); the featured row shows four in `FEATURED_ORDER`.
- Every CSS/JS reference carries `?v=YYYY-MM-DDx`. Bump every stamp when an asset changes; never tell the user to clear cache instead.
- Plain mentions of JKUAT, Kenya Power, Lectrotel, Simple Electrics, RUGE LABS, Nakuja and KETRACO/Suswa are auto-linkified at render time. No manual links needed in data.

## Editorial and privacy constraints (hard)

- This is a real person's CV. Never invent dates, specs, results, or achievements. Unknown facts stay "To be confirmed" or "None yet"; mark a project `Completed` only with documented evidence. Infrastructure stays `Proposed`/`Planned` until built and tested.
- Everything committed is public. `documents/` may contain only approved, redacted files. Never commit `uploads/` or original/unredacted scans; there is no `.gitignore`.
- Redact before publishing: phone numbers, registration/ID numbers, home addresses, signatures, supervisor/client details, serials/IMEIs, MAC addresses, credentials/tokens, and identifiable people.
- Supporting Documents are request-only: keep `mailto:` "Request a copy" buttons. Do not add direct `documents/*.pdf` links unless the owner explicitly opts in.
- Keep "gap year" neutral. Never add medical or private personal detail.
- Add an entry to `CHANGELOG.md` for site changes, and clear supplied items in `MISSING-INFO.md`.

## Known issues

- README is stale on some counts/words: 30 skill-map disciplines (not 29), 7 Technical Cores, and infrastructure projects use `Proposed` rather than `Planned`.
- `build_preview.py`, `crop_photos.py` and the exported ZIP are not present in this checkout; `portfolio-preview.html` is therefore a stale snapshot.
