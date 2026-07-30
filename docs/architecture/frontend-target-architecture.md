# Frontend Target Architecture

## Verantwortungsgrenzen

### PHP

PHP bleibt zuständig für:

- Authentifizierung und Development-Admin-Gate,
- AppData und Presets,
- Datenbank- und API-Zugriffe,
- Preis- und Serverlogik,
- PDF-Endpunkte,
- WooCommerce-Bridge.

### Angular

Angular bleibt zuständig für:

- Komponentenbaum,
- Zustand und Datenbindung,
- Formulare und Validierungsanzeige,
- Nutzerereignisse,
- bedingte Sichtbarkeit,
- Dialoge und Overlays,
- Lebenszyklus des DOM,
- Bindung der vorhandenen Fachlogik an die Oberfläche.

### Bootstrap

Bootstrap liefert:

- Reboot und Grundtypografie,
- mobile-first Grid und Container,
- standardisierte Form- und Buttonbasis,
- ausgewählte Utilities,
- ausgewählte visuelle Komponenten.

Bootstrap entscheidet nicht über Geschäftslogik und manipuliert nicht imperativ Angular-DOM.

### Native CSS

Native CSS liefert:

- Configurator Shell,
- CSS Grid,
- Container Queries,
- CSS Custom Properties,
- Tenant-Branding,
- komponentenspezifische Darstellung,
- Development-Diagnostik.

### Babylon.js

Babylon bleibt für Szene, Meshes, Materialien, Kameras und Rendering zuständig. Die Frontendmigration darf nur den Canvas-Host, Resize und Bediencontrols neu anbinden.

## Zielkomponenten

```text
app
├── layout
│   ├── configurator-shell
│   ├── configurator-canvas-region
│   ├── configurator-panel-region
│   └── configurator-actions-region
├── navigation
│   └── configurator-step-navigation
├── ui
│   ├── button
│   ├── field
│   ├── option-card
│   ├── alert
│   ├── spinner
│   └── dialog
├── config-profile
├── config-dimension
├── config-material
├── config-gap
├── config-stone
├── config-engraving
├── ring-details
├── save-load
├── pdf
├── webgl
└── development-admin
```

Die bestehenden Fachkomponenten dürfen umbenannt oder zusammengeführt werden, wenn ihre Verträge erhalten bleiben und der Step dies abdeckt.

## Shell-Modi

Es gibt keine Geräteimplementierungen. Die Shell hat responsive Layoutzustände:

- **stacked**: Canvas, Navigation und Panel vertikal.
- **split**: Canvas und Panel nebeneinander.
- **wide**: zusätzliche Platzierung für Summary/Aktionen.

Die Zustände richten sich nach der Breite des Configurator-Containers, nicht nach Gerät oder User Agent.

## Datenfluss

Die neue Oberfläche darf bestehende Services und Datenmodelle wiederverwenden. Präsentationskomponenten sollen Daten über Inputs erhalten und Aktionen über Outputs/Callbacks melden. Direkte globale DOM-Abfragen sind zu vermeiden.

## Migration

Zuerst wird die Shell um bestehende Komponenten gebaut. Danach werden die Komponenten nacheinander migriert. Erst am Ende wird der Legacy-Stylepfad entfernt.
