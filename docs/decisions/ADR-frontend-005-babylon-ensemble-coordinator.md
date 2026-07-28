# ADR Frontend 005: Babylon Ensemble Coordinator

Status: Proposed for Marcel approval

## Context

The new ensemble feature must support the existing wedding pair plus optional Verlobungsring and/or Memoirering.
The existing configurator has a singleton `WebglComponent`, one Babylon engine, one canvas, one main scene, and a central render scheduler.
Adding optional-ring editing through a second long-lived engine or modal-owned canvas would create lifecycle and memory risks.

## Decision

The migration will use one long-lived Babylon engine and one WebGL canvas.
Rendering will be coordinated through explicit modes:

- `ensemble` for committed rings,
- `ring-editor` for the active transactional draft.

The preferred editor implementation uses a fresh editor scene on the same engine/canvas and disposes that scene on confirm or cancel.
If scene injection proves unsafe in the current renderer, 02B may use root-node isolation in the same scene as a documented fallback.

## Consequences

- Optional-ring drafts cannot mutate committed ensemble state before confirm.
- The ensemble remains in memory while the editor is open.
- The render loop remains centralized.
- Tests must check that repeated editor open/close cycles do not grow engine, render loop, scene, observer, mesh, or material counts.
- Bootstrap or Angular overlays may own UI state, but not Babylon engine lifecycle.

## Non-Goals

- No separate mobile/tablet/desktop renderer.
- No Bootstrap JavaScript-owned WebGL modal.
- No second productive shop integration.
- No standalone optional-ring product mode unless Marcel approves it separately.
