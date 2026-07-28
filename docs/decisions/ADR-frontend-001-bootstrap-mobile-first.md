# ADR Frontend 001: Bootstrap mobile first

- Status: Accepted
- Datum: 2026-07-23

## Entscheidung

Bootstrap 5.3.x wird als kontrolliertes CSS-Fundament für Grid, Reboot, Forms, Buttons und ausgewählte Utilities verwendet.

Angular bleibt Besitzer des DOM und der Interaktionen. Bootstrap-JavaScript wird nicht global geladen.

## Gründe

- etablierte responsive Möglichkeiten,
- schnelle Standardisierung,
- vorhandene Erfahrung,
- geringeres Risiko als ein Utility-first-Neuaufbau,
- neutral genug für verschiedene Juwelier-Brandings.

## Konsequenzen

Bootstrap wird selektiv importiert. Bestehende Styles werden nicht einfach darübergelegt, sondern schrittweise abgelöst.
