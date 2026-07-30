# Angular-/Bootstrap-Integration

## Bootstrap CSS

Bootstrap wird als npm-Abhängigkeit installiert und über Sass selektiv importiert.

Voraussichtlich benötigte Module:

- functions
- variables/maps/mixins
- root/reboot/type
- containers/grid
- forms
- buttons/button-group
- nav
- card
- accordion nur bei echtem Einsatz
- alert
- modal/offcanvas nur bei echtem Einsatz
- spinners
- helpers
- ausgewählte utilities

Das tatsächliche Set wird nach Inventar entschieden. Nicht benötigte Komponenten werden nicht importiert.

## Bootstrap JavaScript

Die vollständige Bootstrap-JavaScript-Datei wird nicht global geladen.

Interaktive Widgets werden:

- mit Angular selbst umgesetzt, oder
- über ng-bootstrap 21 mit schmalen Entry-Point-Imports eingebunden.

Nie beide Mechanismen für dieselbe Komponente.

## Angular View Encapsulation

Emulated Encapsulation bleibt der Standard. `_ngcontent-*`-Attribute sind normal und kein Grund, CSS global zu machen.

`ViewEncapsulation.None` ist nur für bewusst globale Foundation-/Shell-Komponenten mit dokumentierter Begründung zulässig.

## Formulare

Bestehende Template-driven oder Reactive-Forms-Logik wird nicht im selben Step grundlegend umgebaut. Die Migration ersetzt zuerst Markup und Darstellung. Ein späterer separater Logic-Refactor benötigt eigenen Auftrag.

## Change Detection und WebGL

UI-Änderungen dürfen keine unnötige Babylon-Scene-Neuerstellung auslösen. Track-Ausdrücke, stabile Inputs und gezielte Updates sind verpflichtend.
