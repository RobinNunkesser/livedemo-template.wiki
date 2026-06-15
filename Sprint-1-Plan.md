# Sprint 1 Plan (nach Mid-Fi-Abnahme)

## Ausgangslage

Der Mid-Fi-Prototyp ist abgenommen. Sprint 1 setzt den ersten produktionsnahen MVP-Inkrement in Flutter um.

## Sprintziel

Ein lauffaehiger vertikaler Slice ist umgesetzt: Stundenplan ist inklusive Kerninteraktionen nutzbar (Liste, Umschalter, Filter, Details, Leer-/Fehlerzustand). Technisches Fundament fuer die weiteren drei Bereiche steht.

## Rahmen

- Dauer: 2 Wochen
- Fokus: Stabiler MVP-Start statt Feature-Breite
- Priorisierungslogik: P1 = Sprint Commit, P2 = nur bei freier Kapazitaet

## Sprint Backlog (priorisiert)

| ID | Prioritaet | Bereich | User Story | Trace zu Anforderungen | Akzeptanzkriterien |
|---|---|---|---|---|---|
| SP1-01 | P1 | Foundation | Als Team moechten wir ein Flutter-Projekt mit klarer Struktur (Features, Shared UI, Data, Domain), damit alle Stories konsistent umgesetzt werden. | S1-S7, A1-A15, U1-U11, D1-D10 | Projektstruktur dokumentiert; Build laeuft lokal; Basisnavigation mit 4 Tabs ist vorhanden. |
| SP1-02 | P1 | Foundation | Als Team moechten wir State Management verbindlich mit Riverpod nutzen, damit Zustandslogik testbar und einheitlich ist. | ADR-004 | Riverpod in App integriert; Beispiel-Provider pro Bereich angelegt; keine konkurrierende State-Loesung im Code. |
| SP1-03 | P1 | Foundation | Als Team moechten wir eine saubere Fehler-/Leerzustandskomponente haben, damit alle Screens konsistent reagieren. | S7, A8, U9, D10 | Wiederverwendbare Komponenten fuer Loading/Empty/Error vorhanden; in Stundenplan-Screen verwendet. |
| SP1-04 | P1 | Stundenplan | Als Nutzer moechte ich meine Kurse in der Wochenansicht sehen, damit ich meine Woche planen kann. | S1, S5 | Kurse werden nach Tag/Uhrzeit angezeigt; 14-taegige Kennzeichnung (gKW/uKW) sichtbar. |
| SP1-05 | P1 | Stundenplan | Als Nutzer moechte ich zwischen Wochen- und Tagesansicht umschalten, damit ich schnell zwischen Detail und Uebersicht wechseln kann. | S2 | Umschalter funktioniert ohne App-Neustart; gewaehlt Zustand ist visuell klar. |
| SP1-06 | P1 | Stundenplan | Als Nutzer moechte ich nach Dozent und Raum filtern, damit ich relevante Termine schneller finde. | S4 | Filterdialog oeffnet/schliesst; Anwenden und Zuruecksetzen funktionieren; Liste aktualisiert sich korrekt. |
| SP1-07 | P1 | Stundenplan | Als Nutzer moechte ich Kursdetails sehen, damit ich Zeit, Raum und Dozent auf einen Blick habe. | S3 | Detailansicht zeigt mindestens Name, Zeit, Raum, Dozent; aus Liste direkt erreichbar; schliessbar ohne Kontextverlust. |
| SP1-08 | P1 | Stundenplan | Als Nutzer moechte ich bei fehlenden Daten klare Hinweise sehen, damit ich den Zustand verstehe. | S7 | Leerzustandstext vorhanden; Fehlerzustand mit Retry-Aktion vorhanden; beide Zustaende testbar. |
| SP1-09 | P1 | Quality | Als Team moechten wir automatische Checks in CI, damit Build-Fehler frueh auffallen. | Qualitaetsziel MVP | CI laeuft bei Push; mindestens Format/Lint und Tests werden ausgefuehrt; Pipeline ist gruen. |
| SP1-10 | P1 | Accessibility | Als Nutzerin mit Assistenztechnologie moechte ich den Stundenplan barrierefrei bedienen, damit ich alle Kernfunktionen nutzen kann. | S6 | Grundlegende Keyboard-Navigation vorhanden; Semantik/Labels gesetzt; Kontrastpruefung fuer Kerntexte ok. |
| SP1-11 | P2 | Mensaplan Vorbereitung | Als Team moechten wir den Datenvertrag fuer Mensaplan und Mock-Daten definieren, damit Sprint 2 ohne Blocker starten kann. | A1-A15 | Datenmodell dokumentiert; Mock-Datenquelle integriert; mindestens ein Mapping-Test vorhanden. |
| SP1-12 | P2 | Dozenten/Aufgaben Vorbereitung | Als Team moechten wir Datenmodelle fuer Aufgaben und Dozenten vorbereiten, damit Folge-Sprints schneller liefern. | U1-U11, D1-D10 | Modelle und Repositories als Stubs angelegt; offene Punkte als TODOs dokumentiert. |

## Sprint Commit

Die Stories SP1-01 bis SP1-10 sind der verbindliche Sprint-Commit.

## Reihenfolge fuer Umsetzung

1. SP1-01 bis SP1-03 (Tag 1-3)
2. SP1-04 bis SP1-08 (Tag 4-8)
3. SP1-09 und SP1-10 (Tag 9-10)
4. SP1-11 und SP1-12 nur bei Restkapazitaet

## Definition of Done (Sprint 1)

- Alle P1-Stories sind fachlich durch Product Owner abgenommen.
- Build und Tests sind in CI gruen.
- Keine offenen Blocker mit Prioritaet "kritisch".
- Dokumentation ist in Backlog und Tech-Design aktualisiert.

## Uebergabe an Sprint 2

Wenn Sprint 1 abgeschlossen ist, startet Sprint 2 mit Mensaplan als naechstem vertikalen Slice auf dem vorhandenen Fundament.
