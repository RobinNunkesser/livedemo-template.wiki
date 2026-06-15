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

- **Ziel:** Der Stundenplan ist der erste und wichtigste Review-Screen.
- **Startzustand:** Wochenansicht als Standard, direkt nach dem Öffnen sichtbar.
- **Aufbau:**
    - Top-App-Bar mit Titel und optionalem Datumsbereich
    - Umschalter zwischen Woche und Tag
    - Aktive Filter als Chips
    - Vertikale Liste von Kurskarten
    - Bottom-Bar mit den vier Hauptbereichen
- **Konkretes Strukturgerüst:**

```html
<body>
    <header class="app-bar">
        <h1>Stundenplan</h1>
        <p>KW 24 · Mo 10.06. bis So 16.06.</p>
    </header>

    <main class="screen screen--schedule">
        <section class="view-toggle" aria-label="Ansicht wechseln">
            <button class="active">Woche</button>
            <button>Tag</button>
        </section>

        <section class="filters" aria-label="Aktive Filter">
            <button class="chip">Dozent</button>
            <button class="chip">Raum</button>
        </section>

        <section class="course-list" aria-label="Kurse der Woche">
            <article class="course-card">
                <div class="course-card__header">
                    <h2>Mathe 1</h2>
                    <span>Mo 08:00–09:30</span>
                </div>
                <p>Raum 101 · Dr. M.</p>
                <span class="badge">gKW</span>
            </article>

            <article class="course-card">
                <div class="course-card__header">
                    <h2>Programmieren</h2>
                    <span>Mo 10:00–11:30</span>
                </div>
                <p>Raum 202 · Prof. S.</p>
            </article>
        </section>
    </main>

    <aside class="detail-sheet" aria-label="Kursdetails">
        <h2>Mathe 1</h2>
        <dl>
            <dt>Zeit</dt><dd>08:00–09:30</dd>
            <dt>Raum</dt><dd>101</dd>
            <dt>Dozent</dt><dd>Dr. M.</dd>
            <dt>Rhythmus</dt><dd>14-tägig, gKW</dd>
        </dl>
    </aside>

    <nav class="bottom-nav" aria-label="Hauptnavigation">
        <a class="active" href="stundenplan.html">Stundenplan</a>
        <a href="mensaplan.html">Mensaplan</a>
        <a href="uebungsaufgaben.html">Übungsaufgaben</a>
        <a href="dozentenliste.html">Dozentenliste</a>
    </nav>
</body>
```
- **Detailansicht:**
    - Öffnet als Bottom-Sheet oder als eigene Detailseite
    - Enthält Kursname, Zeit, Raum, Dozent, Rhythmus und optionale Hinweise
- **Zustände:**
    - Leerzustand für „keine Kurse“
    - Fehlerzustand bei fehlenden Daten
    - Fokus-/Aktivzustand für ausgewählte Kurse
- **Interaktionen:**
    - Wechsel zwischen Woche und Tag
    - Tippen auf Kurskarte öffnet Details
    - Filter werden ein- und ausgeschaltet
    - Zurück zur Listenansicht ohne Kontextverlust
- **Kurskarte:**
    - Kursname
    - Uhrzeit
    - Raum
    - Dozent
    - Kennzeichnung für 14-tägige Kurse (gKW/uKW)
- **Detailansicht:**
    - Öffnet als Bottom-Sheet oder als eigene Detailseite
    - Enthält Kursname, Zeit, Raum, Dozent, Rhythmus und optionale Hinweise
- **Zustände:**
    - Leerzustand für „keine Kurse“
    - Fehlerzustand bei fehlenden Daten
    - Fokus-/Aktivzustand für ausgewählte Kurse
- **Interaktionen:**
    - Wechsel zwischen Woche und Tag
    - Tippen auf Kurskarte öffnet Details
    - Filter werden ein- und ausgeschaltet
    - Zurück zur Listenansicht ohne Kontextverlust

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

## Konkreter Startscreen

Für den ersten HTML-Mid-Fi-Prototyp sollte nur `stundenplan.html` gebaut werden. Die anderen Bereiche werden zunächst als einfache Navigationseinträge oder Platzhalter angelegt, damit der Review-Fokus auf einem Flow bleibt.

Aktueller Stand: Der Wechsel zwischen Wochen- und Tagesansicht ist im HTML-Prototyp bereits umgesetzt und rendert unterschiedliche Kursdaten.
Aktueller Stand: Die Filterung im Stundenplan ist als eigener Bottom-Sheet-Dialog mit Anwenden und Zuruecksetzen umgesetzt (Dozent und Raum).
Aktueller Stand: Mensaplan ist als zweiter aktiver Mid-Fi-Screen umgesetzt (Gerichtsliste, Filterdialog fuer Kategorie/Allergene, Fehler- und Leerzustand, Detail-Sheet).
Aktueller Stand: Uebungsaufgaben ist als dritter aktiver Mid-Fi-Screen umgesetzt (Aufgabenliste, Statuswechsel, Filterdialog fuer Kurs/Prioritaet/Status, Detail- und Editor-Sheet, Fehler- und Leerzustand).
Aktueller Stand: Dozentenliste ist als vierter aktiver Mid-Fi-Screen umgesetzt (Suche, Filterdialog fuer Fachbereich/Kurs, Detail-Sheet, Teil- und Leerzustand).

## Nächster Schritt

Wenn dieses Layout passt, kann daraus ein erster HTML-Prototyp gebaut werden. Danach lassen sich gezielt einzelne Screens in Mid-Fi verfeinern, ohne schon auf Hi-Fi zu wechseln.