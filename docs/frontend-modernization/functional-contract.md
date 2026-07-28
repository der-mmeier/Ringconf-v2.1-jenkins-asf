# Functional Contract

Status: Step 02 baseline plus Step 02A ensemble draft.

## Current Baseline

The current productive configurator starts with two `RingData` objects:

- `preset_0`: Damen-Trauring,
- `preset_1`: Herren-Trauring.

Slots `preset_2` and `preset_3` exist in TypeScript/PHP serialization contracts but are not yet a completed user-facing ensemble feature.
The existing wedding-ring contract allows only one of the two wedding rings to be active, as long as at least one wedding ring remains active.

## General Contracts

- Ring ID: `state.preset_id` is loaded from URL/runtime when present; otherwise the standard preset `0000-0000` is loaded and a generated ID is requested.
- AppData/Preset load: AppData is normalized before use; saved presets clone delivered preset slots only.
- Automatic corrections: RingData setters validate profile, dimensions, stone selection, engraving, gaps, and materials according to existing AppData rules.
- Price: total price sums active `RingData` entries; optional draft rings must not affect price before confirm.
- Canvas update: the current WebGL component owns one engine, one scene, one canvas, and a centralized render scheduler.
- Save/Load: required save fields are `preset_0`, `preset_1`, and `img`; optional fields are `preset_2`, `preset_3`.
- PDF: current payload and screenshots cover only slots 0 and 1.
- WooCommerce handover: only WooCommerce is supported; optional rings may be added only after the Step 02A product contract is approved.
- Error/loading states: invalid optional slots must not prevent loading the valid wedding pair.

## TR: Wedding Pair

### Profile

Both wedding rings use the existing profile AppData and `RingData.validateProfile()` fallback behavior.

### Dimensions

Ring width, height, and size remain governed by existing AppData min/max/step rules and profile-specific constraints.

### Material

Material division, material IDs, fineness, and surfaces remain serialized through the existing `RingData` shape.

### Gaps/Steps

Existing gap, free-gap, step, pearling, and validation behavior remains unchanged.

### Stones

Existing stone groups, stone taxonomy normalization, availability rules, size fallback, and color material behavior remain unchanged.

### Engraving

Inner and exterior engraving behavior remains unchanged. The Step 02 engraving/stone hotfix contract remains: engraving preview updates must not recreate stone alpha masks or shrink/move the stone.

## VR: Verlobungsring Draft Contract

The Verlobungsring uses slot `preset_2`.

- Cardinality: 0 or 1.
- Placement: provisional 4 mm clear distance parallel beside the Damen-Trauring; if the Damen-Trauring is inactive, beside the Herren-Trauring.
- Lifecycle: open, edit, confirm, cancel, edit again, remove.
- Draft isolation: changes do not touch slots 0, 1, or 3 before confirm.
- Save/load: serialized as `preset_2` only when confirmed and active.
- PDF/WooCommerce: blocked until Marcel approves optional-ring output behavior.

## MR: Memoirering Draft Contract

The Memoirering uses slot `preset_3`.

- Cardinality: 0 or 1.
- Placement: provisional 4 mm clear distance parallel beside the Damen-Trauring; if the Damen-Trauring is inactive, beside the Herren-Trauring.
- Lifecycle: open, edit, confirm, cancel, edit again, remove.
- Draft isolation: changes do not touch slots 0, 1, or 2 before confirm.
- Save/load: serialized as `preset_3` only when confirmed and active.
- Dimension derivation: not present in current code; Step 02B must not invent the formula. Marcel must approve the formula before Memoirering can be called complete.
- PDF/WooCommerce: blocked until Marcel approves optional-ring output behavior.

## Ensemble Contract

The maximum ensemble is four rings: Damen-Trauring, Herren-Trauring, Verlobungsring, and Memoirering.
If only one wedding ring is active, the maximum visible ensemble is three rings.
There is never more than one Verlobungsring and never more than one Memoirering.

The detailed Step 02A ensemble contract is in `docs/frontend-modernization/ring-ensemble-functional-contract.md`.
The Babylon coordinator contract is in `docs/frontend-modernization/babylon-scene-coordinator.md`.
The implementation test matrix is in `docs/frontend-modernization/ring-ensemble-test-matrix.md`.

## Test Case Shape

Each migration test case records:

- starting preset,
- user action,
- expected model state,
- expected visible response,
- expected canvas response,
- expected API/storage effect.
