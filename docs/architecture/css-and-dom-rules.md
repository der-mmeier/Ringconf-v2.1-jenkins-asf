# CSS-, SCSS- und DOM-Regeln

## Ziel

Weniger Regeln, geringere Spezifität, weniger bedeutungslose Klassen und ein DOM, dessen Struktur aus der Funktion erklärbar ist.

## Schichten

1. Bootstrap/Foundation
2. Tokens
3. Shell/Layout
4. Component Styles
5. dokumentierte Project Utilities
6. Development Diagnostics

## Namensgebung

Projektklassen verwenden kurze, semantische Namen mit `rc-`-Präfix für globale/shellweite Patterns:

- `.rc-shell`
- `.rc-canvas-region`
- `.rc-panel-region`
- `.rc-option-card`
- `.rc-field-message`

Innerhalb eines Angular-Komponentenstyles reichen lokale Namen wie `.header`, `.options`, `.preview`, weil View Encapsulation die Komponente begrenzt. Keine künstlich langen BEM-Ketten, wenn der Scope bereits eindeutig ist.

## Klassenbudget

- Normalfall: 1–4 Klassen pro Element.
- Review-Schwelle: mehr als 6 Klassen.
- Wiederholt sich dieselbe lange Utility-Kombination, wird sie zu einem semantischen Pattern.
- Angular-Zustandsklassen und generierte `_ngcontent-*`-Attribute zählen nicht als manuell gepflegte Projektklassen.

## Selektoren

Bevorzugt:

```scss
:host { display: block; }

.options { display: grid; }

.option[aria-checked="true"] { ... }
```

Verboten:

```scss
#ONE .right-side .tab-wrapper .stone-panel .option img { ... }
```

## Verschachtelung

Maximal zwei Selektorebenen. Pseudoklassen und Media/Container-Blöcke zählen nicht als zusätzliche konzeptionelle Komponente.

## Wrapper

Ein Wrapper ist nur zulässig für:

- Semantik,
- Layout,
- Messung,
- Fokus-/Scrollcontainer,
- Overlaypositionierung,
- Angular-Templatekontrolle.

Ein Wrapper nur für einen CSS-Hook ist ein Fehler.

## Dynamische Styles

Inline-Style ist nur zulässig für:

- numerische Werte, die aus dem Modell kommen,
- CSS Custom Properties,
- Canvas-/WebGL-Abmessungen, wenn technisch erforderlich.

Farbe, Abstand, Layout und Zustände gehören nicht in dynamische Style-Strings.

## Responsive Regeln

Allgemeine Viewportregeln verwenden zentrale Bootstrap-Breakpoints. Configurator-spezifische Layoutregeln verwenden Container Queries. Einzelkomponenten definieren keine neuen willkürlichen Breakpoints.
