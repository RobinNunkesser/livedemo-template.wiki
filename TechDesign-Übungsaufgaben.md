# Tech-Design: Übungsaufgaben

> **Teaminternes Dokument** - technische Umsetzungsdetails zum Feature Übungsaufgaben.

## Zweck

Dieses Dokument ergänzt die fachliche Seite [Feature: Übungsaufgaben](Feature-Übungsaufgaben.md) um technische Entscheidungen.

## Architekturkontext

- Plattform: Flutter (Cross-Plattform, mobile first)
- State Management: Riverpod
- Persistenz (Phase 1): lokal in SQLite
- Datenquelle (Phase 2): Remote-Quelle mit lokalem Fallback

## Technische Leitlinien

- **Architektur:**
  - Trennung von UI, Logik und Datenzugriff (MVC-Variante, wie in Flutter üblich)
  - State Management erfolgt zentral mit Riverpod (siehe Architekturentscheidung)
  - Ziel: Klare Trennung von Präsentation (Widgets), Steuerung (Provider/StateNotifier) und Daten (Model)
- **Datenhaltung (Phase 1):** Aufgaben werden nutzerverwaltet lokal persistent in SQLite gespeichert
- **Datenhaltung (Phase 2, später):** Remote-Quelle (LMS-API, Hochschulsystem) mit lokalem Fallback möglich
- **Datenmodell:** Einträge enthalten:
  - Aufgabentitel, Beschreibung, Deadline, Status, Kurs, Priorität
  - Optional: Anhänge, Links, Zugeordneter Benutzer
- **Datenzugriff:**
  - Nutzer legt Aufgaben in der App an; Änderungen werden direkt lokal persistent gespeichert (Create/Update/Delete)
  - Beim App-Start werden Aufgaben aus lokalem Speicher geladen und in ein internes Modell überführt
  - Später: Remote-Quelle mit Download und lokalem Caching möglich
- **Validierung:** Pflichtfelder und Deadlines werden bei Eingabe/Bearbeitung geprüft
- **Sortierung & Filterung:** 
  - Standard: Nach Deadline aufsteigend
  - Optional: Nach Kurs, Priorität, Status

## Datenmodell und Schnittstellen

- Persistenzformat: SQLite (lokal)
- Pflichtfelder: Titel, Kurs, Deadline, Status
- Optionale Felder: Beschreibung, Prioritaet, Anhaenge
- Schnittstelle intern: Repository stellt CRUD + Filter/Sortierung bereit

## SQLite-Schema und Migrationsstrategie

**Entschiedenes Schema (v1):**

```sql
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  titel TEXT NOT NULL,
  beschreibung TEXT,
  kurs TEXT NOT NULL,
  deadline TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('offen', 'in_bearbeitung', 'erledigt')),
  prioritaet TEXT DEFAULT 'normal' CHECK(prioritaet IN ('niedrig', 'normal', 'hoch')),
  erstellt TEXT NOT NULL,
  aktualisiert TEXT NOT NULL,
  bearbeiter TEXT,
  anhaenge TEXT DEFAULT '[]'
);

CREATE INDEX idx_deadline ON tasks(deadline);
CREATE INDEX idx_status ON tasks(status);
CREATE INDEX idx_kurs ON tasks(kurs);
```

**Migrationsstrategie:**
- **Schema-Versionierung:** Eine Tabelle `schema_version` speichert die aktuelle Schemaversion.
- **Migration on Startup:** Bei App-Start wird geprüft, ob Schemaversion v1 existiert. Wenn nicht, wird das neue Schema erstellt.
- **Zukünftige Versionen:** Migrationen werden als nummerierte SQL-Skripte versioniert (migrate_v1_to_v2.sql, etc.).
- **Fehlerbehandlung:** Bei Migrationsfehler wird ein aussagekräftiges Logging durchgeführt; die App zeigt eine Fehlermeldung und gibt dem Nutzer die Möglichkeit, zu wiederholen oder die App neu zu starten.

**Beispiel Migrationskontrolle (Flutter/Dart):**
```dart
final db = await openDatabase(databasesPath);
final version = await db.rawQuery('PRAGMA user_version');
if (version == 0) {
  await db.execute(schema_v1_sql);
  await db.rawUpdate('PRAGMA user_version = 1');
}
```

## Offene Punkte

- Fehlerbehandlung bei fehlenden oder ungültigen Daten
- Benachrichtigungen (Local Notifications) für bevorstehende Deadlines
- Migration zu Remote-Quelle (Phase 2): LMS-API-Integration und Synchronisationsmechanismus
- Synchronisation mit Hochschulsystemen (iCal-Export, Webhook?)
- Duplikatvermeidung bei mehrfachem Sync

## Nicht enthalten

- ❌ LMS-/Hochschul-API-Synchronisation im MVP
- ❌ Team-/Gruppenaufgaben mit Mehrnutzer-Kollaboration
- ❌ Automatische Priorisierung durch KI-Regeln

---

## Datenmodell-Beispiel

**Lokal (persistente Nutzerdaten):**

```json
{
  "id": "task_001",
  "titel": "Hausaufgabe Mathe: Kapitel 3",
  "beschreibung": "Lösen Sie die Aufgaben 1-10 auf Seite 45",
  "kurs": "Mathe 1",
  "deadline": "2026-05-24T23:59:59Z",
  "priorität": "hoch",
  "status": "offen",
  "erstellt": "2026-05-19T10:00:00Z",
  "aktualisiert": "2026-05-19T10:00:00Z",
  "bearbeiter": null,
  "anhänge": []
}
```

**Sortierung im UI:**

```
1. Deadline: 2026-05-20 (überfällig) - rot
2. Deadline: 2026-05-22 (heute/morgen) - orange
3. Deadline: 2026-05-24 (nächste Woche) - grün
4. Deadline: 2026-06-01 (später) - neutral
```

---

*Letzte Aktualisierung: 2026-06-15*