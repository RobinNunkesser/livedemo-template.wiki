# ADR-002: Datenquellenstrategie im MVP

- **Status:** Accepted
- **Datum:** 2026-06-08
- **Kontext:** Das Projekt braucht verlaessliche Daten ohne Abhaengigkeit von Hochschul-Integrationen im MVP.

## Entscheidungsfrage

Wie sollen Mensadaten, Stundenplan, Dozentenliste und Aufgaben im MVP bezogen und gespeichert werden?

## Optionen

1. Vollstaendig remote (API/SSO/LMS) fuer alle Features
2. Hybrid: OpenMensa remote, sonst lokale Datenquellen
3. Vollstaendig lokal fuer alle Features

## Entscheidung

Wir verwenden eine **Hybrid-Strategie**:

- Mensadaten: OpenMensa-API (remote)
- Stundenplan/Dozentenliste: lokal (JSON oder Quellcode-Liste)
- Uebungsaufgaben: lokal persistent (SQLite)

## Trade-offs

**Vorteile:**

- Schnelle Umsetzbarkeit im Semester
- Niedrige externe Abhaengigkeit ausser OpenMensa
- Klare Trennung zwischen referenzierten Daten und nutzerverwalteten Daten

**Nachteile:**

- Stundenplan/Dozentenliste sind ohne Sync nicht automatisch aktuell
- Keine geraeteuebergreifende Synchronisierung im MVP

## Konsequenzen

- Repositories muessen gemischte Datenquellen konsistent abstrahieren
- Nicht-funktionale Anforderungen fuer Offline-Verhalten sind relevant
