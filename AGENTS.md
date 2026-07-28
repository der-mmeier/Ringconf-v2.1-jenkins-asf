# Repository Instructions

This repository contains the Ringconf v2.1 Angular/Babylon.js ring configurator. These rules are mandatory for humans, Codex, ChatGPT, and any other automated agent.

## 1. Supported Targets

Supported targets are:

- Standalone browser development build.
- Standalone production build served by a PHP-capable web server.
- WooCommerce production integration.
- Development-only frontend diagnostics and viewport tooling.

WooCommerce is the only supported productive shop integration. Do not add build targets, runtime branches, PHP bridges, DOM contracts, or documentation for other shop systems unless a later explicit decision reintroduces them.

Do not create separate mobile, tablet, or desktop application builds. Do not create complete device-specific copies of templates.

## 2. Protected Functional Contracts

Treat the following as compatibility-sensitive and outside frontend-only refactors unless the task explicitly authorizes a contract change:

- Preset and AppData JSON fields, values, defaults, unknown-field preservation, and serialization behavior.
- AppData version labels, hashes, immutable snapshot semantics, build/AppData compatibility rows, and target assignment history.
- Existing configuration IDs, ID generation, ID suffix behavior, restore behavior, and saved configuration compatibility.
- PHP RPC names, request methods, authentication behavior, and request/response shapes in `src/php/api.php` and related PHP endpoints.
- Pricing, validation, automatic fallback, stone-placement, engraving, profile, dimension, material, joint, save/load, PDF, and WooCommerce business behavior.
- Babylon.js scene creation, mesh generation, materials, cameras, asset paths, render behavior, and exported configuration data.
- `src/index2.html` as the Angular HTML entry.
- Babylon.js assets under `src/assets` and copied PHP asset paths.
- WooCommerce plugin output path `_shop/woocommerce/OneRingconf/dist`.

A frontend migration may rebind existing logic to new templates and presentation components. It must not silently rewrite domain logic while doing so.

## 3. Frontend Target Architecture

The target frontend stack is:

- Angular owns component composition, state binding, forms, events, conditional rendering, and DOM lifecycle.
- Bootstrap 5.3.x supplies the mobile-first grid, reboot, forms, buttons, spacing primitives, and selected visual foundations.
- Native CSS Grid, Flexbox, CSS custom properties, and Container Queries supply configurator-specific layout behavior.
- ng-bootstrap may be used only for interactive Bootstrap widgets that are actually needed and must be imported by narrow component entry points where available.
- Bootstrap JavaScript must not manipulate Angular-owned DOM. Do not load the full Bootstrap JavaScript bundle when Angular or ng-bootstrap owns the interaction.
- jQuery is forbidden.
- Project branding and runtime tenant branding must use documented CSS custom properties. Do not fork component styles per jeweler.

The target is one shared component and template tree with responsive layout behavior. At most, a compact shell and a wide shell may differ at the layout-composition level while reusing the same domain components, state, and controls.

## 4. Migration Method

Use incremental strangler migration.

For every migrated area:

1. Record the current functional contract.
2. Preserve inputs, outputs, state transitions, validation, API calls, and side effects.
3. Add or update automated tests before deleting legacy presentation code.
4. Replace only the intended template/style layer.
5. Run the required checks.
6. Obtain the required manual gate.
7. Delete superseded legacy code only after parity is demonstrated.

Do not mix unrelated business-logic changes into frontend migration commits. If a logic defect is discovered, document it separately and stop that logic change unless explicitly authorized.

Each migration commit must be small enough to review. Prefer one shell, primitive, or functional configurator step per commit.

## 5. CSS and SCSS Rules

### 5.1 Global entry points

The final global style entry points are:

- `src/styles/production.scss`
- `src/styles/development.scss`

`development.scss` must load after production styles and must exist only in development builds. It may add diagnostics, labels, outlines, and viewport/container coverage indicators. It must never be included in production or WooCommerce output.

### 5.2 Allowed global styling

Global styles are limited to:

- Bootstrap configuration and selected Bootstrap modules.
- Design tokens and CSS custom properties.
- Font-face declarations.
- Root/reboot adjustments.
- Application shell layout.
- Explicit project utilities that are documented and reused.
- Development-only diagnostics.

Generic global selectors such as `button`, `input`, `img`, `h1` through `h6`, or deeply contextual selectors must not redefine component behavior unless they are part of a documented reset layer.

### 5.3 Component styles

Component styles must:

- Style only the component host and its owned internal elements.
- Prefer a small semantic class vocabulary.
- Use CSS custom properties for variants and runtime brand values.
- Use Bootstrap utilities only when they remain readable and stable.
- Keep Sass nesting to at most two selector levels.
- Avoid selectors with specificity greater than `(0,3,0)` unless documented.
- Avoid styling through ancestor implementation details.

The following are forbidden in new or migrated frontend code:

- `::ng-deep`.
- New `!important` outside development-only diagnostics.
- Styling by element IDs.
- Inline style strings except for genuinely dynamic numeric values or CSS custom properties.
- New legacy vendor-prefix mixins for flexbox, grid, transforms, or transitions.
- New custom breakpoint numbers outside the central breakpoint/container policy.
- New device-name classes such as `.mobile-only`, `.tablet-layout`, or `.desktop-version` when responsive utilities or container rules can express the behavior.
- Copying the same rule into multiple component stylesheets.
- SCSS files that import full global styles and thereby duplicate generated CSS.

### 5.4 DOM rules

Every wrapper element must have a reason: semantic grouping, layout, accessibility, measurement, overlay positioning, or Angular control flow.

Do not add wrappers solely to reach an element with CSS.

Class attributes should normally contain no more than six classes. Repeated long utility combinations must become a semantic component or a documented project utility. This is a review rule, not permission to create arbitrary wrapper components.

Use semantic HTML, native buttons, labels, fieldsets, legends, headings, and lists where appropriate. Do not replace accessible native semantics with clickable `div` elements.

Angular-generated `_ngcontent-*` attributes are not repository classes and must not be “fixed” or duplicated manually.

## 6. Responsive Rules

Bootstrap breakpoints are the single viewport breakpoint system for general responsive behavior.

Configurator layout must primarily react to the width of its own host container using Container Queries. This is required because the configurator can run inside WordPress pages and iFrames whose width differs from the browser viewport.

Do not infer device type from user-agent strings for layout.

Do not maintain independent viewport numbers in individual components. Any additional configurator container thresholds must be defined centrally, documented, and approved.

A development viewport lab may provide named presets such as phone, tablet, laptop, and desktop. Those names are test labels only; they do not create separate runtime implementations.

## 7. Bootstrap and ng-bootstrap Rules

Use Bootstrap 5.3.x through npm and the Angular build. Do not use a CDN in production.

Import only the required Bootstrap Sass modules. The initial approved set is documented in the frontend architecture and may be reduced further.

Do not indiscriminately add Bootstrap classes to every element. Use:

- Bootstrap grid and spacing for broad composition.
- Bootstrap form and button classes for standard controls.
- Project semantic classes for configurator-specific components.
- Native CSS for unique WebGL/configurator layout.

Use ng-bootstrap only when:

- The component needs interactive behavior such as modal, offcanvas, collapse, dropdown, tooltip, or popover.
- A native Angular implementation does not already exist.
- The dependency does not duplicate existing behavior.
- The component is tested for keyboard and screen-reader operation.

Do not load Bootstrap’s imperative JavaScript plugin and ng-bootstrap for the same widget.

## 8. Development Diagnostics

Development diagnostics must be deterministic and non-invasive.

They may:

- Display current viewport and configurator-container width bands.
- Mark horizontal overflow.
- Mark elements with undersized touch targets.
- Show unapproved viewport/container ranges.
- Outline shell regions and stacking contexts.
- Report DOM class counts and style guardrail violations.

They must not:

- Change business state.
- Change layout dimensions in a way that hides production bugs.
- run in production or WooCommerce builds.
- expose credentials, private endpoints, AppData secrets, or employee information.

A viewport/container band starts as unverified. Only Marcel may mark a band approved in the manual coverage registry after visual and functional review.

## 9. Development Admin Rules

The AppData/WebGL admin is development-only. Production and WooCommerce builds must use `src/app/development-admin/admin-entry.disabled.ts` through `angular.json` file replacements.

Do not expose admin components, admin labels, employee login/PIN UI, or the internal verification endpoint in production or WooCommerce bundles.

`src/php/appdata-admin.php` is a local development endpoint and must not be copied into production or WooCommerce build outputs.

Employee verification is server-to-server only: Angular calls `/appdata-admin.php`; PHP calls the verification service with `X-Internal-Verification-Key` from local config or environment.

Never store login or PIN in browser storage, logs, database tables, audit metadata, commits, documentation, screenshots, or test fixtures.

AppData edits must clone and preserve the complete snapshot. Unknown fields are compatibility-sensitive and must not be dropped by partial form reconstruction.

## 10. Build and Runtime Rules

Do not run `prebuild.js` unless the task explicitly asks for version mutation.

Do not commit generated outputs:

- `node_modules/`
- `dist/`
- `.angular/`
- `coverage/`
- `out-tsc/`
- `_shop/woocommerce/OneRingconf/dist/`
- `.deploy/`
- source maps
- minified bundles
- IDE files
- temporary screenshots
- temporary audit outputs

Keep local secrets out of Git. Use `src/php/config.local.php` or environment variables matching `ONERINGCONF_*`.

Do not print credentials, tokens, private endpoints, customer data, or production-like database details in docs, terminal summaries, commits, or PR text.

Do not use:

- `npm audit fix --force`
- `npm install --force`
- `npm install --legacy-peer-deps`
- framework migration force flags
- package-lock deletion as a conflict-resolution strategy

Dependency changes require `npm ci` verification from the committed lockfile.

## 11. Frontend Quality Gates

New or migrated code must pass the frontend guardrail scripts introduced by the migration:

- no new forbidden CSS constructs,
- no regression in documented class-count limits,
- no new legacy flex mixin usage,
- no development stylesheet in production artifacts,
- no Bootstrap JavaScript bundle unless explicitly approved,
- no duplicated mobile/tablet/desktop templates,
- no unexplained CSS or DOM metric regression.

Temporary legacy exceptions must be recorded in a baseline/allowlist with the owning migration step. The allowlist may only shrink.

Final target budgets are documented under `docs/frontend-modernization/`. Do not raise a budget to make a failing build green without an explicit documented decision.

## 12. Required Checks

For changes that affect build, runtime, PHP contracts, WooCommerce output, dependencies, styles, templates, or frontend architecture, run and report the applicable subset:

```bash
npm ci
npm run frontend:audit
npm run frontend:guardrails
npm run stylelint
npm run build:development
npm run build:production
npm run build:woocommerce
npm run check:admin-exclusion
npm run test:ci
npm run test:smoke
```

Run WooCommerce/wp-env checks when Docker is available and the task touches plugin integration:

```bash
npm run wp:start
npm run wp:setup
npm run wp:test
npm run wp:stop
```

If a compatible Node runtime, Chrome, PHP, Docker, WordPress, credentials, external service, or real device is unavailable, stop that verification path, document the exact blocker, and route the corresponding gate to `Marcel/`. Do not claim the check passed.

## 13. Manual Gates

Codex cannot approve subjective visual fidelity, real-device behavior, real WooCommerce installation behavior, customer-facing wording, final brand appearance, or production release.

A step marked with a Marcel gate is incomplete until the matching checklist under `Marcel/` is signed off.

## 14. Documentation and Status

Current architecture documents live under `docs/architecture/`.

Architectural decisions live under `docs/decisions/`.

Frontend migration documents live under `docs/frontend-modernization/`.

After every migration step:

- update `MIGRATION_STATUS.md`,
- update the affected functional contract,
- record newly discovered legacy exceptions,
- record checks executed and exact blockers,
- name the next permitted step,
- do not begin the next step automatically.

Historical inventory may describe baseline behavior. Current build and migration documents must describe the supported WooCommerce-only state.
