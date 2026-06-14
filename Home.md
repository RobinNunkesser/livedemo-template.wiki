# Projekt-Wiki

## Navigation

Die Navigation ist jetzt zentral organisiert:

- Sidebar: siehe [_Sidebar](_Sidebar.md)
- Footer: siehe [_Footer](_Footer.md)

Für eine schnelle Orientierung startet ihr am besten mit:

1. [Projektvision](Projektvision.md)
2. [Scope](Scope.md)
3. [Backlog](Backlog.md)
4. [Feature: Mensaplan](Feature-Mensaplan.md)

## Ziel

CampusFlow bündelt wichtige Campus-Informationen in einer Anwendung und erleichtert damit den Studienalltag auf Desktop und Mobilgeräten.

## Team

- Semesterprojekt-Team CampusFlow

## Aktueller Stand

- ✅ Scope und Projektvision sind festgelegt
- ✅ **Personas definiert** → [Personas](Personas.md) (Marco, Anja, Tim, Sarah)
- 🔄 **Anforderungsmodellierung**: Wechsel zu Use Cases 3.0 + Personas (Enterprise Best Practice)
- 🔄 Feature "Mensaplan" als Use Case 3.0 dokumentiert (Beispiel)
- 🔲 Nächster Schritt: Verbleibende Features (Stundenplan, Übungsaufgaben, Dozentenliste) als Use Cases 3.0 ausarbeiten, dann Iterationsplanung
- ℹ️ Zielgruppenfokus im MVP: Primär Studierende; sekundär Beschäftigte nur für das Feature Mensaplan

## Meilensteine

| Meilenstein | Abgeschlossen, wenn ... | Status | Kundenabnahme |
|---|---|---|---|
| M1 – Orientierung | Projektvision, Zielgruppe und grobe Ausrichtung sind gemeinsam verstanden und bestätigt. | ✅ Abgeschlossen | ✅ |
| M2 – Klarheit | Scope ist festgelegt; Mensaplan ist vollständig beschrieben; verbleibende Feature-Anforderungen werden aktuell ausgearbeitet und anschließend vom Kunden freigegeben. | 🔄 In Arbeit | ☐ |
| M3 – Lauffähiges Ergebnis | Alle Funktionen laufen stabil auf Desktop und Mobilgerät; Abnahme je Feature erfolgt durch den Kunden. | 🔲 Offen | ☐ |
| M4 – Abgabe | Ergebnis ist dokumentiert, abgabefertig und vom Kunden abgenommen. | 🔲 Offen | ☐ |

---

## Kundengerichtete Dokumente

Diese Seiten sind für Kunden und externe Beteiligte bestimmt:

- [Projektvision](Projektvision.md)
- [Stakeholderanalyse](Stakeholderanalyse.md)
- [Personas](Personas.md) — Nutzertypen und deren Bedarf
- [Scope](Scope.md)
- [Backlog](Backlog.md) — Features mit Use Cases 3.0
- [Feature: Mensaplan](Feature-Mensaplan.md) — Use Case 3.0 Beispiel
- [Glossar](Glossar.md)

---

## Anforderungsmodellierung (Enterprise-Ansatz)

**Neues Vorgehen: Personas + Use Cases 3.0**

Statt nur User Stories modellieren wir nun mit **Personas** und **Use Cases 3.0**. Das ist Standard in großen Organisationen und gibt euch realistisches Learning aus echten Enterprise-Projekten:

### 1. **Personas** (wer nutzt das System?)
Siehe [Personas](Personas.md): Marco (Studienplaner), Anja (Allergikerin, ⭐), Tim (Austauschstudent), Sarah (Barrierefreiheit)

### 2. **Use Cases 3.0** (was kann der Nutzer tun?)
Siehe [Feature: Mensaplan](Feature-Mensaplan.md) als Beispiel:
- **Hauptfluss**: Speisen anzeigen
- **Alternate Flows**: Allergie-Filter, Kategorie-Filter, Kombinationen
- **Exceptions**: Mensa zu, API down, Datenvalidierung
- **Postconditions**: Was ist erfolgreich / was ist Fehler?

### 3. **Story Maps** (optional, für Sprint-Planung)
Wenn ein Use Case zu groß für einen Sprint ist → in kleinere User Stories aufbrechen (siehe Mensaplan: US 1.1–1.6)

### Vorteile für euer Projekt:
- ✅ Realistisches Vorgehen für große Organisationen
- ✅ Explizite Fehlerbehandlung (Exceptions)
- ✅ Persona-Mapping hilft: "Wer braucht diese Anforderung wirklich?"
- ✅ Leicht skalierbar: mehr Use Cases, mehr Personas
- ✅ Struktur ist audit-freundlich: klar dokumentiert, nachverfolgbar

### Hinweis:
Wir verzichten bewusst auf **Traceability Matrix** (A1 → UC1.0 → Code) — das wäre Extra-Overhead. Aber die Anforderungs-Struktur selbst ist Enterprise-ready.

---

Diese Seiten sind für das Entwicklungsteam bestimmt und werden nicht aktiv mit Kunden besprochen:

- [Architekturentscheidungen](Architekturentscheidungen.md)
- [Architektur-C4-Sichten](Architektur-C4-Sichten.md)
- [ADR-001: Plattform Flutter](ADR-001-Plattform-Flutter.md)
- [ADR-002: Datenquellenstrategie MVP](ADR-002-Datenquellenstrategie-MVP.md)
- [ADR-003: Uebungsaufgaben SQLite CRUD](ADR-003-Uebungsaufgaben-SQLite-CRUD.md)
- [Way of Working](WayOfWorking.md)

---

## Weitere sinnvolle Verbesserungen

- Einheitliche Seitentemplates für Feature- und Tech-Design-Seiten (gleiche Kapitelreihenfolge)
- "Zuletzt aktualisiert"-Zeile auf zentralen Seiten (z. B. Home, Backlog, Features)
- Entscheidungstabelle auf Architekturseiten: Entscheidung, Grund, Auswirkung
- Kurzer "Neu hier?"-Abschnitt mit 3 Schritten für neue Teammitglieder