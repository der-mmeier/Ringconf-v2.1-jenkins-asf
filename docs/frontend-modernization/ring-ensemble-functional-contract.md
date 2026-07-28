# Step 02A Ring Ensemble Functional Contract

Status: Codex draft for Marcel review.

## Evidence From Current Code

The stable slot mapping already exists in `src/app/preset-slots.ts`:

| Slot | Key | Role | Current label |
|---:|---|---|---|
| 0 | `preset_0` | `wedding-female` | Damen-Trauring |
| 1 | `preset_1` | `wedding-male` | Herren-Trauring |
| 2 | `preset_2` | `engagement` | Verlobungsring |
| 3 | `preset_3` | `memoire` | Memoirering |

Current runtime behavior still creates only two `RingData` objects in `AppComponent` startup. Current visible configuration is therefore the wedding pair.
The optional slots are prepared for serialization and loading, but they are not yet a completed user-facing ensemble feature.

## Approved Product Roles For 02B Proposal

| Role | Cardinality | Required | Slot | Product meaning |
|---|---:|---|---:|---|
| Damen-Trauring | 0 or 1 | at least one wedding ring must remain active | 0 | female wedding ring and primary placement anchor for optional rings |
| Herren-Trauring | 0 or 1 | at least one wedding ring must remain active | 1 | male wedding ring in the existing pair |
| Verlobungsring | 0 or 1 | no | 2 | optional additional engagement ring |
| Memoirering | 0 or 1 | no | 3 | optional additional memoire ring |

The supported product compositions for the migration are:

- one active wedding ring only,
- wedding pair only,
- one active wedding ring plus Verlobungsring,
- one active wedding ring plus Memoirering,
- one active wedding ring plus Verlobungsring and Memoirering,
- wedding pair plus Verlobungsring,
- wedding pair plus Memoirering,
- wedding pair plus Verlobungsring and Memoirering.

There is never more than one Verlobungsring and never more than one Memoirering.
The maximum confirmed ensemble is therefore four rings: Damen-Trauring, Herren-Trauring, Verlobungsring, and Memoirering.
If only one wedding ring is active, the maximum visible ensemble is three rings.

Renderer helper profiles named `engagement-only` and `memoire-only` exist in `src/app/webgl/ring-presentation.ts`, but they are not approved standalone shop compositions for 02B.

## Editability

Wedding rings keep the current contract: profile, dimensions, materials, divisions, gaps, steps, stone settings, engraving, save/load, price, PDF, and WooCommerce behavior remain compatible.

Verlobungsring draft:

- may be opened, changed, confirmed, cancelled, edited again, or removed transactionally,
- may use the normal RingData property surface where business rules allow it,
- must not mutate slots 0 or 1 while the draft is open,
- is persisted only after the user confirms it.

Memoirering draft:

- may be opened, changed, confirmed, cancelled, edited again, or removed transactionally,
- must not expose free arbitrary width/height editing if the final product rule derives those dimensions,
- must not mutate slots 0 or 1 while the draft is open,
- is persisted only after the user confirms it.

## Memoirering Dimension Decision Required

The current code does not contain a reliable product rule for deriving Memoirering width and height from stone setting data. `RingData.reset()` currently gives every extra ring the same generic defaults as a normal ring unless later code changes them.

Before 02B may implement Memoirering as done, Marcel must approve:

- allowed profile or profile family for Memoirering,
- allowed setting modes and stone cuts,
- formula for ring width from stone size, stone count, rows, channel/setting clearance, and edge clearance,
- formula for ring height from stone size and setting depth,
- minimum and maximum fallback values,
- behavior when selected stone/setting cannot produce a valid Memoirering.

Until this is approved, 02B may scaffold the draft/editor flow, but must report Memoirering business logic as blocked rather than inventing defaults.

## Draft Lifecycle

Opening an optional ring creates an isolated draft copied from the committed slot or from the approved default for that role.

Cancel:

- discards the draft,
- leaves the committed ensemble state unchanged,
- disposes editor-only rendering resources.

Confirm:

- validates the draft,
- writes it into `RingData.list[2]` or `RingData.list[3]`,
- marks the slot active,
- returns to ensemble mode,
- updates price, screenshots, save/load payloads, and visible 3D state.

Remove:

- disables/removes only the selected optional slot,
- leaves wedding slots unchanged,
- removes the optional slot from current cart/product representation,
- preserves old saved configurations that lack `preset_2` and `preset_3`.

## Initial Ensemble Placement

Until the Studio writes approved view/layout presets, 02B uses a deterministic provisional placement:

- the Damen-Trauring is the primary placement anchor when active,
- MR and VR stand parallel next to the Damen-Trauring,
- the provisional clear distance is 4 mm between neighboring ring envelopes,
- if the Damen-Trauring is inactive, the active Herren-Trauring becomes the temporary anchor,
- final position, rotation, spacing, and camera fit are later replaced by Studio-maintained AppData `layoutPresets`/`viewPresets`.

This provisional placement is a migration baseline, not the final visual calibration.

## Save, Load, PDF, Price, WooCommerce

Current code:

- database save accepts required `preset_0`, `preset_1` and optional `preset_2`, `preset_3`,
- database load returns optional slots as nullable fields,
- local save cache serializes existing optional slots only,
- current PDF payload and per-ring screenshots still use only slots 0 and 1,
- total price sums all active `RingData` objects, but optional slot creation is not yet user-facing.

02B implementation requirements:

- old two-ring saves remain loadable,
- missing optional fields mean absent optional rings,
- optional slots are never serialized as invented placeholders,
- PDF and WooCommerce extension is allowed only after Marcel confirms the optional-ring product contract,
- price calculation must include confirmed active optional rings and exclude cancelled/removed drafts.

## Error Behavior

Invalid or missing optional preset data:

- must not break loading slots 0 and 1,
- must log/report the optional slot as unavailable,
- must keep the user in the last valid ensemble state.

Invalid Memoirering derivation:

- must block confirm,
- must show a deterministic validation state,
- must not silently coerce dimensions outside the approved rule.

Missing assets or unsupported renderer setup:

- must fall back to the last valid committed ensemble state,
- must not create another Babylon engine or render loop,
- must not leave growing observers, meshes, materials, cameras, or scenes after editor close.
