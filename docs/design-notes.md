# Portrait-led portfolio design

## Current layout

- On desktop the localized name, KBTU panel with Projects link, and three-row profile panel are centered vertically beside the stepped portrait. On narrow screens they stack above the horizontal pixel title and artwork.
- Pixelify Sans Bold is self-hosted for the decorative PORTFOLIO word. Its desktop size follows the portrait frame. The stepped shadow and outline use CSS, and reading copy uses the system sans-serif.
- The header distinguishes section hover and focus with rounded highlights and marks the selected language. Basis is the larger case study, while the Java system occupies a smaller panel. Education and interests use compact panels. Panel lift is limited to fine pointers with hover and motion enabled.
- The hero uses the blue portrait in light mode and the yellow portrait in dark mode. Both exports share the same dimensions and framing.
- Basis pairs the contribution summary with a three-view gallery. The controls and Skills examples use shared fragments in all locales. The Java card remains a compact example of independent OOP coursework.
- About Me places the natural portrait and three-stage story beside a column of facts. The new Skills section sits between About Me and Education. Skills examples are links and the remaining pills are labels.
- All existing section IDs and the GitHub destination carry forward. The reading-position tracker includes Skills and preserves direct project fragments during language switches. Native anchors and the sticky-header offset keep linked targets in view. Smooth scrolling follows the reduced-motion preference.

See the [asset register](assets.md) for the portrait and font sources.

## Term deposit case study verification · 5 December 2026

- Added a third card below the existing project row. Basis remains the featured card. The case study uses the aggregate chart in AS-13, a localized caption, and the UCI dataset credit. The scikit-learn pill points to its matching fragment in all three languages.
- Verified 18 combinations in the ChatGPT in-app browser on Windows across the three languages, light and dark modes, and 320, 390, and 1366 px viewport widths. The chart loaded in every view, the card cleared the sticky header, and there was no horizontal overflow. The chart follows the copy on mobile and sits beside it on desktop.
- Tab reached the scikit-learn link with visible focus. Enter opened the new card under the header at 390 and 1366 px in each locale. The language links kept the card and theme selected. A separate test reached the card by scrolling up from About Me and switched from English to Kazakh while retaining the project destination.

## Gallery, header, and coursework checks · 5 December 2026

- **Reproduction.** At 1200 px, Contact wrapped onto its own row in Russian and the final two section links wrapped in Kazakh. At 390 px on the Kazakh page, clicking the second-row gallery control moved the gallery controls about 49 px. Shorter captions also moved the following section up by 21 px.
- **Gallery.** With scripts enabled the controls update the fragment and selected screenshot without native anchor scrolling. The gallery reserves the tallest localized caption height. The featured card remains stationary under the pointer. At 390 and 1200 px, click and Tab/Enter tests in all three languages kept the same measured scroll position, control position, gallery height, and following section position. Browser Back and Forward restored the corresponding frame. Switching to Russian from the difficulty frame retained that frame.
- **Direct links.** At 390 px all three Basis pills opened their corresponding frame in all three languages with scripts enabled and with scripts blocked by a local response header. The focus targets cleared the header. Native gallery controls also selected the corresponding frame in the script-free fixture.
- **Header.** Checked all three languages at 320, 390, 768, 1150, 1200, and 1250 px in the ChatGPT in-app browser on Windows. The desktop checks at 1150, 1200, and 1250 px had all seven section links on one row. Mobile uses a separate controls band with two rows of section links in the tested widths. All 11 header controls took visible keyboard focus at 320 and 1200 px in every locale. After scrolling from Education to Skills in Russian, switching to Kazakh opened Skills.
- **Content.** All three pages show four skill groups and 14 course names in four categories. Skills describes personal experience. The Basis language, framework, and database remain pending confirmation.

## Content and gallery verification · 5 December 2026

- **Responsive layout and portraits.** Checked Kazakh, Russian, and English in the ChatGPT in-app browser on Windows at nominal 320, 390, and 1366 px widths in both themes. All 18 combinations retained the seven aligned sections, visible language choices, readable copy, and zero horizontal page overflow. The visible blue and yellow portraits decoded with identical frame dimensions at each width. A desktop screenshot confirmed the yellow face, glasses, and pixel edges against graphite.
- **Gallery and keyboard focus.** Ran all three controls at 320 px in every language, with pointer clicks and keyboard Tab and Enter. Each state showed one decoded image with a localized caption and alt text. Observed 3 px navy focus outlines in light and yellow focus outlines in dark, plus the matching selected fills. Rechecked the direct Difficulty Filter view at all three widths in each language and used Enter again at 320 px. Both rows cleared the sticky header.
- **Skill links.** Activated the Java, Search, and Filtering links in each language at 320 and 1366 px. They reached the corresponding Java card or gallery view below the header.
- **Language and theme.** Switched languages after clicking Skills and again after manually scrolling to About Me at desktop and narrow widths. The destination followed the visible section and the preference remained selected. Switching languages from the Difficulty Filter also retained its selection and dark mode.
- **Scope.** The loopback preview returned HTTP 200 for the three routes and the gallery exports. The contact link target was checked in each locale. Physical touch, independent usability, and formal T6 and public hosting checks are separate.

## Light and dark theme verification

Checked in the ChatGPT in-app browser on Windows on 5 December 2026.

- Kazakh, Russian, and English passed at 320, 390, and 1366 CSS px in both themes. The toggle fit, reading copy stayed within the page, and the desktop group centered beside the portrait. The portrait cutouts showed the active background.
- At 390 and 1366 px, all 13 controls in each language and theme reached visible keyboard focus. Enter changed the localized theme toggle and its pressed state in both directions.
- At both tested interaction widths and in both themes, the mobile Projects CTA and desktop top-bar Projects link scrolled smoothly. Switching languages from Projects and then from a manually scrolled Contact view preserved both the corresponding section and the selected theme. Dark also survived a reload.
- Basis retains its verified sign-in contribution. The Java card now describes independence, Java, and OOP coursework. See the current CI-26, FR-06, AC-03, and TC-03 check in the README.

## Poster polish verification

Checked in the ChatGPT in-app browser on Windows on 5 December 2026.

- Checked Kazakh, Russian, and English at 320, 390, 864, 1366, and 1920 CSS px. All 15 views loaded the stepped portrait and kept reading text within the layout. The word was horizontal at mobile widths and occupied about 89% of the portrait frame height at desktop widths, with an 8 CSS px gap to the frame.
- At 320 and 1366 px, all 12 links in each language showed a visible keyboard outline. Navigation, language, and CTA focus states used background fills without underlines. Pointer checks confirmed the CTA and top-bar hover backgrounds. The desktop introduction panel lifted by 3 CSS px.
- Observed intermediate scroll positions from both the top-bar links and the CTA, followed by the expected fragment and sticky-header clearance. Six switches after animation retained Projects. Six switches after scrolling to Contact retained Contact despite the earlier Projects fragment. An initial direct Education fragment also cleared the header and linked to the equivalent section.
- In a temporary browser fixture that forced the reduced-motion CSS branch, the CTA landed immediately and the panel had no hover movement. In a separate script-free fixture, the Education anchor and Kazakh language link worked. These checks used viewport overrides and fixtures, with no system accessibility setting changed.

## Stepped-portrait verification

Checked in the ChatGPT in-app browser on Windows on 5 December 2026.

- Opened Kazakh, Russian, and English at 320, 390, 768, and 1366 CSS px. All 12 combinations had no horizontal page overflow or clipped reading copy. All three language links fit, the current language was marked, and the stepped portrait and local font loaded.
- At 320 and 1366 px, tabbed through all 12 links in each language. Each showed its focus outline, and all six navigation links also showed the rounded focus highlight. The Projects link showed the hover highlight with pointer input in each language.
- At 320 and 1366 px, switched languages from Projects reached by clicking, and from Contact reached by scrolling away from Projects. Each switch kept the corresponding section in view.
- Confirmed informational cards use the default cursor and stay out of the tab order. Reviewed the CSS rule that limits panel motion to hover-capable fine pointers with reduced motion off. Physical-touch and reduced-motion mode were not exercised in this browser.

## Earlier pre-T6 browser verification

Checked on 5 December 2026 in the ChatGPT in-app browser on Windows.

| Check | Actual result |
| --- | --- |
| Layout at 320, 390, 768, and 1366 CSS px | All 12 language and width combinations had zero horizontal page overflow. The name and all three language choices fit. The introduction and Projects link were above the artwork at 320 and 390 px. At 768 and 1366 px the artwork was to the right, while Basis was about 2.3 times as wide as the Java card. |
| Crops and image loading | Both portraits and the Basis screenshot decoded in every language and width combination. Visual checks at 320 and 1366 px showed the hero face and the glasses gesture within the crop, and the upright About portrait next to readable text. Each locale had alt text for all three images. |
| Keyboard focus | At 320 and 1366 px, all 12 links in each locale received a visible 3 px focus outline. The sticky header cleared focused content links. |
| Section-aware switching | At 320 and 1366 px, all six switches after clicking Projects opened the equivalent Projects section. In six further switches after scrolling to Contact, the target opened Contact despite the old Projects fragment. The target heading was visible in both cases. |
| Projects links and contact | All three localized Projects links opened the current-language Projects section at 320 px. All three GitHub links still pointed to the verified T5 profile URL. |

These were redesign checks in one browser with viewport overrides. Formal T6 and physical-device checks remain pending.
