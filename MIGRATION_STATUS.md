# Frontend Migration Status

Baseline: `main` / `2.7.10.3` / Stand 2026-07-23

Erlaubte Statuswerte: `BLOCKED`, `READY`, `IN_PROGRESS`, `CODEX_DONE`, `MARCEL_REVIEW`, `DONE`, `SKIPPED_WITH_DECISION`.

| Step | Titel | Owner | Ergebnis | Gate | Status | Commit/PR | Notizen |
|---:|---|---|---|---|---|---|---|
| 00 | Governance installieren | Codex | AGENTS/docs/status im Repo; keine Produktivlogik | Marcel bestaetigt Branch/Backup | DONE |  | Gate 00 von Marcel am 2026-07-28 bestaetigt |
| 01 | Baseline inventarisieren | Codex | CSS-, DOM-, Template-, Bundle- und Abhaengigkeitsbericht | Marcel prueft Vollstaendigkeit | DONE |  | Gate 01 von Marcel vor Step 02 bestaetigt |
| 02 | Funktions- und Bildbaseline einfrieren | Codex + Marcel | Funktionsvertrag, Screenshots, Testkonfigurationen | Marcel signiert Baseline | DONE |  | Gate 02 von Marcel am 2026-07-28 nach Hotfix `f7086f7` bestaetigt |
| 02A | Ring-Ensemble und isolierten Editor spezifizieren | Codex + Marcel | Ringrollen, Editorablauf, Babylon-Coordinator, Testmatrix | Marcel genehmigt Vertrag | DONE |  | Gate 02A von Marcel freigegeben; Platzierung/Kardinalitaet in `fa4d563` dokumentiert |
| 02B | Ring-Ensemble und isolierten Babylon-Editor implementieren | Codex + Marcel | transaktionaler Editor und Ensemble-Grundlage | Marcel bestaetigt Funktion/3D | MARCEL_REVIEW |  | Codex-Implementierung und Checks in `docs/frontend-modernization/step-02b-check-results.md`; MR-Ableitungsregeln bleiben fachlich gatepflichtig |
| 02B.1 | Memoirering-Editor und Rendering-Hotfix | Codex + Marcel | MR-Profilfilter, enger Steinbesatz-Scope und abgeleitete Masse | Marcel bestaetigt MR-Runtime | MARCEL_REVIEW |  | Codex-Implementierung und Checks in `docs/frontend-modernization/step-02b-1-check-results.md`; MR-Follow-up reduziert Fassung, Material und Gravur auf freigegebenen Scope |
| 02C | Neue Ensemble-Funktion als Migrationsbaseline einfrieren | Codex + Marcel | signierte Ensemble-Baseline | Marcel signiert Baseline | BLOCKED |  | Wartet auf 02B |
| 03 | Bootstrap-Abhaengigkeiten und Importstrategie | Codex | Bootstrap 5.3.x; ng-bootstrap nur vorbereitet | Builds gruen | BLOCKED |  | Wartet auf 02A, 02B und 02C |
| 04 | Production-/Development-Style-Entrypoints | Codex | saubere Buildkanaele, Debug-CSS nur Development | Artifact-Exclusion geprueft | BLOCKED |  |  |
| 05 | Design Tokens und Branding-Vertrag | Codex + Marcel | CSS Custom Properties, Bootstrap Mapping | Marcel genehmigt visuelle Basis | BLOCKED |  |  |
| 06 | Guardrails, Stylelint und Audit-CI | Codex | messbare Regeln, schrumpfende Legacy-Allowlist | Keine neue Altlast | BLOCKED |  |  |
| 07 | Neue responsive Configurator Shell | Codex | mobile-first Shell, Container Queries | Marcel prueft Grundlayout | BLOCKED |  |  |
| 08 | Development Viewport Lab | Codex | ein Runtime-Template, reproduzierbare Breiten | Marcel prueft Presets | BLOCKED |  |  |
| 09 | UI-Primitives und Form Controls | Codex | Buttons, Felder, Optionen, Hinweise | Tastatur/Touch geprueft | BLOCKED |  |  |
| 10 | Navigation und Tab-System | Codex | responsive Navigation ohne Logikaenderung | Marcel prueft Bedienung | BLOCKED |  |  |
| 11 | WebGL-Canvas in neue Shell integrieren | Codex | Canvas, Resize, Kamera, Overlays unveraendert | Marcel prueft 3D-Verhalten | BLOCKED |  |  |
| 12 | Profil migrieren | Codex | Profil-UI vollstaendig neu | Funktionsparitaet | BLOCKED |  |  |
| 13 | Masse/Masse migrieren | Codex | Dimensionen, Slider, Validierung | Funktionsparitaet | BLOCKED |  |  |
| 14 | Material migrieren | Codex | Materialauswahl und Darstellung | Funktionsparitaet | BLOCKED |  |  |
| 15 | Fugen/Stufen migrieren | Codex | alle zulaessigen Varianten | Funktionsparitaet | BLOCKED |  |  |
| 16 | Steinbesatz migrieren | Codex | Steintyp, Farbe, Anzahl, Fallbacks | Funktionsparitaet | BLOCKED |  |  |
| 17 | Gravur migrieren | Codex | innen/aussen/Sondergravuren | Funktionsparitaet | BLOCKED |  |  |
| 18 | Summary, Save/Load, PDF und Dialoge | Codex | sekundaere Workflows | Funktionsparitaet | BLOCKED |  |  |
| 19 | Menue, Footer und globale Oberflaeche | Codex | App-Chrome vereinheitlicht | Marcel prueft Gesamtbild | BLOCKED |  |  |
| 20 | Development Admin sauber einpassen | Codex | Admin funktional, produktiv ausgeschlossen | Admin-Exclusion gruen | BLOCKED |  |  |
| 21 | Responsive, A11y, Keyboard und Touch Hardening | Codex + Marcel | Breitenmatrix und Bedienbarkeit | Realgeraetefreigabe | BLOCKED |  |  |
| 22 | Legacy CSS und unnoetigen DOM entfernen | Codex | default/flex/Altklassen soweit ersetzt | Audit zeigt klare Reduktion | BLOCKED |  |  |
| 23 | Performance, Budgets, WooCommerce und iFrame | Codex + Marcel | Bundles, Resize, Einbettung, Plugin | Woo/iFrame-Freigabe | BLOCKED |  |  |
| 24 | Vollregression, Cutover und Release | Codex + Marcel | neue Oberflaeche ist Standard; Altpfad entfernt | Marcel Release-Freigabe | BLOCKED |  |  |
| 25 | Post-Migration Governance | Codex | dauerhafte Regeln, Wartungsprozess, Backlog | Abschluss signiert | BLOCKED |  |  |

## Fortschrittsregeln

- Nur ein Step darf `IN_PROGRESS` sein.
- `CODEX_DONE` bedeutet nicht automatisch abgeschlossen.
- Steps mit manuellem Gate wechseln zunaechst auf `MARCEL_REVIEW`.
- Der naechste Step wird erst `READY`, wenn alle vorherigen Pflicht-Gates `DONE` sind.
- Ein uebersprungener Step benoetigt einen Eintrag in `Marcel/DECISION_LOG.md`.
