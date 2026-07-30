# Bekannter Ausgangsstand

Stand 2026-07-23:

- `main`
- Version `2.7.10.3`
- Angular 22.0.5
- Babylon.js 9.15.0
- TypeScript 6.0.3
- Node-Anforderung >=24.15.0 <25
- globale Styles aktuell über `src/styles.scss`
- historische Basis in `src/default.scss`
- historische Flexbox-Mixins in `src/flex.scss`
- Development-, Production- und WooCommerce-Buildkonfigurationen vorhanden
- Development Admin wird in Production/WooCommerce per File Replacement deaktiviert
- WooCommerce-Ziel `_shop/woocommerce/OneRingconf/dist`

Diese Datei ist keine vollständige Inventur. Step 01 erzeugt die belastbare technische Baseline.

## Governance gap to verify in Step 01

The inherited repository instructions mention `npm run test:smoke`, while the publicly inspected `package.json` at version 2.7.10.3 did not expose that script in the reviewed section. Codex must verify the real checkout. A missing required script is documented and resolved deliberately; it is not silently treated as passed.
