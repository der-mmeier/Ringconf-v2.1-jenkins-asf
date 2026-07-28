# Step 02A Ring Ensemble Test Matrix

Status: Codex draft for Marcel review.

## Contract Tests For 02B

| ID | Scenario | Expected model result | Expected 3D/lifecycle result |
|---|---|---|---|
| RE-01 | Start with old two-ring preset | slots 0 and 1 active; slots 2 and 3 absent/inactive | one engine, one scene, one render scheduler; wedding pair visible |
| RE-01A | Start/use only Damen-Trauring | slot 0 active; slot 1 inactive; slots 2 and 3 absent/inactive | single wedding ring visible and centered/fitted |
| RE-01B | Start/use only Herren-Trauring | slot 1 active; slot 0 inactive; slots 2 and 3 absent/inactive | single wedding ring visible and centered/fitted |
| RE-02 | Open Verlobungsring editor then cancel | slot 2 unchanged/absent | editor resources disposed; ensemble unchanged |
| RE-03 | Open Memoirering editor then cancel | slot 3 unchanged/absent | editor resources disposed; ensemble unchanged |
| RE-04 | Configure Verlobungsring and confirm | slot 2 active and serialized as `preset_2` | ring2 appears parallel beside the Damen-Trauring with provisional 4 mm clear distance, unless Studio preset overrides it |
| RE-05 | Configure Memoirering and confirm | slot 3 active and serialized as `preset_3` if MR derivation is approved | ring3 appears parallel beside the Damen-Trauring with provisional 4 mm clear distance, unless Studio preset overrides it |
| RE-06 | Edit confirmed Verlobungsring then cancel | previous slot 2 state preserved | previous ring2 presentation restored |
| RE-07 | Edit confirmed Memoirering then cancel | previous slot 3 state preserved | previous ring3 presentation restored |
| RE-08 | Edit confirmed optional ring then confirm | only selected optional slot changes | ensemble returns with updated selected ring only |
| RE-09 | Remove Verlobungsring | slot 2 inactive/absent; slots 0/1/3 unchanged | ring2 no longer rendered |
| RE-10 | Remove Memoirering | slot 3 inactive/absent; slots 0/1/2 unchanged | ring3 no longer rendered |
| RE-11 | Repeat open/cancel 10 times | no committed model drift | no growth in engine count, render loops, scenes, observers, meshes, or materials |
| RE-12 | Repeat open/confirm/edit/cancel | committed snapshots remain transactional | no stale draft nodes visible |
| RE-13 | Resize while editor open | draft state preserved | active scene/camera refits once through coordinator |
| RE-14 | Resize after returning to ensemble | committed state preserved | ensemble camera refits approved composition |
| RE-15 | Load old preset without `preset_2`/`preset_3` | optional slots absent; no placeholder serialization | wedding pair renders normally |
| RE-16 | Load preset with invalid optional JSON | slots 0/1 load; invalid optional slot skipped/reported | last valid ensemble remains visible |
| RE-17 | Save pair plus optional rings | required slots and confirmed optional slots serialized deterministically | screenshot/PDF/Woo contract follows approved scope |
| RE-18 | Price after confirm/remove | active optional ring included; removed/cancelled draft excluded | no renderer side effect required for price |
| RE-19 | Confirm MR and VR with full wedding pair | slots 0, 1, 2, and 3 active; no additional optional slots can be added | maximum four-ring ensemble visible |
| RE-20 | Confirm MR and VR with one active wedding ring | one of slots 0/1 active; slots 2 and 3 active; the other wedding slot inactive | maximum three-ring ensemble visible |
| RE-21 | Try adding second MR or second VR | existing optional slot is edited/replaced according to UI flow; no duplicate slot is created | ring count does not exceed approved maximum |

## Manual Viewport Checks For 02C

Functional baseline is first proven at 1440 px.
Start, editor, and confirmed ensemble must also be checked at:

- 390 px,
- 768 px,
- 1024 px.

The later full responsive redesign remains part of the Bootstrap migration; 02C only freezes the functional baseline.

## Blocked Until Marcel Approval

The following tests cannot pass as final until Marcel approves the missing product contract:

- Memoirering width/height derivation,
- Memoirering allowed profiles/settings/stones,
- optional-ring PDF inclusion,
- optional-ring WooCommerce payload and cart behavior,
- standalone `engagement-only` and `memoire-only` product modes, if desired.
