# Way of Working

> **Teaminternes Dokument** – Inhalt ist für das Entwicklungsteam bestimmt und wird nicht aktiv mit Kunden besprochen.

## Ziel dieses Dokuments

Das Team hält hier fest, wie es zusammenarbeitet. Kein Prozesshandbuch – nur die Punkte, die das Team explizit vereinbart hat.

---

## Versionskontrolle

| Punkt | Vereinbarung | Begründung |
|---|---|---|
| Repository | GitHub | Weit verbreitet, gute Flutter-Integration, kostenlos für Teams |
| Branching | Direkt auf main | Kleines Team, kein paralleler Feature-Entwicklungsaufwand |
| Merge / Review | Leichter Pflicht-Check vor Push | Direktes Pushen auf main bleibt erlaubt; vor jedem Push gilt eine verbindliche Qualitäts-Checkliste |

---

## Aufgabenverteilung

| Punkt | Vereinbarung | Begründung |
|---|---|---|
| Wo werden Aufgaben verwaltet? | GitHub Issues | Direkt am Repository, kein zusätzliches Tool nötig |
| Wie werden Aufgaben zugeteilt? | Pull-Prinzip – freiwillig | Teammitglieder ziehen sich selbst Issues; keine feste Zuteilung |

---

## Kommunikation

| Punkt | Vereinbarung | Begründung |
|---|---|---|
| Hauptkanal | Microsoft Teams (Teamraum "CampusFlow") | Bereits vorhanden, niedrigschwellige Abstimmung im Semesteralltag |
| Regelmäßige Treffen | Woechentlicher Fixtermin (30 Min) + Ad-hoc bei Bedarf | Verbindlicher Takt fuer schnelle Entscheidungen ohne Overhead |

---

## CI

| Punkt | Vereinbarung | Begründung |
|---|---|---|
| CI-Plattform | GitHub Actions | Native Integration in Repository und Pull/Push-Workflows |
| Mindest-Pipeline | Format, Lint, Tests bei Push auf main | Fehler frueh erkennen und main stabil halten |

---

## Definition of Ready

Ein Issue darf erst entwickelt werden, wenn:

- Ein Akzeptanzkriterium vorhanden ist
- Scope und Verhalten der Funktion im Team geklärt sind

## Definition of Done

Eine Funktion gilt als fertig, wenn:

- Sie auf Desktop und Mobilgerät läuft
- Keine bekannten Fehler vorhanden sind
- Unit Tests für die wesentliche Logik vorhanden und grün sind
- UI/Provider keine direkten Infrastrukturzugriffe enthalten (kein direkter HTTP/SQLite/Dateizugriff)
- Datenzugriff über Repository-Interfaces und Adapter erfolgt
- Business-Regeln in Use-Case-/Domain-Klassen liegen und nicht in Widgets

## Pflicht-Check vor Push auf main

Vor jedem Push auf `main` bestätigt die bearbeitende Person kurz:

- Akzeptanzkriterium des Issues ist erfüllt
- Relevante Tests laufen lokal grün
- Kein offener kritischer Fehler im geänderten Umfang
- Betroffene Wiki-Seite ist aktualisiert (Anforderung/Abnahme/Status)
- Architekturregeln eingehalten: nur `UI -> Application -> Data`, keine Layer-Verletzung
- Neue externe Abhängigkeiten wurden als Port + Adapter + Tests integriert

---

## Abnahmeprozess

Jedes Feature durchläuft eine formale Abnahme durch den Kunden / die Dozierenden:

1. **Anforderung im Wiki** – Jedes Feature hat eine Wiki-Seite im Wiki-Hauptverzeichnis mit User Story, Anforderungen und Abnahmetabelle
2. **Umsetzung** – Das GitHub Issue enthält nur den Wiki-Link und die technische Akzeptanzkriterien-Checkliste für den Agenten / das Entwicklungsteam; kein inhaltlicher Doppeleintrag
3. **Abnahme** – Nach Fertigstellung füllt der Kunde / die Dozierenden die Abnahmetabelle in der Wiki-Seite aus und bestätigt mit Name und Datum
4. **Abgeschlossen** – Das GitHub Issue wird geschlossen; der Backlog-Status wird auf ✅ gesetzt

---

## Offene Punkte

- Aktuell keine offenen Prozesspunkte.
