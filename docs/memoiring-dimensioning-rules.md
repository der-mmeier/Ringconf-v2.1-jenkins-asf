# Memoirering Dimensioning Rules For 02B.1

## Product Principle

The Memoirering is not freely dimensioned like a wedding ring.
Its geometry is derived from the selected setting, stone size, stone range/count, and the existing setting clearances.

## Approved Setting Scope

Step 02B.1 allows only existing setting modes that map to:

- Verschnitt
- Kanal
- Krabben

The editor must not expose "Ohne" for the Memoirering, because stone setting is always active.
It must not expose the legacy "Seitlich" family label in the Memoirering workflow.

## Stone Size And Count Rules

Verschnitt and Kanal allow Halbkranz and Vollkranz with these stone sizes:

- 0.005ct.
- 0.01ct.
- 0.02ct.
- 0.03ct.
- 0.05ct.

Krabben allows Halbkranz and Vollkranz with these stone sizes:

- 0.01ct.
- 0.02ct.
- 0.03ct.
- 0.05ct.
- 0.08ct.

The stone cut is always Brillant. The editor shows it as a disabled select field.
The row count is always 1 and is not displayed.
The count selector exposes only Halbkranz (`-50`) and Vollkranz (`-100`).
The position controls are not part of the Memoirering workflow.

## Initial State

When the Memoirering is first added:

- slot `preset_3` is edited,
- the editor opens directly on Steinbesatz,
- default range/count is half ring (`-50`),
- default setting is Verschnitt (`20`),
- default stone cut is Brillant,
- profile is coerced to P3 when the previous value is not P3 or P4,
- material division is coerced to one-color (`-:1`),
- width and height are derived immediately before rendering.

## Profile Rules

Only profiles P3 and P4 are offered in the Memoirering editor.
Other profiles may remain valid for the wedding rings and Verlobungsring, but are not selectable for the Memoirering.

## Dimension Rules

The Memoirering editor does not expose freely editable ring width or ring height controls.
Only ring size remains editable in the dimension tab.

Width is derived from:

- selected stone size,
- selected stone mode minimum width,
- selected stone cut minimum width,
- fixed row count 1,
- `stoneToStone_x`,
- `stoneToBevel_x` on both sides.

Height is derived from:

- selected stone cut minimum height,
- stone depth from `stone.size * stoneCut.sizeDepthFactor`,
- `safeDistY`,
- setting-specific reserve.

Derived values are clamped only by the active profile limits. If the required minimum lies outside the profile limits, confirmation is blocked and a deterministic log message is shown.

## Editor Scope

The Memoirering editor shows:

- Material as one-color only, without material division controls.
- Engraving as Innengravur only, with the existing fonts and symbols.
- No Aussengravur controls.

## Out Of Scope For 02B.1

- PDF payload expansion
- WooCommerce payload expansion
- price logic changes
- Save/Load contract changes beyond editor stability
- Bootstrap or layout migration
