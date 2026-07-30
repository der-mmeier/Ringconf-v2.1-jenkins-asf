# Step 01 Check Results

Date: 2026-07-28
Branch: `refactor/3.0.0-frontend-bootstrap`
Commit: `d58b6df63bb8fa0ac1e8a52efc153d3029f8b937`
Version: `2.7.10.3`

## Toolchain

- Node: `v24.18.0`
- npm: `12.0.1`
- Required npm range: `>=11 <12`
- Toolchain note: `npm ci` completed, but npm emitted `EBADENGINE` because local npm is outside the declared range.

## Checks

| Command | Exit | Result | Notes |
|---|---:|---|---|
| `npm.cmd ci` | 0 | passed | `EBADENGINE` warning for npm 12.0.1; npm reported 18 audit vulnerabilities; no audit fix was run. |
| `npm.cmd run build:development` | 0 | passed | Initial raw size 16.46 MB; main 11.82 MB; styles 4.68 kB. |
| `npm.cmd run build:production` | 0 | passed with warning | Initial raw size 7.50 MB; estimated transfer 1.23 MB; main 7.46 MB; styles 3.69 kB. Warning: initial bundle exceeds 5.00 MB warning budget by 2.50 MB. |
| `npm.cmd run build:woocommerce` | 0 | passed | Initial raw size 7.50 MB; estimated transfer 1.23 MB; main 7.46 MB; styles 3.69 kB. Included WooCommerce package, admin-exclusion, static, module-entry, bootstrap and package-validator checks. |
| `npm.cmd run frontend:audit` | 0 | passed | Wrote `baseline-audit.json` and `baseline-audit.md`. |
| `npm.cmd run start` | 0 | passed | Runtime smoke: `HTTP 200` from `http://127.0.0.1:4200/`; server stopped afterwards. |

## Boundaries

This check result does not approve visual fidelity, real-device behavior, TR/VR/MR functional parity, or a real WooCommerce installation. Those remain manual gates.
