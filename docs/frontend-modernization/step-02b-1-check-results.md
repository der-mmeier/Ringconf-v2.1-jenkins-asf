# Step 02B.1 Check Results

Date: 2026-07-29

## Scope

Step 02B.1 is limited to the Memoirering editor and rendering workflow.
It does not start Step 03, does not add Bootstrap, and does not expand PDF, WooCommerce, price, or general Save/Load payload behavior.

## Implemented

- Added a Memoirering rule helper for allowed profiles, allowed setting modes, default stone setting, and derived dimensions.
- Memoirering add/edit opens the isolated editor directly on Steinbesatz.
- Memoirering defaults to profile P3 when needed, half-ring count, and Verschnitt setting.
- Memoirering profile selection is restricted to P3 and P4.
- Memoirering dimension tab hides free ring width and free ring height controls.
- Memoirering ring width and ring height are recalculated from stone size, setting distances, rows, stone depth, and setting reserve.
- Memoirering stone setting now exposes only Verschnitt, Kanal, and Krabben.
- Memoirering stone size options now follow the approved carat lists for Verschnitt/Kanal and Krabben.
- Memoirering stone cut is Brillant-only and displayed as a disabled select field.
- Memoirering count options now expose only Halbkranz and Vollkranz; row count remains fixed to 1 and is hidden.
- Memoirering stone position controls are hidden.
- Memoirering engraving shows only Innengravur with fonts and symbols; Aussengravur is hidden.
- Memoirering material editor is one-color only and hides material division controls.
- Memoirering confirm is blocked if the derived dimensions cannot fit the active profile.
- Verlobungsring, Paarring, price, PDF, WooCommerce, and general Save/Load contracts were intentionally left unchanged.

## Checks

- `git diff --stat`: executed as required before runtime start.
- `npm.cmd run test:ci`: passed, 88 specs.
- `npm.cmd run build:development`: passed.
- `npm.cmd run build:production`: passed with the existing initial bundle budget warning, 7.52 MB versus 5.00 MB budget.
- `npm.cmd run check:admin-exclusion`: passed after the production build.
- `npm.cmd run build:woocommerce`: passed, including admin exclusion, module entry validation, static plugin regression check, ZIP validation, PHP bootstrap smoke test, and WordPress package validator probes.
- `npm.cmd run frontend:audit`: ran successfully. Current source totals reported 71 scanned files, 279999 bytes, 8 `!important`, 0 `::ng-deep`, 23 ID selectors, 319 legacy flex mixins, 603 static class attributes, 732 static classes, and no elements over six classes. Mechanical baseline output was restored and not committed.
- `git diff --check`: passed, only existing CRLF normalization warnings were reported.
- `npm.cmd run start`: started successfully on `http://127.0.0.1:4200` and returned HTTP 200.

## Runtime Probe

Headless Chrome/CDP scoped to `.ring-editor-overlay` passed:

- Memoirering add opened the isolated editor on `steinbesatz`.
- Memoirering draft started with profile `P3`, setting mode `20`, count `-50`, active state `true`, derived width `2500`, and derived height `1400`.
- Memoirering editor profile view showed only `P3` and `P4`.
- Memoirering editor dimension view showed only `Ringgroesse`; free width and height controls were absent.
- Before this follow-up fix, the Memoirering editor showed `Seitlich`, row count, and position controls. The `Uebernehmen` button was not disabled and closed the editor when triggered by the existing `mousedown` handler.
- Memoirering editor stone mode view now shows the filtered setting scope: `Verschnitt`, `Kanal`, and `Krabben`.
- Verschnitt showed sizes `0.005ct`, `0.01ct`, `0.02ct`, `0.03ct`, and `0.05ct`.
- Krabben showed sizes `0.01ct`, `0.02ct`, `0.03ct`, `0.05ct`, and `0.08ct`; `0.005ct` was absent.
- Count dropdown showed only `halb` and `voll`.
- Schliff was present as disabled `Brillant` select at 1440px and 360px.
- Memoirering editor hides row count and position controls.
- Material tab showed Farbe, Oberflaeche, and Feingehalt without visible Aufteilung.
- Gravur tab showed Innengravur, symbols, and fonts without visible Aussengravur.
- Memoirering editor keeps `Uebernehmen` reachable after `Memoirering hinzufuegen`.

## Unavailable Checks

- `npm.cmd run frontend:guardrails`: no script exists in `package.json`.
- `npm.cmd run stylelint`: no script exists in `package.json`.
- `npm.cmd run test:smoke`: no script exists in `package.json`.
- `npm ci`: not rerun because Step 02B.1 did not change dependencies or lockfile.

## Manual Gate

Marcel review checklist: `Marcel/02B.1_MR_EDITOR_RUNTIME_APPROVAL.md`
