# Step 02A Babylon Scene Coordinator Contract

Status: Codex draft for Marcel review.

## Current Runtime Facts

- `WebglComponent` is a singleton and throws if a second instance is created.
- The current component owns one Babylon `Engine`, one main `Scene`, one canvas, camera state, resize handling, and render scheduling.
- The current render loop is centralized in `WebglComponent.enableRenderLoop()`.
- `cRing` instances are created for every existing `RingData` entry after preload.
- Current startup creates two `RingData` entries, so only the wedding pair is rendered by default.
- `RingViewService` already has a presentation registry, natural pivot snapshots, view presets, layout presets, and focus mapping for `ring0` through `ring3`.

## Required Coordinator Model

02B must introduce one explicit coordinator boundary with these modes:

| Mode | Purpose | Rendering state |
|---|---|---|
| `ensemble` | committed product arrangement | renders all active committed rings |
| `ring-editor` | transactional optional-ring draft | renders only the active draft ring |

There must be exactly one long-lived Babylon engine and one WebGL canvas.
There must be exactly one render scheduler.
Bootstrap, DOM modals, or Angular overlays must never create their own Babylon engine.

## Preferred Implementation

Preferred 02B direction:

1. Keep the existing `Engine` and canvas.
2. Add a small scene/render coordinator owned by `WebglComponent` or a narrow service.
3. Use a fresh editor `Scene` for `ring-editor` mode on the same engine/canvas.
4. Suspend ensemble rendering while the editor scene is active.
5. Dispose the editor scene and its cameras, observers, meshes, materials, textures, and temporary nodes on confirm/cancel/remove.
6. Return to the still-committed ensemble state after editor close.

This keeps draft changes isolated from committed ensemble state while preserving the single-engine contract.

## Allowed Fallback

If the current `cRing`/`WebglComponent` coupling makes scene injection unsafe in 02B, the allowed fallback is isolation through root nodes in the same scene:

- each committed ring and draft ring must have an owning root node,
- only the current mode's roots may be enabled/rendered,
- draft root nodes must be disposed on cancel and replaced on confirm,
- observer/material/mesh counts must be measured across repeated open/close cycles.

This fallback still must use one engine, one canvas, and one render scheduler.

## Forbidden

- a second persistent `Engine`,
- a second independent render loop,
- an iframe/modal canvas with its own permanent Babylon lifecycle,
- mutating the committed ensemble while the editor draft is still unconfirmed,
- destroying the ensemble state only because the editor opens,
- leaving inactive editor meshes/materials/observers in memory after close.

## Camera And Layout

Current AppData interfaces already allow `viewPresets` and `layoutPresets` for `ring0` through `ring3`.

02B must bind optional-ring placement through this existing contract:

- `ring0`: Damen-Trauring,
- `ring1`: Herren-Trauring,
- `ring2`: Verlobungsring,
- `ring3`: Memoirering.

Initial position, rotation, distance, and camera fit for additional rings must come from approved AppData presets or a documented fallback.
If a preset is missing or invalid, the coordinator must use a deterministic fallback and log the unsupported configuration without changing the saved product state.

## Provisional Fallback Layout

Until Studio-authored AppData presets define the final arrangement, the fallback layout is:

- optional rings are parallel to the active wedding-ring anchor,
- the Damen-Trauring is the anchor when active,
- the Herren-Trauring is the anchor only when the Damen-Trauring is inactive,
- Verlobungsring and Memoirering are placed beside that anchor with 4 mm clear distance between neighboring ring envelopes,
- the maximum ensemble contains four rings; if only one wedding ring is active, the maximum visible ensemble contains three rings.

The fallback is only a functional migration baseline. Studio presets remain the final source for view, spacing, rotation, and camera fit.
