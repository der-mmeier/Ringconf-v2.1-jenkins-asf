# Progressive Frontend Budgets

Budgets werden in Step 01 gemessen und in Step 06 technisch abgesichert.

## Metriken

- Globales kompiliertes CSS
- Summe Component Styles
- größtes Component Style
- Anzahl SCSS/CSS-Dateien
- Anzahl manuell gesetzter Klassen
- maximale Klassen pro Element
- `!important`
- `::ng-deep`
- ID-Selektoren
- Legacy-Flex-Mixin-Aufrufe
- DOM-Elementzahl repräsentativer Ansichten
- initialer JS-Bundle
- Bootstrap-/ng-bootstrap-Anteil

## Regel

Ein Budget wird nicht erhöht, um einen Fehler zu verstecken. Übergangsbudgets dürfen nur mit dokumentiertem Abbauplan existieren.

## Finale Zielrichtung

- Legacy-Flex-Mixins: 0
- neue `::ng-deep`: 0; final möglichst 0 gesamt
- neue Production-`!important`: 0; final möglichst 0 gesamt
- Development-CSS im Production/Woo-Artefakt: 0 Bytes
- duplizierte Geräte-Templates: 0
- unregistrierte Breakpoints: 0
