# ADR Frontend 002: Keine Geräte-Builds oder Geräte-Templates

- Status: Accepted
- Datum: 2026-07-23

## Entscheidung

Es gibt keine separaten Smartphone-, Tablet- oder Desktop-Builds und keine vollständigen Templatekopien je Gerätekategorie.

## Ersatz

- mobile-first CSS,
- Bootstrap Breakpoints,
- Container Queries,
- ein Development-Viewport-Lab,
- Compact-/Wide-Shell ausschließlich auf Layoutkompositionsebene.

## Gründe

Gerätekategorien sind wegen iFrame, Split-Screen, Zoom und Orientierung nicht zuverlässig. Duplizierte Templates vervielfachen Fehler, Tests und Wartung.
