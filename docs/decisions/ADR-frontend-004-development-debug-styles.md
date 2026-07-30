# ADR Frontend 004: Development-only Diagnostik

- Status: Accepted
- Datum: 2026-07-23

## Entscheidung

`development.scss` wird nach `production.scss` ausschließlich im Development-Build geladen.

## Funktionen

- Breitenbandanzeige,
- Containerbreite,
- Overflow-Markierung,
- Touch-Target-Hinweise,
- unbestätigte Coverage-Bänder.

## Einschränkung

CSS kann nicht automatisch wissen, ob ein Layout fachlich freigegeben wurde. Freigaben stehen in einer expliziten Development-Coverage-Registry und werden von Marcel gesetzt.
