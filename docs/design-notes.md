# Portrait-led portfolio redesign

## Layout

- The introduction uses a light text panel on a deep blue field. Desktop gives the blue portrait the wider column. On narrow screens the introduction and Projects link appear before the artwork.
- The hero uses the same full-frame JPEG in all languages. The CSS frame keeps the full source width and crops vertically around the face and hand. The smaller About portrait keeps its natural aspect ratio.
- Basis has a wider, rounded card with a full-width screenshot and a concise localized account of the main pages, registration, sign-in, search, and filtering. The Java university system is a smaller text-led companion.
- The six stable section IDs, sticky language controls, native link destinations, section tracking, and GitHub destination follow T5. Serialization remains pending source verification.

See the [asset register](assets.md) for portrait sources and export checks.

## Pre-T6 browser verification

Checked on 5 December 2026 in the ChatGPT in-app browser on Windows.

| Check | Actual result |
| --- | --- |
| Layout at 320, 390, 768, and 1366 CSS px | All 12 language and width combinations had zero horizontal page overflow. The name and all three language choices fit. The introduction and Projects link were above the artwork at 320 and 390 px. At 768 and 1366 px the artwork was to the right, while Basis was about 2.3 times as wide as the Java card. |
| Crops and image loading | Both portraits and the Basis screenshot decoded in every language and width combination. Visual checks at 320 and 1366 px showed the hero face and the glasses gesture within the crop, and the upright About portrait next to readable text. Each locale had alt text for all three images. |
| Keyboard focus | At 320 and 1366 px, all 12 links in each locale received a visible 3 px focus outline. The sticky header cleared focused content links. |
| Section-aware switching | At 320 and 1366 px, all six switches after clicking Projects opened the equivalent Projects section. In six further switches after scrolling to Contact, the target opened Contact despite the old Projects fragment. The target heading was visible in both cases. |
| Projects links and contact | All three localized Projects links opened the current-language Projects section at 320 px. All three GitHub links still pointed to the verified T5 profile URL. |

These were redesign checks in one browser with viewport overrides. Formal T6 and physical-device checks remain pending.
