# ADR Frontend 003: Schrittweise Strangler-Migration

- Status: Accepted
- Datum: 2026-07-23

## Entscheidung

Die Oberfläche wird funktional vertikal migriert. Bestehende Fachlogik bleibt bestehen. Legacy-Code wird erst nach nachgewiesener Parität entfernt.

## Gründe

Ein vollständiger Big-Bang-Patch wäre schwer kontrollierbar, würde Codex-Kontext überladen und könnte funktionierende Fachlogik beschädigen.

## Konsequenzen

Jeder Step hat Scope, automatisierte Checks und gegebenenfalls ein Marcel-Gate.
