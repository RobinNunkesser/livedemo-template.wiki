# ADR-003: Uebungsaufgaben als nutzerverwaltete SQLite-Daten

- **Status:** Accepted
- **Datum:** 2026-06-08
- **Kontext:** Nutzer sollen Uebungsaufgaben selbst anlegen, pflegen und loeschen koennen.

## Entscheidungsfrage

Wie werden Uebungsaufgaben im MVP gespeichert und verwaltet?

## Optionen

1. Statische Seed-Daten (Quellcode/JSON), read-only
2. Lokale Datei-basierte Speicherung ohne relationale Struktur
3. Lokale relationale Persistenz mit SQLite und CRUD

## Entscheidung

Wir verwenden **SQLite mit CRUD** fuer Uebungsaufgaben.

## Trade-offs

**Vorteile:**

- Daten bleiben nach App-Neustart persistent erhalten
- Gute Basis fuer Filter/Sortierung nach Deadline, Status und Kurs
- Spaetere Migration zu Remote-Sync konzeptionell einfacher

**Nachteile:**

- Schema- und Migrationsmanagement noetig
- Etwas hoehere technische Komplexitaet als reine JSON-Speicherung

## Konsequenzen

- Repository und Mapping-Schicht fuer SQLite werden verbindlich
- Validation fuer Pflichtfelder wird beim Create/Update erzwungen
- Loeschoperationen erhalten eine explizite Bestaetigung im UI
