# Sprint 1 Plan (nach Mid-Fi-Abnahme)

## Ausgangslage

Der Mid-Fi-Prototyp ist abgenommen. Sprint 1 setzt den ersten produktionsnahen MVP-Inkrement in Flutter um.

## Sprintziel

Ein lauffaehiger vertikaler Slice ist umgesetzt: Der Mensaplan ist inklusive Live-API-Anbindung, Allergen-Filter und Fehler-/Leerzustaenden vollstaendig nutzbar. Die drei weiteren Bereiche (Stundenplan, Dozentenliste, Uebungsaufgaben) sind als navigierbare Platzhalter-Screens vorhanden. Technisches Fundament fuer alle weiteren Sprints steht.

## Begruendung der Priorisierung

Der Mensaplan wurde als komplexeste Funktionalitaet eingestuft: Er erfordert eine externe API-Anbindung (OpenMensa), eine Filterstrategie mit persistierten Nutzereinstellungen sowie umfangreiche Fehler-/Offline-Behandlung. Die fruehe Umsetzung reduziert das technische Risiko fuer das Gesamtprojekt maximal.

## Rahmen

- Dauer: 2 Wochen
- Fokus: Risikoabbau durch schwierigste Funktionalitaet zuerst; Navigation komplett sichtbar
- Priorisierungslogik: P1 = Sprint Commit, P2 = nur bei freier Kapazitaet

## Sprint Backlog (priorisiert)

| ID | Prioritaet | Bereich | User Story | Trace zu Anforderungen | Akzeptanzkriterien |
|---|---|---|---|---|---|
| SP1-01 | P1 | Foundation | Als Team moechten wir ein Flutter-Projekt mit klarer Struktur (Features, Shared UI, Data, Domain), damit alle Stories konsistent umgesetzt werden. | S1-S7, A1-A15, U1-U11, D1-D10 | Projektstruktur dokumentiert; Build laeuft lokal; Basisnavigation mit 4 Tabs ist vorhanden. |
| SP1-02 | P1 | Foundation | Als Team moechten wir State Management verbindlich mit Riverpod nutzen, damit Zustandslogik testbar und einheitlich ist. | ADR-004 | Riverpod in App integriert; Beispiel-Provider pro Bereich angelegt; keine konkurrierende State-Loesung im Code. |
| SP1-03 | P1 | Foundation | Als Team moechten wir eine saubere Fehler-/Leerzustandskomponente haben, damit alle Screens konsistent reagieren. | A8, S7, U9, D10 | Wiederverwendbare Komponenten fuer Loading/Empty/Error vorhanden; im Mensaplan-Screen verwendet. |
| SP1-04 | P1 | Navigation Stubs | Als Nutzer moechte ich alle vier Bereiche per Tab-Navigation erreichen, damit ich die App vollstaendig navigieren kann, auch wenn noch nicht alle Bereiche implementiert sind. | S1-S7, U1-U11, D1-D10 | Stundenplan-, Dozentenlisten- und Uebungsaufgaben-Screen sind als Platzhalter vorhanden (Titel + "Kommt in Sprint X"-Hinweis); Tab-Navigation zwischen allen vier Bereichen funktioniert. |
| SP1-05 | P1 | Mensaplan | Als Nutzer moechte ich die Speisen des heutigen Tages sehen, damit ich mein Mittagessen planen kann. | A1, A2, A3 | Gerichtname, Kategorie-Badge und Preis werden angezeigt; Bild wird dargestellt falls vorhanden, sonst Platzhalter; Daten kommen live von `https://api.studentenwerk-dresden.de/openmensa/v2` (Canteen ID 6). |
| SP1-06 | P1 | Mensaplan | Als Nutzer moechte ich nach Kategorie filtern (Fleisch, Vegetarisch, Vegan), damit ich schnell relevante Gerichte finde. | A16 | Kategorie-Filter ist in UI vorhanden; Anwenden und Zuruecksetzen funktionieren; Gerichteliste aktualisiert sich direkt; Filterauswahl wird lokal gespeichert. |
| SP1-07 | P1 | Mensaplan | Als Nutzerin mit Allergie moechte ich nach Allergenen filtern, damit ich nur sichere Gerichte sehe. | A6, A7 | Allergen-Auswahl ist in UI vorhanden; gefilterte Gerichte sind klar als "sicher" oder "enthaelt Allergen" gekennzeichnet; Einstellung bleibt nach App-Neustart erhalten. |
| SP1-08 | P1 | Mensaplan | Als Nutzer moechte ich bei fehlendem oder fehlerhaftem Angebot klare Hinweise sehen, damit ich den Zustand der App verstehe. | A8 | Leerzustand (kein Angebot heute) zeigt sinnvollen Text; Fehlerzustand (API nicht erreichbar) zeigt nutzerfreundliche Meldung plus Neu-Laden-Schaltflaeche; Retry laesst die Anfrage erneut ausloesen. |
| SP1-09 | P1 | Quality | Als Team moechten wir automatische Checks in CI, damit Build-Fehler frueh auffallen. | Qualitaetsziel MVP | CI laeuft bei Push; mindestens Format/Lint und Tests werden ausgefuehrt; Pipeline ist gruen. |
| SP1-10 | P1 | Accessibility | Als Nutzerin mit Assistenztechnologie moechte ich den Mensaplan barrierefrei bedienen, damit ich alle Kernfunktionen nutzen kann. | A9 | Grundlegende Keyboard-Navigation vorhanden; Semantik/Labels gesetzt; Kontrastpruefung fuer Kerntexte nach WCAG 2.1 AA bestanden. |
| SP1-11 | P2 | Stundenplan Vorbereitung | Als Team moechten wir Datenmodell und Repository-Stub fuer den Stundenplan anlegen, damit Sprint 2 ohne Blocker starten kann. | S1-S7 | Datenmodell dokumentiert; Repository als Stub vorhanden; offene Punkte als TODOs markiert. |
| SP1-12 | P2 | Dozenten/Aufgaben Vorbereitung | Als Team moechten wir Datenmodelle fuer Aufgaben und Dozenten vorbereiten, damit Folge-Sprints schneller liefern. | U1-U11, D1-D10 | Modelle und Repositories als Stubs angelegt; offene Punkte als TODOs dokumentiert. |

## Sprint Commit

Die Stories SP1-01 bis SP1-10 sind der verbindliche Sprint-Commit.

## Reihenfolge fuer Umsetzung

1. SP1-01 bis SP1-03 (Tag 1-3): Fundament, Projektstruktur, Riverpod, Shared Components
2. SP1-04 (Tag 3): Navigation mit allen vier Tabs + Platzhalter-Screens
3. SP1-05 bis SP1-08 (Tag 4-8): Mensaplan vollstaendig (API, Filter, Allergen, Fehlerzustaende)
4. SP1-09 und SP1-10 (Tag 9-10): CI/Quality und Accessibility
5. SP1-11 und SP1-12 nur bei Restkapazitaet

## Definition of Done (Sprint 1)

- Alle P1-Stories sind fachlich durch Product Owner abgenommen.
- Build und Tests sind in CI gruen.
- Keine offenen Blocker mit Prioritaet "kritisch".
- Dokumentation ist in Backlog und Tech-Design aktualisiert.

## Uebergabe an Sprint 2

Wenn Sprint 1 abgeschlossen ist, startet Sprint 2 mit dem Stundenplan als naechstem vertikalen Slice auf dem vorhandenen Fundament. Navigation, Shared Components und API-Integrationsmuster sind bereits etabliert.
