# Feature: Übungsaufgaben

## Überblick

Nutzer können ihre Übungsaufgaben und Hausarbeiten zentral verwalten, Deadlines verfolgen und den Überblick behalten. Dies hilft Studierenden, ihre Aufgaben rechtzeitig zu planen und nicht zu vergessen.

**Dokumentgrenze (fachlich):**
- Diese Seite beschreibt fachliche Anforderungen, Use Case und Abnahme.
- Technische Umsetzungsdetails werden im separaten Dokument [Tech-Design: Übungsaufgaben](TechDesign-Übungsaufgaben.md) festgehalten.

**Relevante Personas:**
- **Marco** (plant Woche, ordnet Aufgaben nach Deadline)
- **Anja** (strukturiert, zuverlässig, nutzt To-Do-Listen)
- **Tim** (muss Anforderungen verstehen, Sprachbarriere)
- **Sarah** (barrierefreie Darstellung)

---

## Text-Review für Stakeholder

Die UI-Architektur ist zentral in [UI-Architektur](UI-Architektur.md) beschrieben. Für die Übungsaufgaben sollte die erste Abstimmung diese textuellen Punkte prüfen:

1. **Einstieg** - Nutzer gelangt über die Tab-Navigation in die Übungsaufgaben.
2. **Inhalt** - Aufgaben sind nach Deadline sortiert und zeigen Status, Kurs und Priorität.
3. **Detailzugriff** - Nutzer öffnet eine Aufgabe für Beschreibung und weitere Informationen.
4. **Bearbeiten/Anlegen** - Ein Formular oder Dialog ermöglicht das Erstellen und Ändern von Aufgaben.
5. **Filterung** - Kurs- oder Prioritätsfilter sind schnell erreichbar.
6. **Leer- und Fehlerzustand** - Keine Aufgaben oder fehlerhafte Eingaben werden klar kommuniziert.
7. **Wichtiger Hinweis** - Diese Abstimmung definiert noch kein konkretes visuelles Layout.

## Use Case 3.0: Übungsaufgaben einsehen und verwalten

### Primärer Akteur
**Nutzer** (Personas: Marco, Anja, Tim, Sarah)

### Sekundäre Akteure
- Lokaler persistenter Speicher (App-Datenbank)

### Vorbedingung
- CampusFlow-App ist installiert
- Nutzer kann Aufgaben in der App anlegen und speichern

### Hauptfluss (HF): Aufgabenliste anzeigen und nach Deadline sortieren
1. Nutzer öffnet die App und wählt „Übungsaufgaben"
2. System zeigt Liste aller anstehenden Aufgaben, sortiert nach **Deadline** (nächste zuerst)
3. Jede Aufgabe zeigt: Titel, Kurs, Deadline, Status (offen/erledigt)
4. Nutzer sieht optionale Zusatzinfos: Aufgabenbeschreibung (Preview), Wichtigkeit
5. Nutzer kann auf eine Aufgabe tippen für Details
6. → **Hauptfluss endet erfolgreich**: Nutzer kennt alle anstehenden Aufgaben und deren Termine

### Alternate Flow 1A: Aufgabe als erledigt markieren (Persona Marco, Anja)

**Auslöser:** Nutzer tippt auf Checkbox oder "Fertig"-Button bei einer Aufgabe

5a. System markiert Aufgabe als **erledigt**
5b. Aufgabe wird optisch gekennzeichnet (durchgestrichen, grau, Checkmark)
5c. → **Alternate Flow 1A endet erfolgreich**: Aufgabe ist als erledigt markiert

### Alternate Flow 1B: Aufgaben nach Kurs filtern (Persona Marco)

**Auslöser:** Nutzer tippt auf "Filter"-Button oder "Kurs"-Filter

3b. System zeigt Filter-Panel mit Liste aller Kurse
3c. Nutzer wählt einen oder mehrere Kurse
3d. System zeigt nur Aufgaben aus gewählten Kursen
3e. → **Alternate Flow 1B endet erfolgreich**: Nutzer sieht Aufgaben nur für diese Kurse

### Alternate Flow 1C: Aufgaben nach Wichtigkeit anzeigen

**Auslöser:** Nutzer wählt Sortierung oder Filter "Priorität"

3b. System zeigt Aufgaben sortiert nach Wichtigkeit (Hoch → Mittel → Niedrig)
3c. Nutzer kann optional nur "Hohe Priorität"-Aufgaben anzeigen
3d. → **Alternate Flow 1C endet erfolgreich**: Nutzer sieht Aufgaben nach Priorität

### Alternate Flow 1D: Barrierefreie Nutzung (Persona Sarah)
- System stellt sicher: Screenreader, Kontraste, Tastaturbedienung

### Alternate Flow 1E: Aufgabe anlegen, bearbeiten und löschen (Persona Marco, Anja)

**Auslöser:** Nutzer tippt auf "Neue Aufgabe" oder öffnet eine bestehende Aufgabe im Bearbeiten-Modus

2b. Nutzer legt eine neue Aufgabe mit Titel, Kurs und Deadline an
2c. System validiert Pflichtfelder und speichert die Aufgabe lokal persistent
2d. Nutzer kann bestehende Aufgaben bearbeiten (z. B. Titel, Deadline, Priorität)
2e. Nutzer kann Aufgaben löschen; System fordert eine Bestätigung vor dem Löschen
2f. → **Alternate Flow 1E endet erfolgreich**: Aufgabenbestand ist vom Nutzer gepflegt und aktuell

### Exception E1: Keine Aufgaben vorhanden
- System zeigt Hinweis: „Keine Aufgaben für diesen Zeitraum."

### Exception E2: Deadline überschritten
- System warnt: „Aufgabe überfällig: [Aufgabentitel]"
- Überfällige Aufgaben werden optisch hervorgehoben (z.B. rot)

---

### Postcondition (Erfolg)
- ✅ Nutzer sieht alle anstehenden Aufgaben
- ✅ Aufgaben sind nach Deadline sortiert
- ✅ Nutzer kann Aufgaben anlegen, bearbeiten und löschen
- ✅ Nutzer kann Aufgaben als erledigt markieren
- ✅ Nutzer kann nach Kurs filtern
- ✅ Barrierefreiheit ist gewährleistet

### Postcondition (Fehler)
- ✅ Nutzer sieht klare Fehlermeldung
- ✅ Fehler ist intern dokumentiert

---

## Anforderungen (aus Use Case abgeleitet)

| # | Anforderung | Aus UC-Fluss | Priorität | Acceptance |
|---|---|---|---|---|
| **Ü1** | Aufgabenliste wird angezeigt | HF, Step 2 | **Muss** | Alle Aufgaben sichtbar |
| **Ü2** | Aufgaben nach Deadline sortiert | HF, Step 2 | **Muss** | Sortierung korrekt |
| **Ü3** | Aufgabe als erledigt markierbar | AF 1A | **Muss** | Checkbox/Button funktioniert |
| **Ü4** | Filter nach Kurs möglich | AF 1B | **Soll** | Filterfunktion vorhanden |
| **Ü5** | Sortierung nach Priorität möglich | AF 1C | **Soll** | Priorität-Sortierung funktioniert |
| **Ü6** | Aufgaben-Details abrufbar | HF, Step 5 | **Soll** | Details-View zeigt Beschreibung |
| **Ü7** | Barrierefreiheit (Screenreader, Kontrast, Tastatur) | AF 1D | **Muss** | Test mit Sarah |
| **Ü8** | Überfällige Aufgaben hervorgehoben | Exception E2 | **Soll** | Visuelle Warnung |
| **Ü9** | Leere-Zustand-Hinweis bei keinen Aufgaben | Exception E1 | **Muss** | Hinweistext erscheint |
| **Ü10** | Neue Aufgabe kann angelegt werden | AF 1E | **Muss** | Formular speichert Aufgabe lokal |
| **Ü11** | Aufgabe kann bearbeitet und gelöscht werden | AF 1E | **Muss** | Änderungen und Löschung werden korrekt übernommen |

---

## Abnahme

Abnahmekriterien und Status werden zentral in der [Abnahmeübersicht](Abnahmeübersicht.md) gepflegt.

Fuer dieses Feature sind folgende IDs relevant:

- Ü1 bis Ü11
- Fokus auf Ü1, Ü2, Ü3, Ü10 und Ü11

---

## Nicht enthalten

- ❌ Synchronisation mit Hochschulsystemen (MVP ohne externe Kopplung)
- ❌ Push-Benachrichtigungen für Deadlines
- ❌ Team-/Gruppenaufgaben mit Kollaboration

---

## Personas-Überblick für dieses Feature
- **Marco**: Plant Woche, ordnet Aufgaben nach Deadline, nutzt Filterung
- **Anja**: Strukturiert, zuverlässig, nutzt To-Do-Listen und Prioritäten
- **Tim**: Muss Aufgabenbeschreibungen verstehen, Sprachbarriere
- **Sarah**: Muss barrierefrei und ohne Barrieren navigieren können

---

## Offene Punkte
- Synchronisation mit Hochschulsystemen?
- Benachrichtigungen für bevorstehende Deadlines?
- Technische Umsetzung siehe Tech-Design

---

*Letzte Aktualisierung: 2026-06-14*