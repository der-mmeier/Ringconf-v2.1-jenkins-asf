# Step 03 Bootstrap Foundation

## Scope

Bootstrap 5.3.x is added through npm as the future framework foundation.
No existing component template, component style, runtime logic, Bootstrap CDN, or Bootstrap JavaScript bundle was added in this step.

## Dependency Decision

- Installed direct dependency: `bootstrap@5.3.8`.
- `ng-bootstrap` was not installed. No concrete interactive Bootstrap widget is approved yet.
- `@popperjs/core` is present only as Bootstrap package dependency metadata, not as a direct app dependency or runtime script.
- No jQuery dependency was added.

## Sass Import Strategy

The placeholder file `src/styles/bootstrap-foundation.scss` records the approved initial Sass module list for Step 04.
It is intentionally not imported yet, because Step 04 owns the final production/development stylesheet entrypoints.

Initial planned modules:

- `functions`
- `variables`
- `variables-dark`
- `maps`
- `mixins`
- `root`
- `reboot`
- `containers`
- `grid`
- `forms`
- `buttons`
- `utilities`
- `utilities/api`

## Bundle Notes

Because Bootstrap Sass is not wired into the Angular style entrypoints in Step 03, no Bootstrap CSS or JavaScript is expected in build artifacts yet.
Bundle impact is therefore limited to dependency metadata and lockfile changes.

## Checks

- `npm.cmd view bootstrap version`: `5.3.8`.
- `npm.cmd install bootstrap@5.3.8 --save`: passed. Warnings: current npm `12.0.1` is outside the repository engine range `>=11 <12`; existing audit report shows 18 vulnerabilities; install scripts for `cpu-features` and `ssh2` were blocked.
- `npm.cmd ci`: first run was blocked by the active dev server locking Rollup's native binary; after stopping the server process, rerun passed with the same engine/audit/script warnings.
- `npm.cmd run frontend:audit`: passed. Totals after adding the placeholder style-plan file: 72 scanned source files, 275152 scanned bytes, 0 `ng-deep`, 8 `!important`, 23 ID selectors, 319 legacy flex mixins, 0 elements over six static classes.
- `npm.cmd run build:development`: passed. Initial bundle total `16.46 MB`; `styles.css` `4.68 kB`.
- `npm.cmd run build:production`: passed with the known initial bundle budget warning. Initial bundle total `7.50 MB`; `styles` `3.69 kB`.
- `npm.cmd run build:woocommerce`: passed. Admin exclusion, WooCommerce manifest/package generation, module entry validation, static plugin regression, package validation, WordPress plugin bootstrap smoke test, and package validator regression all passed.
- `npm.cmd run test:ci`: passed, 82 successful tests. Known test-server warning: missing `/base/media/Montserrat-VariableFont_wght.ttf`.
- `npm.cmd run start`: dev server restarted and `http://localhost:4200/` returned HTTP 200.

## Bundle Diff

Bootstrap Sass is not imported into an Angular style entrypoint in Step 03, and no Bootstrap JavaScript bundle is configured.
The Step 03 build output therefore stays effectively at the existing baseline size; the only measured bundle movement is dependency/build hash churn after the lockfile change.
