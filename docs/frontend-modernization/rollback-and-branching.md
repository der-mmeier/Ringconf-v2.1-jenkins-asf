# Branching und Rollback

## Empfohlener Arbeitsbranch

`refactor/3.0.0-frontend-bootstrap`

Die tatsächliche Zielversion wird erst beim Release festgelegt.

## Regeln

- Start von sauberem `main` auf Version 2.7.10.3.
- Vor Beginn Tag oder unveränderlicher Commit als Baseline notieren.
- Ein Commit pro nachvollziehbarem Teilziel.
- Keine Vermischung mit neuen Fachfeatures.
- Nach jedem Step ein lauffähiger Zustand.
- Kein Rebase/Force-Push auf gemeinsam genutzte freigegebene Historie ohne Marcel-Entscheidung.

## Rollback

Jeder Step muss einzeln revertierbar sein. Der alte Stylepfad wird erst in Step 22 entfernt. Der finale Altpfad wird erst in Step 24 gelöscht.
