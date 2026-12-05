# TSIS #01 · T7 decisions and verification

Reviewed and retested on 5 December 2026, Asia/Qyzylorda.

| Version | Commit |
| --- | --- |
| T6 source reviewed | `a52a4e774c2dff3e2fd98d939738f142d182abd5` |
| T7 source tested | `2ae2229d31bb60dfb418fd50a159462f8ad25b7c` |

## Decisions

| Item | Decision | Applied change and reason |
| --- | --- | --- |
| T7-01 | Accept | Use the pending section or case-study fragment during a language switch while scrolling is in progress. Wheel, touch movement, and scroll keys discard the pending target so the reading position controls the switch after deliberate scrolling. |
| T7-02 | Accept | Keep the existing scripted image fallback, preflight the release assets, and document the failure conditions separately. In the combined outage the broken-image areas remain visible while the project text and dataset credit remain readable. |
| T7-03 | Correct | Prefix each existing caption with the localized gallery control label and associate it with the figure. This identifies the visible figure even with scripts blocked. The scripted selected-link state stays in place. |
| T7-04 | Reject for this release | Retain both portraits for immediate theme switching. Measure hosted performance in T8. |
| T7-05 | Accept | The [README upload list](../README.md#public-upload-list) specifies the exact 18 public files, including the font license and 404 page. Repository metadata, documentation, local tooling, test evidence, and private coursework sources stay outside the hosted document root. |

## Results

The release fixture served only the files exported from the T7 commit and listed in the README. Browser checks ran in the ChatGPT in-app browser on Windows. Widths are emulated CSS viewport widths.

| Check | Expected | Actual |
| --- | --- | --- |
| Rapid language switch (TC-08, TC-25) | Interests and the ML case study keep their fragment when switching before scroll settles. | **Pass.** Twelve switches from the three source locales at 390 and 1366 px retained the exact anchor. Each source was still away from the requested anchor when the language link activated. |
| Deliberate scroll (TC-08) | Manual scrolling takes precedence over a pending target. | **Pass.** Six Page Up switches after Education landed at Skills on mobile width and About Me on desktop. Four additional interruptions used Home or an upward wheel gesture during the Interests animation. Each switched to Introduction while the old fragment was still Interests. |
| Gallery without scripts (TC-26) | Keyboard activation reaches the matching figure, and its caption names the figure in the accessibility tree. | **Pass.** Used Tab and Enter on all three controls in each locale at 390 px, with images available. All nine views exposed the localized figure name and only one visible frame. Keyboard focus stayed on the corresponding link. This run checked the accessibility tree. Screen-reader speech remains untested. |
| Gallery with scripts (TC-23) | The activated link is selected and the gallery stays in place. | **Pass.** Six click and keyboard sequences at 390 and 1366 px selected all three views across kk, ru, and en. Each kept its scroll position, control position, and gallery height and had exactly one selected link. |
| Image failure (TC-19) | With scripts enabled, fall back to readable project text when an asset fails. | **Pass with scripts enabled.** For each locale, the forced Basis Search 404 showed the notice and still allowed the working Difficulty Filter image. The forced chart 404 hid the chart and kept the description and dataset credit. **Combined-failure limitation confirmed.** When scripts were also blocked, both broken-image boxes remained visible and the Basis notice stayed hidden. Project text and the dataset credit remained readable. |
| Theme persistence (TC-22) | The theme and pressed state survive language switches and reload. | **Pass.** Verified the actual values independently for light and dark at 390 px from the settled Projects section through kk, ru, en, and reload. |
| Release preflight (TC-17, TC-19) | The exact upload set contains every local reference and is served unchanged. | **Pass locally.** All 115 HTML/CSS references resolved, including internal fragments. All 18 public files returned HTTP 200 and matched the source export by SHA-256. |

## Evidence and remaining checks

- [Browser observations](t7-evidence/browser-retests.json) records the build, destinations, viewport, keyboard state, accessible names, and separate fault modes.
- [Public release preflight](t7-evidence/release-preflight.json) records the file list and hashes, reference resolutions, HTTP outcomes, and test fixture setup.
- The [T6 report](t6-verification.md) retains its historical builds and corrects the scope and build attribution. The seven original T6 evidence files are included with the records.
- T8 still needs deployment to InfinityFree, the deployed file inventory and 404 behavior, HTTPS checks, hosted performance, and launch screenshots. Physical-device and independent usability testing remain pending.
