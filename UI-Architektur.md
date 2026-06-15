# UI-Architektur

## Ziel

Diese Seite beschreibt die UI-Struktur von CampusFlow so, dass Stakeholder früh über Navigation, Screen-Abfolgen und gemeinsame Komponenten sprechen können. Sie ist bewusst leichtgewichtig und dient als Brücke zwischen fachlichen Feature-Seiten und einer späteren visuellen Ausarbeitung.

## Leitlinien

- Die App folgt einer klaren, tab-basierten Navigation mit vier Kernbereichen: Mensaplan, Stundenplan, Übungsaufgaben und Dozentenliste.
- Die UI-Planung orientiert sich zuerst an einem **Mobile-first**-Layout mit einer Bottom-Navigation und einzelnen Screen-Ansichten.
- Jede Feature-Seite beschreibt zusätzlich einen kurzen UI-Flow mit den wichtigsten Screens und Interaktionen.
- Gemeinsame UI-Elemente werden über alle Features hinweg konsistent verwendet, damit Stakeholder dieselben Muster wiedererkennen.
- Für die MVP-Abstimmung reichen textuelle Flows und einfache Skizzen; hochaufgelöste Mockups sind dafür nicht erforderlich.

## Einstieg

- Die App kann direkt im Bereich **Stundenplan** starten.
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

## Wireframe-Skizzen (Mobile-first)

### Mensaplan

```text
+----------------------+
| Mensaplan            |
| Heute                |
| [Filter] [Allergene] |
| [Kategorien]         |
+----------------------+
| Hähnchen-Curry       |
| Fleisch  | 3,50      |
| [Bild]               |
+----------------------+
| Vegetarische Bowl    |
| Vegan    | 3,20      |
| [Bild]               |
+----------------------+
| Gemüsesuppe          |
| Vegan    | 2,90      |
| [Bild]               |
+----------------------+
| [Neu laden]          |
+----------------------+
```

### Stundenplan

```text
+----------------------+
| Stundenplan          |
| Woche | Tag | Filter |
+----------------------+
| Mo 08:00             |
| Mathe 1              |
| Raum 101             |
| Dr. M.               |
+----------------------+
| Mo 10:00             |
| Programmieren        |
| Raum 202             |
| Prof. S.             |
+----------------------+
| Di 14:00             |
| Englisch             |
| Raum 303             |
| Prof. J.             |
+----------------------+
| Kursdetails          |
| Rhythmus: 14-tägig   |
+----------------------+
```

### Übungsaufgaben

```text
+----------------------+
| Übungsaufgaben       |
| [Neue Aufgabe]       |
| [Filter]             |
+----------------------+
| [ ] Mathe Kap. 3     |
| Kurs A               |
| 24.05. | hoch        |
+----------------------+
| [x] Programmierung   |
| Kurs B               |
| 22.05. | normal      |
+----------------------+
| [ ] Thesis Exposé    |
| Kurs C               |
| 01.06. | hoch        |
+----------------------+
| Details / Bearbeiten |
+----------------------+
```

### Dozentenliste

```text
+----------------------+
| Dozentenliste        |
| [Suche...........]   |
| [Filter]             |
+----------------------+
| Prof. Dr. Schmidt    |
| Informatik           |
| [E-Mail]             |
+----------------------+
| Dr. Müller           |
| Mathematik           |
| [E-Mail]             |
+----------------------+
| Prof. Jones          |
| Sprachen             |
| [E-Mail]             |
+----------------------+
| Details              |
+----------------------+
```

## Stakeholder-Review-Format

Für die Abstimmung mit Stakeholdern empfehlen wir pro Feature immer dieselbe Reihenfolge:

1. Ziel des Screens
2. Einstieg in den Flow
3. Liste der sichtbaren Screens
4. Wichtige Interaktionen
5. Fehler- und Leerzustände
6. Offene Fragen

## Nächster Schritt

Die konkreten UI-Flows und Wireframe-Skizzen stehen in den Feature-Seiten und in dieser Übersicht. Dort kann später pro Feature ein visuelles Mockup oder ein Link zu einem externen Prototyp ergänzt werden.