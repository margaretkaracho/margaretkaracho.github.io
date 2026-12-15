# Margaret Karacho: Career Portfolio

Live site: https://margaret-karacho.github.io

Plain HTML, CSS and JavaScript. No build step, no frameworks, nothing to install.

The header is centred: a large hexagonal MK node mark above the name, a short visible nav beneath it, and a **Sections** button for a flat list of the whole page. The Sections list includes About; it does not include Professional Experience or a separate Contact entry (Contact stays in the pre-existing Contact section and footer).

## Folder map

| File / folder | What it is | Edit it? |
|---|---|---|
| `index.html` | Page structure and CV text: about, experience, skills, education, documents | For text changes |
| `journey.js` | The nine stops of the Engineering Journey: dates, status, story, lessons, photos, documents | **Yes** |
| `projects.js` | Project cards, pop-ups and the `LAB_NOTES` list | **Yes** |
| `script.js` | Builds the cards, journey, notes and pop-ups from the data files | No |
| `styles.css` | Colours (top of the file), fonts, layout | Rarely |
| `images/` | The banner and project photos | Upload photos here |
| `projects/` | Long write-up pages, one HTML file per project (`malito-v1.html` is the template) | Duplicate for new write-ups |
| `documents/` | Redacted attachment evidence (reports, letters) and project PDFs | Only checked, redacted files |
| `CHANGELOG.md` | What changed in each iteration | Add an entry when you change the site |
| `MISSING-INFO.md` | Information and photographs still needed | Clear items as you supply them |
| `favicon.svg` | Browser-tab icon | No |
| `.nojekyll` | Tells GitHub Pages to serve files as they are. Keep it. | No |

## Status words (use these exactly)

- **Completed**: finished and documented.
- **Product built**: a finished, working product; not used for ordinary completed work.
- **Prototype**: built and demonstrated at prototype level.
- **In development**: active work now.
- **Planned**: on the roadmap, not yet built or tested.
- **To be confirmed**: placeholder entry; details awaiting information. No dates, results or achievements are claimed.

## Filtering: contexts and Technical Cores

Every project has a `category` (one of: **Academic, Personal, Attachment, Research, Learning, RUGE LABS**) describing where the work originated, and a `cores` list (any of the six Technical Cores) describing the fields involved. Visitors filter by context with the buttons under Projects, or by Technical Core with the Technical Core buttons under Projects, or by clicking a Technical Core card higher up; the two filters combine. Status labels are independent of both.

## The Engineering Skill Roadmap

The 29-discipline **SKILL MAP** inside **Technical Focus** in `index.html` is a table: `#`, `Discipline`, `Technical Focus`, `Projects`, `Lab Notes`, paginated **eight disciplines per page** with Prev/Next controls. It is **not** a filter and **not** a mastery claim. Only link a discipline to a project or a lab note when there is real documented evidence; cells with no public artefact read "None yet".

Infrastructure stays **Planned** until it has been built *and* tested. The Ubuntu Server and Linux NAS are currently Planned.

## Publishing (website only, no terminal)

1. Sign in to github.com as **margaret-karacho**, then **New repository**.
2. Name: `margaret-karacho.github.io` (exactly). Public. Do **not** tick "Add a README". Create.
3. On the empty repo page click **uploading an existing file** and upload these items only:
   `index.html`, `styles.css`, `script.js`, `projects.js`, `journey.js`, `favicon.svg`, `.nojekyll`, `README.md`, and the folders `images/`, `projects/`, `documents/`. Commit.
4. **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, / (root) → Save.**
5. Wait 1–2 minutes, then open https://margaret-karacho.github.io (use Ctrl+Shift+R on the first visit).

**Do not upload the `uploads/` folder or any original, unredacted file.** Everything in a public repository can be read by anyone.

## Adding a photo to a project (or a whole gallery)

1. Repo → `images` → **Add file → Upload files** → drop the photo → Commit. Name it in lowercase with hyphens, under about 500 KB, landscape.
2. Repo → `projects.js` → pencil icon → set `image: "images/that-file.jpg"` for the card cover, and/or add entries to the project's `gallery` list:
   ```js
   gallery: [
     { src: "images/malito-wiring.jpg", alt: "Close-up of the Malito sensor wiring on the header tank", caption: "Flow sensor wiring, May 2026." }, { src: "images/malito-rig-front.jpg", alt: "Front view of the Project Malito test rig", caption: "The full rig in the JKUAT lab." }
   ], ```
   `alt` describes the photo for screen readers; `caption` is the line shown under it. Both optional but encouraged. The cover photo (`image`) also appears in the pop-up gallery automatically. Clicking any photo enlarges it.

Open `https://margaret-karacho.github.io/?edit` to see which cards still need a photo.

## Updating the Engineering Journey

Open `journey.js`. Each stop is one block between `{` and `},`. Edit the text, dates, status, photos or documents, then Commit. To add a stop, copy a block and keep the order you want (the map and the list follow the order in the file).

Journey stops can link to projects by id (`projects: ["malito"]`). Those ids are the same as in `projects.js`.

## Adding a write-up (Lab Note)

1. Duplicate `projects/malito-v1.html`, rename it, and edit the text and photos.
2. In `projects.js`, add an entry to `LAB_NOTES` with `link: "projects/your-file.html"`, and set `link:` on the matching project.

## Ticking the roadmap

In `index.html`, find `<ul class="roadmap">`. Each item is `done` (completed), `doing` (in development) or `todo` (planned). Change the class when the status changes.

The 29-discipline skill map is the paginated `.skill-table` inside the **Technical Focus** card in `index.html`. Edit the discipline names there and keep the 01–29 numbering.

## What counts as a Supporting Document

Only documentation for the **three compulsory JKUAT attachments** (and letters that accompany them) belongs in the Supporting Documents section:

- Industrial attachment offer letters, [Simple Electrics](https://www.simpleelectrics.co.ke/), [Kenya Power](https://www.kplc.co.ke/) (confirm placements only; **not** recommendations or endorsements)
- Industrial attachment reports, [Kenya Power](https://www.kplc.co.ke/), [Lectrotel Microsystems](https://www.lectrotel.com/), [Simple Electrics](https://www.simpleelectrics.co.ke/)
- [Kenya Power](https://www.kplc.co.ke/), letter of recommendation

Project write-ups and project PDFs (e.g. the Malito overview) are linked from their project card or write-up page, never from Supporting Documents. The AWS Cloud Practitioner credential lives in Education & Certifications, not here.

**Nothing in Supporting Documents is hosted on this site.** Each card either says “Not yet published · available on request” (not yet supplied or not yet redacted) or offers a “Request a copy ✉” mail link. Redacted copies are kept outside the public build in `uploads/redacted/` and are shared privately by email after a redaction review, never linked directly.

## Making a document requestable

1. Redact the file first (see below). Keep the redacted copy in `uploads/redacted/`, never in `documents/` or any public folder.
2. In `index.html`, give the card a `<a class="btn-outline" href="mailto:karachomargaret@gmail.com?subject=Request%3A%20…">Request a copy ✉</a>` button. Do not add an `<a … href="documents/….pdf">Open PDF</a>` link unless the site owner explicitly opts in to public hosting.
3. If the site owner opts in to public hosting, put the redacted PDF in `documents/` and swap the mailto button for a plain `Open PDF ↗` link.

## Publishing a document (redaction review)

Before any copy is shared, publicly hosted or emailed:

- Remove phone numbers, student or registration numbers, ID numbers, home addresses, signatures, supervisor details and personal contact details.
- Use real redaction (remove the text itself, not a black overlay), then verify the text layer afterwards.
- Check the file's metadata and any embedded links; strip metadata.
- Check every page for photos with identifiable people.
- Add or update the card in the Supporting Documents section in `index.html` (attachment evidence only, see above).


## Keep out of any public repository

- Wi-Fi passwords, Blynk auth tokens, M-Pesa / Daraja keys, Cloudflare tokens. Use `secrets.h` and `.gitignore` for firmware.
- Phone numbers, home addresses, student registration numbers, ID numbers.
- Photos of other people without permission, client-confidential boards.

## Credits

- Pinout diagram (`images/esp32-pinout.jpg`): mischianti.org, CC BY-NC-ND, unmodified.

## Local preview

Double-click `index.html`, or run `python3 -m http.server 8000` in this folder and open http://localhost:8000.
