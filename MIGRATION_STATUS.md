# Frontend Migration Status

Baseline: `main` / `2.7.10.3` / Stand 2026-07-23

Erlaubte Statuswerte: `BLOCKED`, `READY`, `IN_PROGRESS`, `CODEX_DONE`, `MARCEL_REVIEW`, `DONE`, `SKIPPED_WITH_DECISION`.

| Step | Titel | Owner | Ergebnis | Gate | Status | Commit/PR | Notizen |
|---:|---|---|---|---|---|---|---|
| 00 | Governance installieren | Codex | AGENTS/docs/status im Repo; keine Produktivlogik | Marcel bestätigt Branch/Backup | DONE |  | Gate 00 von Marcel am 2026-07-28 bestätigt |
| 01 | Baseline inventarisieren | Codex | CSS-, DOM-, Template-, Bundle- und Abhängigkeitsbericht | Marcel prüft Vollständigkeit | DONE |  | Gate 01 von Marcel vor Step 02 bestätigt |
| 02 | Funktions- und Bildbaseline einfrieren | Codex + Marcel | Funktionsvertrag, Screenshots, Testkonfigurationen | Marcel signiert Baseline | DONE |  | Gate 02 von Marcel am 2026-07-28 nach Hotfix `f7086f7` bestätigt |
| 03 | Bootstrap-Abhängigkeiten und Importstrategie | Codex | Bootstrap 5.3.x; ng-bootstrap nur vorbereitet | Builds grün | DONE |  | Bootstrap 5.3.8 installiert; ng-bootstrap nicht installiert; Checks grün mit bekannten Warnungen |
| 04 | Production-/Development-Style-Entrypoints | Codex | saubere Buildkanäle, Debug-CSS nur Development | Artifact-Exclusion geprüft | READY |  | Nächster erlaubter Step nach Step 03 |
| 05 | Design Tokens und Branding-Vertrag | Codex + Marcel | CSS Custom Properties, Bootstrap Mapping | Marcel genehmigt visuelle Basis | BLOCKED |  |  |
| 06 | Guardrails, Stylelint und Audit-CI | Codex | messbare Regeln, schrumpfende Legacy-Allowlist | Keine neue Altlast | BLOCKED |  |  |
| 07 | Neue responsive Configurator Shell | Codex | mobile-first Shell, Container Queries | Marcel prüft Grundlayout | BLOCKED |  |  |
| 08 | Development Viewport Lab | Codex | ein Runtime-Template, reproduzierbare Breiten | Marcel prüft Presets | BLOCKED |  |  |
| 09 | UI-Primitives und Form Controls | Codex | Buttons, Felder, Optionen, Hinweise | Tastatur/Touch geprüft | BLOCKED |  |  |
| 10 | Navigation und Tab-System | Codex | responsive Navigation ohne Logikänderung | Marcel prüft Bedienung | BLOCKED |  |  |
| 11 | WebGL-Canvas in neue Shell integrieren | Codex | Canvas, Resize, Kamera, Overlays unverändert | Marcel prüft 3D-Verhalten | BLOCKED |  |  |
| 12 | Profil migrieren | Codex | Profil-UI vollständig neu | Funktionsparität | BLOCKED |  |  |
| 13 | Maße/Masse migrieren | Codex | Dimensionen, Slider, Validierung | Funktionsparität | BLOCKED |  |  |
| 14 | Material migrieren | Codex | Materialauswahl und Darstellung | Funktionsparität | BLOCKED |  |  |
| 15 | Fugen/Stufen migrieren | Codex | alle zulässigen Varianten | Funktionsparität | BLOCKED |  |  |
| 16 | Steinbesatz migrieren | Codex | Steintyp, Farbe, Anzahl, Fallbacks | Funktionsparität | BLOCKED |  |  |
| 17 | Gravur migrieren | Codex | innen/außen/Sondergravuren | Funktionsparität | BLOCKED |  |  |
| 18 | Summary, Save/Load, PDF und Dialoge | Codex | sekundäre Workflows | Funktionsparität | BLOCKED |  |  |
| 19 | Menü, Footer und globale Oberfläche | Codex | App-Chrome vereinheitlicht | Marcel prüft Gesamtbild | BLOCKED |  |  |
| 20 | Development Admin sauber einpassen | Codex | Admin funktional, produktiv ausgeschlossen | Admin-Exclusion grün | BLOCKED |  |  |
| 21 | Responsive, A11y, Keyboard und Touch Hardening | Codex + Marcel | Breitenmatrix und Bedienbarkeit | Realgerätefreigabe | BLOCKED |  |  |
| 22 | Legacy CSS und unnötigen DOM entfernen | Codex | default/flex/Altklassen soweit ersetzt | Audit zeigt klare Reduktion | BLOCKED |  |  |
| 23 | Performance, Budgets, WooCommerce und iFrame | Codex + Marcel | Bundles, Resize, Einbettung, Plugin | Woo/iFrame-Freigabe | BLOCKED |  |  |
| 24 | Vollregression, Cutover und Release | Codex + Marcel | neue Oberfläche ist Standard; Altpfad entfernt | Marcel Release-Freigabe | BLOCKED |  |  |
| 25 | Post-Migration Governance | Codex | dauerhafte Regeln, Wartungsprozess, Backlog | Abschluss signiert | BLOCKED |  |  |

## Fortschrittsregeln

- Nur ein Step darf `IN_PROGRESS` sein.
- `CODEX_DONE` bedeutet nicht automatisch abgeschlossen.
- Steps mit manuellem Gate wechseln zunächst auf `MARCEL_REVIEW`.
- Der nächste Step wird erst `READY`, wenn alle vorherigen Pflicht-Gates `DONE` sind.
- Ein übersprungener Step benötigt einen Eintrag in `Marcel/DECISION_LOG.md`.
