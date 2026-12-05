# TSIS #01 — Personal portfolio

Checkpoint 3 local prototype for Константин Болотнов, a KBTU Information Systems student. The assignment deadline is **6 December 2026 at 23:59:59**.

The portfolio presents the same seven sections in Kazakh, Russian, and English. It describes Basis and an independently built Java university system and links to the supplied public GitHub profile. The portfolio consists of static pages and uses GitHub for contact. The Basis case study lists the main pages, registration, sign-in, search, and filtering. The header theme choice is stored locally for the three language routes.

## Local preview

From the repository root, run the following with Python 3 installed.

```powershell
python preview.py
```

Open [the Russian-default entry page](http://127.0.0.1:8000/) or go directly to [Kazakh](http://127.0.0.1:8000/kk/), [Russian](http://127.0.0.1:8000/ru/), or [English](http://127.0.0.1:8000/en/). Press `Ctrl+C` to stop the server. The site uses system fonts and requires no package installation or build step.

## Public upload list

Copy these files into the InfinityFree document root, keeping the paths shown.

```text
index.html
404.html
kk/index.html
ru/index.html
en/index.html
assets/about-portrait.jpg
assets/basis-all-tests.jpg
assets/basis-difficulty.jpg
assets/basis-search.jpg
assets/hero-cutout-mask.png
assets/hero-portrait-yellow.jpg
assets/hero-portrait.jpg
assets/navigation.js
assets/pixelify-sans-bold.woff2
assets/pixelify-sans-OFL.txt
assets/styles.css
assets/term-deposit-campaign-outcome.png
assets/theme.js
```

Keep Git metadata, repository documentation, evidence, preview tools, and private coursework sources outside the public document root. Use the host's error-page configuration to return the static `404.html` with HTTP status 404. Verify the hosted file inventory, error-page mapping, HTTPS, and performance during T8.

## File structure

| Path | Purpose |
|---|---|
| `index.html` | Provisional Russian entry route with a direct language link. |
| `404.html`, `preview.py` | Recovery page with links to all languages and a Python standard-library loopback preview. |
| `kk/index.html`, `ru/index.html`, `en/index.html` | Localized HTML, metadata, headings, project copy, and privacy statement. |
| `assets/styles.css` | Shared typography, grid, responsive layout, and focus styles. |
| `assets/navigation.js` | Shared section tracking and language-link updates. |
| `assets/theme.js` | Shared light/dark preference and accessible toggle. |
| `assets/basis-search.jpg`, `assets/hero-portrait.jpg`, `assets/about-portrait.jpg` | Optimized screenshot and portraits. |
| `docs/assets.md`, `docs/design-notes.md` | Asset provenance, the portrait-led design, and the pre-T6 browser checks. |
| `docs/language-switch.puml`, `docs/portfolio-components.puml` | Editable PlantUML diagrams. |
| `AGENTS.md` | Editing and verification conventions. |

The seven section IDs are `intro`, `projects`, `about`, `skills`, `education`, `interests`, and `contact`. Keep them consistent across the three HTML files. Use the same section order and shared stylesheet throughout. The language links have direct destinations in HTML. With JavaScript enabled, the destinations include the current section, whether the visitor got there by selecting a section link or scrolling. The Projects call to action is an in-page link in each language. The Skills examples use matching fragments for the Java card, the three Basis views, and the term deposit case study. Gallery controls switch views in place with JavaScript enabled. Direct gallery fragments remain addressable with JavaScript disabled.

## Acceptance checks

These are expected outcomes. Record actual results separately for the build and browser used.

| Requirements and criteria | Expected outcome |
|---|---|
| FR-01, FR-03, FR-05, FR-07, FR-08 · AC-01, AC-02, AC-15 | Each direct URL displays seven sections, translated interface labels and metadata, the correct UTF-8 and page language, the exact display name, and the approved biography, coursework, activities, and goals. |
| FR-02, FR-04 · AC-05, AC-06 | Section links and the local Projects action reach the correct heading. Each language switch reaches the matching section after both a section-link visit and manual scrolling. A direct language link still opens its page with JavaScript disabled. |
| FR-06 · AC-03 · TC-03 · CI-26 | In all three languages, Basis is in development and credits the student for the main pages, registration, sign-in, search, and filtering. The companion card describes an independently built Java OOP coursework project. Its published description covers independent authorship, Java, and the course. Keep serialization pending source verification. |
| FR-10, NFR-03 · AC-04, AC-16 | Basis shows only a reviewed image when one is available, with a localized caption and meaningful alt text. A card without an approved image is complete as text. The university system card is text-only. |
| FR-09, NFR-02 · AC-07, AC-09 | Each Contact link opens `https://github.com/Konst-spec`. For the independent usability check, record whether another person using a language they understand can find Projects and open GitHub without help. |
| NFR-01, NFR-03 · AC-06, AC-08, AC-17 | Check 320, 390, 768, and 1366 CSS px for overflow and clipped content. In desktop and mobile layouts, check keyboard access, visible focus, headings clear of the header, and the agreed contrast thresholds. |
| FR-12, NFR-04 · AC-12, AC-14 | Contact includes the localized T2 privacy statement. Review source, metadata, and assets for excluded information and verify the site’s lack of portfolio accounts, contact forms, and analytics. |
| NFR-07 · AC-13 | A shared spacing change applies to all three pages. The documented preview steps work from the repository root. |
| FR-11, NFR-05, NFR-06 · AC-10, AC-11 | At launch, verify the selected InfinityFree HTTPS address, HTTP redirects, certificate and mixed content, and measure the agreed transfer size and mobile LCP on each language URL. |

For the later formal test stage, run each language separately, record at least 12 distinct executed tests, and include browser compatibility and error handling. Form testing is not applicable because Contact uses a GitHub link. Retain deployment evidence separately from screenshots shown in the project cards.

See the [design and browser verification notes](docs/design-notes.md) for the current portrait, gallery, Skills, and theme checks.

## Checkpoint 3 verification · 5 December 2026

This section records the checks of the original Checkpoint 3 prototype.

- A local loopback smoke test served `/`, `/kk/`, `/ru/`, `/en/`, the stylesheet, the script, and the Basis JPEG. Each returned HTTP 200 and matched the corresponding workspace file byte for byte.
- Static checks verified the Russian-default entry, six aligned section IDs, UTF-8 and localized metadata, direct language links, the Projects links, the exact GitHub target, localized privacy copy, and the Basis image references. The release source contains no contact forms, analytics, or credentials found by the source scan.
- JavaScript syntax passed. Simulated browser events exercised all six anchors and scroll positions, invalid fragments, repeated links, and a header resize. These results cover the navigation logic in isolation.
- The Basis JPEG was visually checked for the intended search, filters, and result and checked for private header details and image metadata. See [AS-01](docs/assets.md).
- The original Checkpoint 3 browser session could not connect to the preview. Later redesign checks verified layout, focus, switching, and image rendering. Independent usability and formal release testing remain pending.

## Pending inputs and review

- Actual teacher feedback and approval.
- Confirmation of the provisional Russian default and review of the localized wording.
- Source evidence for serialization before adding that contribution to the public copy or marking it verified under the existing IDs.
- Any further project screenshots and their publication permissions. See the asset register for the Basis image review.
- The free InfinityFree address, public deployment checks, and screenshots of the launched portfolio. Configure the host to serve the static `404.html` with HTTP status 404 and verify an unknown path after deployment.

## Content still pending

The Basis implementation language, framework, and database are pending confirmation. A Java walkthrough is pending verified details or an approved screenshot.
