# Architekturentscheidungen

> **Teaminternes Dokument** – Inhalt ist für das Entwicklungsteam bestimmt und wird nicht aktiv mit Kunden besprochen.

## Ziel dieses Dokuments

Das Team hält hier die wesentlichen technischen Entscheidungen fest – mit kurzem Grund. Kein vollständiges Designdokument; es reicht, wenn das Team weiß, worauf es aufbaut.

Ergaenzende Architekturartefakte:

- [Architektur-C4-Sichten](Architektur-C4-Sichten.md)
- [ADR-001: Plattform Flutter](ADR-001-Plattform-Flutter.md)
- [ADR-002: Datenquellenstrategie MVP](ADR-002-Datenquellenstrategie-MVP.md)
- [ADR-003: Uebungsaufgaben SQLite CRUD](ADR-003-Uebungsaufgaben-SQLite-CRUD.md)

---

## Entscheidungen

### Plattform / Framework

| Frage | Entscheidung | Begründung |
|---|---|---|
| Auf welcher Plattform läuft CampusFlow? | Android, iOS, Desktop (Windows/macOS) | Scope fordert Desktop und Mobile |
| Welches Framework wird verwendet? | Flutter (Dart) | Eine Codebasis für alle Plattformen; gute Dokumentation; kein Backend nötig; für datenzentrierte Anzeigeoberflächen gut geeignet |
| Desktop und Mobile aus einer Codebasis oder getrennt? | Eine Codebasis (Flutter) | Reduziert Aufwand im Semester erheblich |

---

### Mensadaten

| Frage | Entscheidung | Begründung |
|---|---|---|
| Woher kommen die Speiseplandaten? | OpenMensa-API (öffentlich, kostenlos) | Kein Kontakt zur Mensa nötig; Daten sind maschinenlesbar verfügbar |
| Wird gecacht oder live abgerufen? | *(offen)* | |

---

### Übungsaufgaben

| Frage | Entscheidung | Begründung |
|---|---|---|
| Wo liegen die Aufgaben? | Lokal in der App in einem persistenten Nutzerspeicher (SQLite) | Nutzer können Aufgaben selbst anlegen und behalten ihre Daten geräteweit |
| Werden Aufgaben dynamisch geladen oder sind sie fest einkodiert? | Nutzerverwaltet (CRUD): Aufgaben werden in der App erstellt, geändert und gelöscht | Entspricht dem Kernnutzen der Aufgabenverwaltung und benötigt keine statische Seed-Datei |

---

### Stundenplan / Kursliste

| Frage | Entscheidung | Begründung |
|---|---|---|
| Woher kommen die Stundenplandaten? | Lokal in der App: manuelle Liste im Quellcode oder JSON-Datei im App-Bundle | Keine externe Abhängigkeit; kontrolliertes Datenformat |

---

### Dozentenliste

| Frage | Entscheidung | Begründung |
|---|---|---|
| Woher kommen die Dozierendendaten? | Lokal in der App: manuelle Liste im Quellcode oder JSON-Datei im App-Bundle | Schnell umsetzbar ohne LDAP/API-Integration |

---

## Verbindliche Architekturleitplanken (ab sofort)

Diese Leitplanken sichern Testbarkeit, Austauschbarkeit externer Abhaengigkeiten, lose UI-Kopplung und spaetere Abtrennung der Domaenenlogik.

1. **Ports und Adapter fuer Datenzugriff**

- Die Application-Schicht arbeitet nur gegen Repository-Interfaces (Ports), nie gegen konkrete HTTP/SQLite/JSON-Klassen.
- Konkrete Implementierungen (Adapter) liegen in der Data-Schicht und werden per Dependency Injection gebunden.

2. **Provider binden nur Abstraktionen**

- Riverpod-Provider/StateNotifier duerfen nur Use-Case-Services und Repository-Interfaces kennen.
- Direkte Aufrufe von HTTP-Clients, SQLite-APIs oder Dateizugriff in der UI- und Provider-Schicht sind nicht erlaubt.

3. **Domaenenlogik bleibt Flutter-unabhaengig**

- Business-Regeln (z. B. Validierung, Sortierung, Filterung, Statuslogik) werden in Use-Case-Klassen gekapselt.
- Use-Case- und Domain-Klassen duerfen keine Flutter-Typen importieren.

4. **Architekturtests als Pflicht**

- Pro Feature sind mindestens erforderlich:
	- Unit-Tests fuer Use Cases (ohne echte externe Systeme)
	- Provider-Tests mit Mock/Fake-Repositories
	- Widget-Tests ohne echte HTTP/SQLite-Zugriffe

**Review-Gates:**

- PR/Push wird abgelehnt, wenn ein Layer gegen die obigen Abhaengigkeitsregeln verstoesst.
- Neue externe Datenquelle (z. B. LDAP/LMS-API) ist nur zulaessig, wenn zuerst Port + Adapter + Tests definiert sind.

---

## Offene Punkte

- Mensadaten: Caching-Strategie (live oder gecacht?)
