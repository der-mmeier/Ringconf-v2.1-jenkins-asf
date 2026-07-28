# Step 01 Baseline Audit

Generated: 2026-07-28T18:38:55.574Z
Branch: refactor/3.0.0-frontend-bootstrap
Commit: f7086f7067dca4dc71a1e55e95b565f3d0d441a4
Package version: 2.7.10.3

## Scope

This is a technical inventory only. It does not approve visual parity, real-device behavior, WooCommerce behavior, or TR/VR/MR functional parity.

## Totals

- Source files scanned: 72
- Source bytes scanned: 275152
- Global style bytes: 8454
- Component style bytes: 106605
- HTML/template bytes: 142961
- !important: 8
- ::ng-deep: 0
- ID selectors: 23
- Inline style attributes: 94
- Angular style bindings: 9
- Media queries: 33
- Container queries: 2
- Custom width queries: 7
- Legacy flex mixins: 319
- Static class attributes: 592
- Static classes: 720
- Elements with more than six static classes: 0
- Maximum static classes on one element: 4
- Maximum HTML depth: 11
- Maximum Sass block depth: 8

## Files By Kind

| Kind | Files | Bytes |
| --- | ---: | ---: |
| template | 34 | 142647 |
| component-style | 32 | 106605 |
| other-style | 2 | 17132 |
| global-style | 3 | 8454 |
| entry-html | 1 | 314 |

## Build Artifacts

| Target | Path | Exists | Files | Bytes |
| --- | --- | --- | ---: | ---: |
| development/production dist root | dist/ringconf-v2.1 | yes | 415 | 49145495 |
| woocommerce dist root | _shop/woocommerce/OneRingconf/dist | yes | 416 | 49142555 |
| woocommerce deploy package | .deploy/woocommerce | yes | 12 | 49331907 |

## Reachable Product Areas

- Primary customer hashes found in config template: profil, masse, material, fugen, steinbesatz, gravur, more
- Code-only/development hashes found in config template: admin, diamond
- App shell contains WebGL region: true
- App shell contains configurator panel: true
- App shell contains tools region: true
- App shell contains development diagnostics: true

- The reachable configurator template exposes the main customer flow via navigation hashes profil, masse, material, fugen, steinbesatz, gravur and more.
- The visible configuration panels are bound to RingData.list[0] and RingData.list[1] tabs, labelled with the existing female/male ring names.
- Development/admin and diamond panels are present in code paths but are gated by state/navigation and are not counted as ordinary customer areas in this audit.
- Optional preset slot structures exist in TypeScript and AppData handling; this audit records them as code/data structures only. Visual and functional TR/VR/MR parity is deferred to Step 02.

## Largest Source Files

| File | Kind | Bytes | Lines |
| --- | --- | ---: | ---: |
| src/app/development-admin/development-admin.component.html | template | 26797 | 492 |
| src/app/development-admin/calibration-studio/calibration-studio.component.html | template | 24960 | 397 |
| src/app/pdf/fontconverter/pure-min.css | other-style | 16449 | 11 |
| src/app/config-diamond/config-diamond.component.html | template | 13312 | 198 |
| src/app/menu/menu.component.scss | component-style | 10650 | 478 |
| src/app/config-stone/config-stone.component.html | template | 9419 | 234 |
| src/app/config-gap/config-gap.component.scss | component-style | 9209 | 368 |
| src/app/development-admin/calibration-studio/calibration-studio.component.scss | component-style | 9039 | 566 |
| src/app/config-engraving/config-engraving.component.html | template | 8147 | 177 |
| src/app/config-gap/config-gap.component.html | template | 8125 | 180 |
| src/app/development-admin/development-admin.component.scss | component-style | 7405 | 470 |
| src/app/config-stone/config-stone.component.scss | component-style | 6304 | 322 |
| src/app/multi-thumb-slider/multi-thumb-slider.component.html | template | 5994 | 145 |
| src/app/app.component.scss | component-style | 5897 | 219 |
| src/app/config-engraving/config-engraving.component.scss | component-style | 5785 | 314 |
| src/app/footer/footer.component.scss | component-style | 5212 | 227 |
| src/app/config-material/config-material.component.html | template | 4728 | 127 |
| src/app/tab-control/tab-control.component.scss | component-style | 4687 | 216 |
| src/app/menu/menu.component.html | template | 4391 | 106 |
| src/app/config/config.component.html | template | 4353 | 109 |
| src/app/webgl/webgl.component.scss | component-style | 4321 | 219 |
| src/app/config-material/config-material.component.scss | component-style | 4062 | 211 |
| src/app/multi-thumb-slider/multi-thumb-slider.component.scss | component-style | 3832 | 181 |
| src/app/slider-gap/slider-gap.component.html | template | 3801 | 52 |
| src/app/save-load/save-load.component.scss | component-style | 3735 | 182 |
| src/app/config/config.component.scss | component-style | 3724 | 193 |
| src/app/pdf/fontconverter/fontconverter.html | template | 3715 | 91 |
| src/flex.scss | global-style | 3654 | 154 |
| src/app/app.component.html | template | 3619 | 91 |
| src/app/ring-details/ring-details.component.scss | component-style | 3542 | 178 |

## Class Hotspots

| Template | Class attrs | Static classes | Max/element | >6 | Depth |
| --- | ---: | ---: | ---: | ---: | ---: |
| src/app/app.component.html | 10 | 16 | 4 | 0 | 3 |
| src/app/slider-gap/slider-gap.component.html | 26 | 46 | 4 | 0 | 9 |
| src/app/multi-thumb-slider/multi-thumb-slider.component.html | 37 | 56 | 3 | 0 | 5 |
| src/app/ring-details/ring-details.component.html | 25 | 46 | 3 | 0 | 5 |
| src/app/config-dimension/config-dimension.component.html | 13 | 17 | 2 | 0 | 4 |
| src/app/config-engraving/config-engraving.component.html | 42 | 49 | 2 | 0 | 5 |
| src/app/config-gap/config-gap.component.html | 33 | 39 | 2 | 0 | 6 |
| src/app/config-material/config-material.component.html | 26 | 28 | 2 | 0 | 4 |
| src/app/config-stone/config-stone.component.html | 54 | 60 | 2 | 0 | 6 |
| src/app/config/config.component.html | 25 | 26 | 2 | 0 | 4 |
| src/app/development-admin/calibration-studio/calibration-studio.component.html | 67 | 77 | 2 | 0 | 8 |
| src/app/development-admin/development-admin.component.html | 69 | 78 | 2 | 0 | 11 |
| src/app/footer/footer.component.html | 12 | 14 | 2 | 0 | 4 |
| src/app/local-storage/local-storage.component.html | 5 | 7 | 2 | 0 | 3 |
| src/app/menu/menu.component.html | 32 | 39 | 2 | 0 | 4 |
| src/app/mts-horizontal/mts-horizontal.component.html | 13 | 16 | 2 | 0 | 5 |
| src/app/pdf/fontconverter/fontconverter.html | 7 | 9 | 2 | 0 | 7 |
| src/app/webgl/webgl.component.html | 11 | 12 | 2 | 0 | 4 |
| src/app/checkbox/checkbox.component.html | 2 | 2 | 1 | 0 | 2 |
| src/app/config-admin/config-admin.component.html | 7 | 7 | 1 | 0 | 2 |

## Sass Nesting Hotspots

| Style file | Kind | Max block depth | Specificity |
| --- | --- | ---: | --- |
| src/app/config-gap/config-gap.component.scss | component-style | 8 | (2,1,5) |
| src/app/ring-details/ring-details.component.scss | component-style | 8 | (2,1,5) |
| src/app/tab-control/tab-control.component.scss | component-style | 7 | (0,2,4) |
| src/app/footer/footer.component.scss | component-style | 6 | (0,2,9) |
| src/app/menu/menu.component.scss | component-style | 6 | (2,1,1) |
| src/app/mts-horizontal/mts-horizontal.component.scss | component-style | 6 | (0,1,8) |
| src/app/save-load/save-load.component.scss | component-style | 6 | (1,1,3) |
| src/app/config-engraving/config-engraving.component.scss | component-style | 5 | (2,1,14) |
| src/app/config-material/config-material.component.scss | component-style | 5 | (1,1,12) |
| src/app/config-profile/config-profile.component.scss | component-style | 5 | (1,0,10) |
| src/app/config-stone/config-stone.component.scss | component-style | 5 | (1,0,9) |
| src/app/logger/logger.component.scss | component-style | 5 | (1,1,5) |
| src/app/multi-thumb-slider/multi-thumb-slider.component.scss | component-style | 5 | (1,0,5) |
| src/app/tools/tools.component.scss | component-style | 5 | (0,1,2) |
| src/app/dropdown/dropdown.component.scss | component-style | 4 | (2,0,14) |
| src/app/local-storage/local-storage.component.scss | component-style | 4 | (1,1,7) |
| src/app/webgl/webgl.component.scss | component-style | 4 | (1,1,12) |
| src/app/app.component.scss | component-style | 3 | (0,2,0) |
| src/app/checkbox/checkbox.component.scss | component-style | 3 | (1,1,10) |
| src/app/config-dimension/config-dimension.component.scss | component-style | 3 | (0,1,1) |

## Legacy Exception Hotspots

### !important

| File | !important |
| --- | ---: |
| src/app/checkbox/checkbox.component.scss | 2 |
| src/app/config-stone/config-stone.component.scss | 2 |
| src/app/development-admin/calibration-studio/calibration-studio.component.scss | 1 |
| src/app/footer/footer.component.scss | 1 |
| src/app/pdf/fontconverter/pure-min.css | 1 |
| src/default.scss | 1 |

### ::ng-deep

_Keine Einträge._

### Legacy Flex Mixins

| File | Mixins |
| --- | ---: |
| src/app/menu/menu.component.scss | 38 |
| src/app/footer/footer.component.scss | 33 |
| src/app/config-gap/config-gap.component.scss | 31 |
| src/app/config-stone/config-stone.component.scss | 31 |
| src/app/tab-control/tab-control.component.scss | 27 |
| src/app/save-load/save-load.component.scss | 25 |
| src/app/tools/tools.component.scss | 19 |
| src/app/config-engraving/config-engraving.component.scss | 18 |
| src/app/config-material/config-material.component.scss | 13 |
| src/app/config/config.component.scss | 11 |
| src/app/ring-details/ring-details.component.scss | 11 |
| src/app/config-profile/config-profile.component.scss | 10 |
| src/app/dropdown/dropdown.component.scss | 8 |
| src/app/local-storage/local-storage.component.scss | 7 |
| src/app/property-sync-dialog/property-sync-dialog.component.scss | 7 |

### Inline Styles

| File | Inline styles |
| --- | ---: |
| src/app/config-diamond/config-diamond.component.html | 46 |
| src/app/multi-thumb-slider/multi-thumb-slider.component.html | 21 |
| src/app/slider-gap/slider-gap.component.html | 17 |
| src/app/config-stone/config-stone.component.html | 4 |
| src/app/config-material/config-material.component.html | 2 |
| src/app/stonexy/stonexy.component.html | 2 |
| src/app/app.component.html | 1 |
| src/app/config-admin/config-admin.component.html | 1 |

## Follow-up

Marcel reviews whether the inventory covers all visible main areas, known problem files, and the distinction between reachable customer areas and code/data-only TR/VR/MR structures.
