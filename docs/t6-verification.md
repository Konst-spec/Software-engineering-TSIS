# TSIS #01 · T6 testing and quality verification

**Executed 5 December 2026, Asia/Qyzylorda.** Assignment deadline: 6 December 2026 at 23:59:59.

| Build | Commit | Scope |
| --- | --- | --- |
| B0 | `ee070a54bbebf96f110e80ad85197cfded7f3d0b` | Approved portfolio committed before T6. Full local baseline suite. |
| B1 | `ffdc4e7670721fa52d3ec10dbbc96487476babdc` | Missing route and image fixes. Fault and regression retest. |
| B2 | `a52a4e774c2dff3e2fd98d939738f142d182abd5` | Final source tested during T6. Case-study anchor fix and targeted regression checks. |

Tests used Git archive exports of the named commits. B0 used its documented Python HTTP server. B2's documented `python preview.py` command served the same bytes as the final export at the root, at all three language routes, and for all referenced asset types. Each deliberate missing route returned HTTP 404 with the committed recovery page. The commits contain the source, design records, and reviewed asset exports. The original notebook and private source files stayed outside Git.

The baseline and retest count is **22 distinct tests with an actual result**. This includes one partial compatibility case. Repeated language, width, and build runs count once per test ID. Three cases are pending and the contact-form case is not applicable.

The [T7 decision and verification record](t7-verification.md) documents the later source commit, immediate-switch and accessibility retests, exact release preflight, and the combined script and image failure limitation. The T6 build labels and original evidence remain historical.

## T1 acceptance traceability

The matrix uses the revised T1 acceptance IDs and the T2 additions TC-18 to TC-20. Later approved changes added Skills and the term deposit case study, localized the English display name, and specified the Java card's independent coursework description. Serialization remains an unverified content claim.

| Criterion | Requirements | Test IDs | Actual result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-05, FR-07 | TC-01, TC-05–07 | **Pass.** Correct display names by locale, school, Java background, KBTU program, and relevant courses. |
| AC-02 | FR-08 | TC-02 | **Pass.** Gym, chess, machine learning career goal, deep learning, and internship appear in each language. |
| AC-03 | FR-06 | TC-03 | **Pass.** Basis credits the approved contributions and is in development. Java shows independent OOP coursework, and the team card states the individual contributions and held-out metrics. |
| AC-04 | FR-10, NFR-03 | TC-04, TC-23 | **Pass.** Approved project figures load and have localized captions and alt text. |
| AC-05 | FR-01, FR-02 | TC-08, TC-19, TC-25, TC-26 | **Pass locally after scrolling settled.** B2 preserved the case-study anchor in settled runs. Immediate-switch coverage was added in T7. |
| AC-06 | FR-02, FR-04, NFR-01 | TC-09, TC-19, TC-21, TC-24 | **Pass at local browser widths.** All required widths and anchors passed. Physical phone testing is pending. |
| AC-07 | FR-04, FR-09, NFR-02 | TC-11 | **Pending.** Independent reviewer has yet to try the tasks. |
| AC-08 | FR-02, FR-04, FR-09, NFR-03 | TC-10, TC-12, TC-23, TC-25 | **Pass locally.** Visible focus and keyboard activation confirmed for navigation, language, contact, and project controls. |
| AC-09 | FR-09 | TC-12, TC-19 | **Pass.** GitHub opened from each language, and all six invalid fixture variants were rejected by the release check. |
| AC-10 | FR-11, NFR-05 | TC-15 | **Pending.** Public host, sign-in-free access, redirects, certificate, and mixed content. |
| AC-11 | NFR-06 | TC-16 | **Pending.** Deployed transfer size and median mobile Lighthouse LCP. |
| AC-12 | NFR-04 | TC-14 | **Pass in local scope.** Release content and eight images reviewed, with no excluded data, portfolio forms, or analytics found. Public-host requests remain pending. |
| AC-13 | NFR-07 | TC-17 | **Pass.** Documented preview worked, and the same spacing change applied in all three test pages. |
| AC-14 | FR-12, NFR-04 | TC-13, TC-14 | **Pass locally.** All three privacy statements match the portfolio's implemented contact and analytics behavior. |
| AC-15 | FR-01, FR-03, NFR-03 | TC-05–07, TC-18 | **Pass in the primary browser.** Direct routes rendered seven aligned sections, appropriate metadata and language declarations, and UTF-8 text. Cross-engine verification is pending. |
| AC-16 | FR-06, FR-10 | TC-04, TC-19 | **Pass.** The ordinary Java card is complete as text, and forced image failures on B1 and B2 left readable project descriptions with scripts enabled. The simultaneous script and image outage is documented in T7. |
| AC-17 | NFR-03 | TC-10 | **Pass for rendered interface text measured on B0.** Minimum ratios were 6.747:1 for normal text and 11.267:1 for large text. |

## Test execution log

**C** means ChatGPT in-app browser on Windows with Chromium UA version 158.0.0.0. Viewport widths are CSS viewport overrides. **S** means Python and source inspection on Windows. Physical device and native Firefox results are pending.

Evidence references point to [baseline browser observations](t6-evidence/baseline-browser.json), [baseline fixture observations](t6-evidence/baseline-fixtures.json), [baseline source audit](t6-evidence/ee070a5-source-audit.json), [B1 browser retests](t6-evidence/fixed-browser.json), [B2 browser retests](t6-evidence/final-browser.json), [B2 source audit](t6-evidence/a52a4e7-source-audit.json), and [B2 HTTP results](t6-evidence/final-http.json).

| Test | Build and environment | Expected result | Actual result and status | Evidence |
| --- | --- | --- | --- | --- |
| TC-01 · Biography and education | B0/B2, C and S, kk/ru/en | Correct name, KBTU program, Java background, school, and relevant coursework | **Pass.** Verified all baseline facts and local display names in the three routes. | Baseline browser `content`, B2 source audit `locales` |
| TC-02 · Interests and goals | B0/B2, C and S, kk/ru/en | Gym, chess, ML developer, deep learning, and internship goals | **Pass.** All five details present in equivalent localized copy. | Baseline browser `content`, B2 source audit `locales` |
| TC-03 · Project content | B0/B2, C and S, kk/ru/en | Basis development and contributions, independently built Java OOP project, approved team case study | **Pass.** Three cards present. Basis lists main pages, registration, sign-in, search, and filtering. Java remains text-only, and term deposit copy includes individual work and positive-class metrics. | Baseline browser `content`, B2 source audit and browser `layout` |
| TC-04 · Approved image and text-only states | B0/B2, C and S, kk/ru/en, 390 and 1366 px | Approved figures display with localized alternatives. A project without an approved image remains complete as text. | **Pass.** Three Basis views and the aggregate chart have localized captions and alt text. Java has a complete text-only card. Error-injected image states were tested separately in TC-19. | Baseline browser `content`, `gallerySettled`, B2 browser `gallery` |
| TC-05 · Kazakh direct route | B0/B2, C and S | /kk/ loads Kazakh headings, labels, metadata, and UTF-8 text | **Pass.** Declared kk, seven section IDs, Kazakh text and metadata. | Baseline browser `content.kk`, B2 layout and HTTP |
| TC-06 · Russian direct route | B0/B2, C and S | /ru/ loads Russian headings, labels, metadata, and UTF-8 text | **Pass.** Declared ru, seven section IDs, Russian text and metadata. The root also opened /ru/. | Baseline browser `root` and `content.ru`, B2 layout and HTTP |
| TC-07 · English direct route | B0/B2, C and S | /en/ loads English headings, labels, metadata, and UTF-8 text | **Pass.** Declared en, seven section IDs, English text, titles and metadata. | Baseline browser `content.en`, B2 layout and HTTP |
| TC-08 · Section-preserving language choice | B0 and B2 targeted retest, C, 390 and 1366 px | Both alternate routes keep the reading section after a section click or scrolling | **Pass.** B0 had 42 desktop and six mobile link-based switches, plus 12 scroll-based switches across the six language directions. B2 also kept the case-study fragment in nine settled checks. Switching before a pending scroll settled was tested in T7. | Baseline browser `switchClicks`, `switchScroll`, B2 browser `cases` |
| TC-09 · Responsive navigation | B0/B2, C, 320/390/768/1366 px | No clipping or horizontal overflow. All links reach targets below the header. | **Pass in emulation.** 84 anchor checks cleared the header on B0. All locale and width combinations checked on B2 had zero horizontal overflow and visible header controls. Physical touch is pending. | Baseline browser `layout`, `sectionLinks`, B2 browser `layout` |
| TC-10 · Keyboard and contrast | B0, B1 gallery focus regression, C, kk/ru/en, both themes | Tab and Enter work with visible focus. Contrast ≥4.5:1 normal and ≥3:1 large. | **Pass.** All 11 header controls showed focus at 320 and 1366 px in every locale. Section, language, and GitHub links activated with Enter. Computed rendered contrast passed in 12 width/theme/locale views. Decorative artwork and text baked into images were outside the text ratio measurement. | Baseline browser `focus`, `contrast`, `github`, B1 browser `regression` |
| TC-11 · Independent usability | B2, another person | Reviewer using a language they understand finds Projects and opens GitHub unaided | **Pending.** Prepared the protocol below. The added section-preservation task has its own outcome. | Blank log below |
| TC-12 · GitHub | B0/B1, C, kk/ru/en | Portfolio contact opens the supplied public profile | **Pass.** Activated the contact link from all three locales on both builds. Received the Konst-spec GitHub profile at the exact URL. B2 source audit confirms all addresses unchanged. | Baseline and B1 browser `github`, B2 source audit |
| TC-13 · Privacy wording | B0/B2, C and S, kk/ru/en | Localized notice matches absence of forms and analytics and identifies GitHub's privacy policy | **Pass locally.** Each Contact section states both facts. | Baseline browser `content`, B2 source audit |
| TC-14 · Privacy audit | B0/B2, S and visual browser inspection | No excluded content, notebook, identifiers, credentials, forms, analytics, or private metadata in site files | **Pass locally.** Reviewed file list, asset register, rendered content and linked image exports. Scanned eight image files and the source. Portfolio document requests are same-origin resources, with the external contact and dataset reached through user links. The host's behavior remains unverified. | Baseline and B2 source audits, B2 HTTP, `docs/assets.md` |
| TC-15 · Public HTTPS | B2, deployed browser | Correct redirects, sound certificate, no sign-in or mixed content in all locales | **Pending.** InfinityFree address and public deployment pending. | No hosted evidence |
| TC-16 · Hosted performance | B2, agreed mobile Lighthouse settings | ≤1 MB total transfer including lazy images and median LCP ≤2.5 s from three runs per locale | **Pending.** Local runtime file inventory was 647,505 bytes across all language pages and assets. No hosted transfer or mobile Lighthouse measurement was taken. | B2 audit `app_file_bytes` |
| TC-17 · Preview and shared styles | B0/B1/B2, S and C, kk/ru/en | Documented local preview works and one common spacing edit affects each locale | **Pass.** Fixture changed shared header padding from 10.4 px to 21 px across all three pages. The final preview served 18 byte-matched responses including two intentional 404s. | Baseline fixtures `spacing`, B1 browser `spacing`, B2 HTTP |
| TC-18 · Browser compatibility | B0–B2, C on Windows | Layout, navigation, switching, and contact work in a second browser when available | **Partial.** Primary Chromium pass for all three locales. Native Firefox started but the Windows automation stopped because its Firefox URL policy could not be enforced. Managed Edge and Chrome were unavailable. Firefox/Gecko and physical mobile browser coverage are pending. | Baseline browser layout, switches, GitHub, and compatibility attempts |
| TC-19 · Error handling | B0–B2, C and S, kk/ru/en | Unknown route offers valid languages, invalid fragment shows Introduction, missing images leave readable cards, invalid GitHub URLs get flagged | **Pass after fixes in local scope.** B0 unknown route and image fallbacks failed. B1 and B2 recovered from both image failures with scripts enabled. Combined failure with scripts blocked was outside these T6 runs. Each recovery link opened the right locale, and two B2 unknown routes returned the 404 page. Each invalid fragment returned to Introduction. Six missing or incorrect local contact URL variants failed the exact-contact check as expected. Hosted 404 routing remains pending. | Baseline browser `errors`, baseline fixtures, B1 `missing` and `recovery`, B2 `faults`, HTTP and source audit |
| TC-20 · Contact-form testing | All builds | Contact uses GitHub | **Not applicable.** Excluded from execution count. | TC-12 and TC-14 |
| TC-21 · Smooth navigation | B0/B1, C, kk/ru/en, 390 and 1366 px | Projects CTA preserves the fragment and lands below header. Reduced-motion CSS allows immediate positioning. | **Pass.** Intermediate positions observed in all six normal-motion checks. The fixture forcing the reduced-motion branch showed `scroll-behavior: auto` and the correct landing in each locale. Native OS reduced-motion settings were not changed. | Baseline browser `smoothIntermediate`, B1 browser `spacing` |
| TC-22 · Themes and persistence | B0/B1, C, kk/ru/en, 390 and 1366 px | Light default, dark toggle operable, selection retained across languages and reload | **Pass.** Both modes persisted through kk/ru/en and reload on B0. On B1 the chosen mode survived the case-study language switch and a dark reload retained its pressed state. B2 case rows identify the intended theme for the navigation runs. The actual post-switch theme was measured again in T7. | Baseline browser `themes`, B1 `switches` and `darkReload` |
| TC-23 · Basis gallery no scroll regression | B0/B1/B2, C, kk/ru/en, 390 and 1366 px | Mouse and keyboard select one view with no scroll, control, or frame-height change | **Pass.** In B2 all nine settled view sequences kept scroll position, controls' viewport position and gallery height identical. Selected frames followed click and Tab/Enter. | Baseline browser `gallerySettled`, B1 `regression`, B2 `gallery` |
| TC-24 · Near-1200 header regression | B0/B1/B2, C, 1150/1200/1250 px plus mobile | Russian and Kazakh section links fit one row near 1200 px. All controls stay visible. | **Pass.** RU and KK each had a single section row at all three desktop widths on B2. Controls remained available at mobile widths. | Baseline and B2 browser `layout` |
| TC-25 · Project deep links | B0–B2, C, kk/ru/en, 390 and 1366 px | Java, three Basis examples, and term deposit links reach their targets. Case-study language switching keeps the project. | **Pass after fix.** B0 completed 30 project-link checks. On B1 two desktop RU runs of the chained case-study sequence stopped short and fell back to the Projects heading on switch. On B2 nine settled runs, including two RU → EN desktop runs, kept the exact case-study link and heading below the header. | Baseline `projectLinks`, B1 `switches` and `settledLinks`, B2 `cases` |
| TC-26 · Script-free direct links | B0/B1/B2, C with local script-blocking response header and available images | Direct language links, gallery fragments, and the project anchor remain usable | **Pass.** All three direct language links and Basis Search fragments worked with the images available. Combined script and image failure was outside these runs. B2 scikit-learn links reached the matching local project without scripts in all three locales. | Baseline fixtures `scriptFree`, B1 `nojs`, B2 `noJsCase` |

## Defects, focused fixes, and retest

| Defect | Reproduction | Fix | Retest |
| --- | --- | --- | --- |
| D-01 · Unsupported route offered no recovery | B0 /zz/ returned a generic 404 with zero links. | B1 added a multilingual static 404 page and made the documented loopback preview serve it with HTTP 404. | All three recovery choices opened their language on B1. B2 served the same recovery page on /zz/ and a nested missing route. Public host mapping remains pending. |
| D-02 · Failed requests left broken project images | B0 forced 404 for the Basis Search screenshot and term deposit chart. Both images remained visible with intrinsic width 0. | B1 retained both project descriptions and the dataset credit, hid failed media, and added a localized Basis notice. Available gallery views still use the same controls. | B1 and B2 passed both injected image failures in all locales. B1 also confirmed that the normal Difficulty Filter screenshot still opened. |
| D-03 · Case-study anchor drifted in a repeated desktop sequence | B1 RU desktop runs stopped 120–241 px short of the intended case-study anchor. The next EN choice opened the general Projects section. | B2 set the fragment and focused the dedicated case-study target without an implicit focus scroll before initiating one explicit scroll. Other ordinary anchors retain native navigation. | Nine chained runs succeeded on B2, including two RU → EN desktop runs, with target alignment within 1 px and the case study in view. The script-free deep link and gallery regressions also passed. |

The AI-assisted code review covered the staged inventory, common IDs, keyboard and scroll handling, privacy and release assets. JavaScript syntax and targeted Git diff checks passed. The vendor OFL text retains its original whitespace.

## Independent usability protocol

Use the B2 preview on the same computer with a first-time reviewer other than the portfolio author. Give them a language they understand and start at the top of that version. Share the following tasks without explaining where the controls are. Record unaided completion separately. Time is optional context.

1. Find one project and say what it does.
2. While viewing that project, switch to a different language. Record whether the corresponding section or selected gallery view remains in sight.
3. Open the portfolio's GitHub profile. Record whether the intended profile opens.

| Build | Reviewer code | Browser/device | Starting and target languages | Task | Unaided yes/no | Destination or observation | Time optional |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B2 |  |  |  | Find a project |  |  |  |
| B2 |  |  |  | Switch languages while reading |  |  |  |
| B2 |  |  |  | Open GitHub |  |  |  |

**Result pending.** AC-07 passes when the reviewer finds Projects and opens GitHub without help. The language-switching task is recorded separately.

## Remaining checks

- Independent usability with an actual reviewer and a physical phone session.
- Firefox/Gecko or another supported desktop browser. Mobile Safari or Android Chrome remains pending with device testing.
- InfinityFree deployment and corresponding public routes, HTTPS redirects, certificates, access without sign-in, mixed content, 404 mapping, actual transfer size, and median mobile Lighthouse LCP. Capture one launched screenshot per language using the planned desktop and mobile mix.
- Teacher feedback and the pending source verification for Java serialization remain separate from the tested behavior.
