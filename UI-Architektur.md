# UI-Architektur

## Ziel

Diese Seite beschreibt die UI-Struktur von CampusFlow so, dass Stakeholder früh über Navigation, Screen-Abfolgen und gemeinsame Komponenten sprechen können. Sie ist bewusst leichtgewichtig und dient als Brücke zwischen fachlichen Feature-Seiten und einer späteren visuellen Ausarbeitung.

## Leitlinien

- Die App folgt einer klaren, tab-basierten Navigation mit vier Kernbereichen: Mensaplan, Stundenplan, Übungsaufgaben und Dozentenliste.
- Die UI-Planung orientiert sich zuerst an einem **Mobile-first**-Layout mit einer Bottom-Navigation und einzelnen Screen-Ansichten.
- Jede Feature-Seite beschreibt zusätzlich einen kurzen UI-Flow mit den wichtigsten Screens und Interaktionen.
- Gemeinsame UI-Elemente werden über alle Features hinweg konsistent verwendet, damit Stakeholder dieselben Muster wiedererkennen.
- Für die erste MVP-Abstimmung reichen textuelle Flows; visuelle Prototypen folgen erst nach fachlicher Einigung.

## Einstieg

- Die App kann direkt im Bereich **Stundenplan** starten.
- In Sprint 1 ist der Stundenplan-Startscreen zunaechst ein Mock-/Platzhalter-Screen; der erste vollstaendige vertikale Slice liegt im Mensaplan.
- Eine separate Startseite ist für die MVP-Planung nicht erforderlich.
- Bereich **Weitere Infos / Team intern** ist kein Nutzer-Screen, sondern nur für interne Wiki-Inhalte relevant.

## Seiten-Hierarchie

```mermaid
flowchart TD
    SP[Stundenplan] --> MP[Mensaplan]
    SP --> UA[Übungsaufgaben]
    SP --> DL[Dozentenliste]
    MP --> MPD[Detail / Filter]
    SP --> SPD[Detail / Filter]
    UA --> UAD[Detail / Bearbeiten]
    DL --> DLD[Detail / Kontakt]
```

## Gemeinsame Navigation

- **Einstieg:** Der Stundenplan ist der erste sichtbare Bereich und dient als Startpunkt.
- **Kernnavigation:** Die vier Feature-Bereiche sind gleichrangig und jederzeit erreichbar.
- **Mobile Navigation:** Auf dem Smartphone erfolgt die Navigation über eine Bottom-Bar mit klaren Icons und Labels.
- **Zurück-Verhalten:** Detailseiten kehren mit einem klaren Zurück-Pfad zur jeweiligen Liste zurück.
- **Filterzustand:** Aktivierte Filter bleiben innerhalb eines Feature-Bereichs nachvollziehbar sichtbar.

## Gemeinsame Komponenten

- Listenansicht für Einträge mit Titel, Kurzinfos und Statushinweisen
- Detailansicht für vertiefte Informationen
- Filterleiste oder Filter-Panel für Auswahl und Eingrenzung
- Leerzustand für „keine Daten vorhanden“
- Fehlerzustand mit klarer Meldung und Wiederholungsmöglichkeit
- Barrierefreie Bedienelemente mit sichtbarem Fokus und Screenreader-Text

## Prototypenstufen

- **Stufe 1: Text-Review** - Navigation, Screen-Reihenfolge, Inhalte, Interaktionen, Leer- und Fehlerzustände.
- **Stufe 2: Mid-Fi-Prototyp** - Erst nach fachlicher Einigung, um Layout und Interaktionsreihenfolge zu testen.
- **Stufe 3: Hi-Fi-Prototyp** - Nur wenn visuelle Entscheidungen wie Typografie, Farben und Komponentenstil abgestimmt werden sollen.

## Stakeholder-Review-Format

Für die Abstimmung mit Stakeholdern empfehlen wir pro Feature immer dieselbe Reihenfolge:

1. Ziel des Screens
2. Einstieg in den Flow
3. Liste der sichtbaren Screens
4. Wichtige Interaktionen
5. Fehler- und Leerzustände
6. Offene Fragen

## Nächster Schritt

Die konkreten UI-Flows stehen in den Feature-Seiten und in dieser Übersicht. Der nächste Schritt ist ein HTML-Mid-Fi-Prototyp, der in [UI-Mid-Fi mit HTML](UI-MidFi-HTML.md) konkretisiert wird.