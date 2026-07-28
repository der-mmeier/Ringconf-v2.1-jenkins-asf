# Step 02B Check Results

Date: 2026-07-28

## Scope

Implemented the first user-facing ring ensemble scaffold for the approved four stable slots:

- `preset_0`: Damen-Trauring
- `preset_1`: Herren-Trauring
- `preset_2`: Verlobungsring
- `preset_3`: Memoirering

This step keeps the existing Angular/Babylon runtime. It does not introduce Bootstrap, Bootstrap JavaScript, jQuery, a second WebGL engine, a second scene, or a separate responsive build.

## Implemented Contract

- The application now creates the four stable `RingData` slots at startup.
- Optional slots 2 and 3 start inactive and are not serialized as placeholders.
- Missing optional preset fields still mean absent optional rings.
- Optional rings can be added, edited, cancelled, confirmed, and removed through a transactional editor state.
- The editor reuses the existing WebGL component and asks the existing runtime to isolate the currently edited ring.
- Confirmed optional rings render beside the primary wedding-ring anchor with a provisional 4 mm clear distance.
- If the Damen-Trauring is inactive, the active Herren-Trauring becomes the provisional placement anchor.
- There is still only one Verlobungsring and one Memoirering slot.
- PDF, configuration details, and WooCommerce cart output are blocked while optional rings are active, because their payload contracts are not approved yet.
- Total price includes active optional `RingData` entries and excludes inactive or cancelled optional slots.

## Known Gated Area

Memoirering dimension derivation is still not implemented as a final business rule. The Step 02A contract requires Marcel to approve the profile, setting, width, height, fallback, and invalid-state rules before that can be marked complete as product logic.

Until that approval exists, the Memoirering editor uses the normal `RingData` property surface as a scaffold and must be reviewed as a migration baseline, not as the final MR derivation.

## Automated Checks

- `npm.cmd run test:ci`: passed, 84 specs.
- `npm.cmd run build:development`: passed.
- `npm.cmd run build:production`: passed with the existing initial bundle budget warning, 7.51 MB versus 5.00 MB budget.
- `npm.cmd run check:admin-exclusion`: passed after the production build.
- `npm.cmd run build:woocommerce`: passed, including admin exclusion, module entry validation, static plugin regression check, ZIP validation, PHP bootstrap smoke test, and WordPress package validator probes.
- `npm.cmd run frontend:audit`: ran successfully. Current source totals reported 71 scanned files, 279070 bytes, 8 `!important`, 0 `::ng-deep`, 23 ID selectors, 319 legacy flex mixins, 602 static class attributes, 730 static classes, and no elements over six classes.
- `git diff --check`: passed, only existing CRLF normalization warnings were reported.

## Runtime Probe

- `npm.cmd run start`: started successfully on `http://127.0.0.1:4200` and returned HTTP 200.
- Headless Chrome/CDP DOM-state probe passed for the Angular editor lifecycle:
  - initial state has slots 0 and 1 active, slots 2 and 3 inactive,
  - Verlobungsring add opens editor for slot 2,
  - Verlobungsring confirm keeps slot 2 active and closes editor,
  - three repeated Verlobungsring edit/cancel cycles keep the committed slot 2 state unchanged,
  - Memoirering add/confirm activates slot 3,
  - Memoirering remove deactivates slot 3 and leaves slots 0, 1, and 2 unchanged,
  - WebGL component instance stayed `1`; no second WebGL component was created.

Full mesh/material/observer growth comparison could not be completed in this headless dev-server run because the local runtime returned `500` for `http://127.0.0.1:4200/api.php`; `state.ready` therefore stayed false and the Babylon engine/scene counters remained uninitialized. This remains a Marcel/local-runtime verification point.

## Unavailable Checks

- `npm.cmd run frontend:guardrails`: no script exists in `package.json`.
- `npm.cmd run stylelint`: no script exists in `package.json`.
- `npm.cmd run test:smoke`: no script exists in `package.json`.
- `npm ci`: not rerun for Step 02B because no dependency or lockfile changes were made.

## Manual Gate

Step 02B needs Marcel review for:

- visual placement of VR/MR beside the wedding ring anchor,
- editor confirm/cancel/remove lifecycle,
- Save/Load behavior with old two-ring presets and optional-slot presets,
- memory/resource behavior during repeated editor open/cancel/confirm cycles,
- acceptance that PDF/details/cart remain blocked for active optional rings until the later approved contract.
