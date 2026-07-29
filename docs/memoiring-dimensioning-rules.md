# Memoirering Dimensioning Rules For 02B.1

## Product Principle

The Memoirering is not freely dimensioned like a wedding ring.
Its geometry is derived from the selected setting, stone size, stone range/count, and the existing setting clearances.

## Approved Setting Scope

Step 02B.1 allows only existing setting modes that map to:

- Verschnitt
- Kanal
- the existing side Verschnitt/Krabben rendering path

The editor must not expose "Ohne" for the Memoirering, because stone setting is always active.

## Initial State

When the Memoirering is first added:

- slot `preset_3` is edited,
- the editor opens directly on Steinbesatz,
- default range/count is half ring (`-50`),
- default setting is Verschnitt (`20`),
- profile is coerced to P3 when the previous value is not P3 or P4,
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
- row count,
- `stoneToStone_x`,
- `stoneToBevel_x` on both sides.

Height is derived from:

- selected stone cut minimum height,
- stone depth from `stone.size * stoneCut.sizeDepthFactor`,
- `safeDistY`,
- setting-specific reserve.

Derived values are clamped only by the active profile limits. If the required minimum lies outside the profile limits, confirmation is blocked and a deterministic log message is shown.

## Out Of Scope For 02B.1

- PDF payload expansion
- WooCommerce payload expansion
- price logic changes
- Save/Load contract changes beyond editor stability
- Bootstrap or layout migration
