# T5 multilingual and accessibility verification

- **Date** 5 December 2026
- **Checkpoint 3 baseline** `b60d1a619af7a0d406620bc69d0f5a7aa68334dd`
- **Browser** ChatGPT in-app browser on Windows. Widths are CSS viewport overrides.

The separate `tsis-01-checkpoint-3-2026-12-05.zip` matched all 12 source files before the baseline commit. Its SHA-256 is `aa9ce0720171888b3d5ef06e1dfab7e58f9c1047cb9cc02eac29f30ab4e18153`.

## Copy review

This is a historical T5 record. The current CI-26, FR-06, AC-03, and TC-03 copy and checks are in the [README](../README.md). The current Java card describes independent Java OOP coursework, and sign-in remains a Basis contribution.

- The English University System card now says “I implemented the sign-in logic.” The three cards describe independent Java OOP coursework and sign-in logic. Serialization remains pending source verification under CI-26, FR-06, AC-03, and TC-03.
- The English biography now says “after completing an introductory Java course” to match the brief and the Kazakh and Russian wording.
- Compared the biography, project contributions and status, navigation, language choices, Projects link, titles and descriptions, privacy statements, and Basis captions and alt text. Each language conveys the same facts. The Basis crop shows the title search, difficulty and status filters, and one matching demonstration test.

## Browser checks

| Check | Actual result |
|---|---|
| Three language pages at 320, 390, 768, and 1366 CSS px | All 12 page-width combinations loaded with no horizontal overflow. The three language choices remained visible. The project cards stacked at 320 and 390 px and sat side by side at 768 and 1366 px. |
| Kazakh and Cyrillic text | The pages reported UTF-8 and the expected `kk`, `ru`, and `en` language codes. Visual checks showed readable Kazakh and Cyrillic text using the system sans-serif. |
| Basis image | The JPEG decoded as 742 × 311 on each page at all four widths. The localized alt text was present on each version, and the visible crop showed the expected search, filters, and result. |
| Keyboard focus | At 320 and 1366 px, Tab reached all 12 links in each language with a visible 3 px outline. The sticky header did not cover focused content links. |
| Switch after clicking a section | At 320 and 1366 px, clicked Projects in each source language and switched to the next language. All six destination URLs retained `#projects` with the heading clear of the sticky header. |
| Switch after scrolling | From each Projects view, scrolled to Contact and switched again. All six destination URLs used `#contact` even though the source URL still had `#projects`. Destination Contact headings were visible. |
| Keyboard language activation | At 320 px, tabbed to the Kazakh control on the Russian page, scrolled to Contact, then pressed Enter. The browser opened `/kk/#contact`. |
| Projects action | Activated each localized Projects link. All three opened `#projects` on the current language page. |

## GitHub destination

Checked that all three Contact links point to `https://github.com/Konst-spec`. Opened the link from Kazakh Contact in the browser and verified that the public Konst-spec profile loaded at that URL.

## Pending

Physical-phone and cross-browser checks remain pending for broader T1 verification. Microsoft Edge was installed but unavailable as a controlled browser in this session. Independent usability review, teacher feedback, serialization source verification, and launch checks remain pending.
