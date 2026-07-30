# Responsive- und Container-Query-Policy

## Grundsatz

Mobile first bedeutet: Die schmalste sinnvolle Darstellung ist der Default. Erweiterungen erfolgen mit `min-width`.

## Bootstrap-Breakpoints

Bootstrap 5.3.x ist die zentrale Viewportskala:

- xs: unter 576 px
- sm: ab 576 px
- md: ab 768 px
- lg: ab 992 px
- xl: ab 1200 px
- xxl: ab 1400 px

Diese Werte werden nicht in Komponenten kopiert. Bootstrap-Mixins oder zentrale Tokens werden verwendet.

## Configurator-Container

Der Configurator-Host erhält:

```scss
:host {
  container-name: ring-configurator;
  container-type: inline-size;
}
```

Container-Schwellen werden nach tatsächlichem Platzbedarf festgelegt, nicht nach Gerätenamen. Startwerte müssen in Step 07 anhand der echten Inhalte verifiziert werden.

Empfohlene initiale Arbeitswerte:

- stacked: Default
- compact split: ab ca. 52rem Containerbreite
- wide: ab ca. 75rem Containerbreite

Diese Werte sind Hypothesen und müssen im Viewport-Lab geprüft werden.

## Kleine Höhen

Breite allein reicht nicht. Die Oberfläche muss auch bei kleinen Höhen, Landscape und Bildschirmtastatur funktionieren. Fixed Footer und Full-Viewport-Höhen benötigen `dvh`/Safe-Area-Prüfung.

## iFrame

Die Hostseite darf breit sein, während der iFrame schmal ist. Deshalb darf die Shell nicht ausschließlich auf `window.innerWidth` oder Viewport-Media-Queries reagieren.

## Coverage Registry

Development beginnt mit unbestätigten Breitenbändern. Marcel markiert ein Band erst nach Prüfung als freigegeben. Die Registry ist Diagnose, keine Produktionslogik.
