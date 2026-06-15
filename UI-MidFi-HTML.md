# UI-Mid-Fi-Prototyp mit HTML

## Ziel

Dieser Prototyp ist die nächste Stufe nach dem Text-Review. Er dient dazu, Navigation, Layout-Hierarchie und Interaktionen in einem echten Browser zu prüfen, ohne schon ein finales visuelles Design festzulegen.

## Warum HTML statt Figma

- HTML zeigt Verhalten realistischer als ein statisches Design-Tool.
- Mobile-Scrollen, Zustände, Dialoge und Navigation lassen sich direkt testen.
- Stakeholder sehen eine greifbare Browser-Ansicht, ohne dass schon ein Hi-Fi-Look suggeriert wird.
- Änderungen können später fast direkt in die App überführt werden.

## Design-Grundlage

- Mobile-first, mit einem festen Smartphone-Viewport als Hauptannahme.
- Material Design 3 als Komponenten-Vokabular, nicht als fertiges Branding.
- Neutrale Farben und einfache Typografie, damit der Prototyp bewusst Mid-Fi bleibt.
- Keine Marketing-Optik, keine finalen Markenfarben, keine fein ausgearbeitete Illustration.

## Empfohlene Dateistruktur

```text
ui-midfi/
├── index.html
├── stundenplan.html
├── mensaplan.html
├── uebungsaufgaben.html
├── dozentenliste.html
├── styles.css
├── app.js
└── assets/
    ├── icons/
    └── placeholders/
```

## Seitenaufteilung

### 1. `index.html`

- Startet direkt mit dem **Stundenplan** als Standardansicht.
- Enthält eine kurze Erklärung, dass es sich um einen Review-Prototyp handelt.
- Bietet Links zu den vier Kernbereichen.

### 2. `stundenplan.html`

- Wochenansicht als Standard.
- Umschalter zwischen Woche und Tag.
- Kurskarte mit Name, Zeit, Raum, Dozent.
- Detail-Overlay oder Detailbereich für einen Kurs.
- Leerzustand für „keine Kurse“.

### 3. `mensaplan.html`

- Tagesliste der Gerichte.
- Filter-Chips für Allergene und Kategorien.
- Kartendarstellung pro Gericht.
- Fehlerzustand mit Neu-laden-Aktion.

### 4. `uebungsaufgaben.html`

- Aufgabenliste mit Deadline-Sortierung.
- Einfache Statusanzeige für offen / erledigt.
- Formular- oder Dialogbereich für Anlegen und Bearbeiten.
- Filter für Kurs und Priorität.

### 5. `dozentenliste.html`

- Suchfeld und Kursfilter oben.
- Personenliste mit Kurzinfos.
- Detailbereich mit E-Mail, Sprechstunden und Büroinfos.
- Teilzustand für unvollständige Daten.

## Gemeinsame UI-Bausteine

- Top-App-Bar mit Seitentitel
- Bottom-Navigation für die vier Bereiche
- Listenkarten für Inhalte
- Filter-Chips oder Filter-Drawer
- Detail-Panel / Bottom-Sheet / Dialog
- Fehlerbanner
- Leerzustand
- Aktionsbuttons für Neu laden, Filtern, Speichern, Bearbeiten

## Material-Design-Einsatz

Material Design wird hier nur so weit verwendet, wie es Orientierung und Zustandslogik verbessert:

- App Bar
- Bottom Navigation
- Cards
- List Items
- Chips
- Dialogs / Bottom Sheets
- Buttons
- Snackbar oder Banner für Fehler

Nicht verwendet werden soll ein kompletter „finaler“ Material-Look. Der Prototyp soll bewusst sachlich bleiben.

## Review-Fragen für Stakeholder

1. Ist die Reihenfolge der Inhalte pro Screen verständlich?
2. Sind die wichtigsten Interaktionen an der richtigen Stelle?
3. Sind Filter, Detailansichten und Leerzustände ausreichend auffindbar?
4. Ist der mobile Einstieg logisch genug?
5. Gibt es Layout-Fragen, bevor wir in Hi-Fi gehen?

## Nächster Schritt

Wenn dieses Layout passt, kann daraus ein erster HTML-Prototyp gebaut werden. Danach lassen sich gezielt einzelne Screens in Mid-Fi verfeinern, ohne schon auf Hi-Fi zu wechseln.