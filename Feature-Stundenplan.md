# Feature: Stundenplan

## Überblick

Nutzer können ihren aktuellen Stundenplan (Kursliste mit Zeiten und Orten) einsehen und sich schnell orientieren. Ziel ist eine einfache, fehlerfreie Tages- und Wochenplanung für Studierende.

**Dokumentgrenze (fachlich):**
- Diese Seite beschreibt fachliche Anforderungen, Use Case und Abnahme.
- Technische Umsetzungsdetails werden im separaten Dokument [Tech-Design: Stundenplan](TechDesign-Stundenplan.md) festgehalten.

**Relevante Personas:**
- **Marco** (plant Woche, braucht Übersicht)
- **Tim** (muss Räume und Zeiten verstehen)
- **Sarah** (barrierefreie Darstellung)

---

## Text-Review für Stakeholder

Die UI-Architektur ist zentral in [UI-Architektur](UI-Architektur.md) beschrieben. Für den Stundenplan sind für die erste Abstimmung diese textuellen Punkte relevant:

1. **Einstieg** - Die App öffnet im Stundenplan-Bereich.
2. **Inhalt** - Die Kurse der aktuellen Woche sind vollständig sichtbar.
3. **Interaktion** - Nutzer wechselt zwischen Wochen- und Tagesfokus.
4. **Detailzugriff** - Kursdetails, Dozent und Raum sind ohne Medienbruch erreichbar.
5. **Leerzustand** - Wenn keine Kurse vorliegen, wird dies direkt und verständlich angezeigt.
6. **Wichtiger Hinweis** - Diese Abstimmung definiert noch kein konkretes visuelles Layout.

## Use Case 3.0: Stundenplan einsehen und nutzen

### Primärer Akteur
**Nutzer** (Personas: Marco, Tim, Sarah)

### Sekundäre Akteure
- Lokale Datenquelle (manuelle Liste im Quellcode oder JSON-Datei)

### Vorbedingung
- CampusFlow-App ist installiert
- Stundenplandaten sind vorhanden (mind. Kursname, Zeit, Ort)

### Hauptfluss (HF): Tages- und Wochenübersicht anzeigen
1. Nutzer öffnet die App und wählt „Stundenplan“
2. System zeigt aktuelle Woche mit Kursen, Zeiten und Räumen
3. Nutzer sieht Tagesansicht und kann zur Wochenansicht wechseln
4. Kurse sind nach Tag und Uhrzeit sortiert
5. Nutzer kann Details zu Kursen einsehen (z. B. Dozent, Raum)
6. → **Hauptfluss endet erfolgreich**: Nutzer kennt alle relevanten Termine

### Alternate Flow 1A: Barrierefreie Nutzung (Persona Sarah)
- System stellt sicher: Screenreader, Kontraste, Tastaturbedienung

### Alternate Flow 1B: Kursdetails filtern
- Nutzer filtert nach Tag, Kursname oder Dozent
- System zeigt gefilterte Ansicht

### Exception E1: Keine Kurse eingetragen
- System zeigt Hinweis: „Für diesen Zeitraum sind keine Kurse eingetragen.“

---

### Postcondition (Erfolg)
- ✅ Nutzer sieht vollständigen Stundenplan
- ✅ Nutzer kann nach Tag/Kurs filtern
- ✅ Barrierefreiheit ist gewährleistet

### Postcondition (Fehler)
- ✅ Nutzer sieht klare Fehlermeldung
- ✅ Fehler ist intern für das Projektteam dokumentiert

---

## Anforderungen (aus Use Case abgeleitet)

| # | Anforderung | Aus UC-Fluss | Priorität | Acceptance |
|---|---|---|---|---|
| **S1** | Stundenplan zeigt alle Kurse der Woche | HF, Step 2 | **Muss** | Alle Kurse sichtbar |
| **S2** | Tages- und Wochenansicht umschaltbar | HF, Step 3 | **Muss** | Umschaltung funktioniert |
| **S3** | Kursdetails (Name, Zeit, Ort, Dozent) einsehbar | HF, Step 5 | **Soll** | Details abrufbar |
| **S4** | Filter nach Tag/Kurs/Dozent möglich | AF 1B | **Soll** | Filterfunktion vorhanden |
| **S5** | Unterstützung für 14-tägige Kurse (gKW/uKW) | HF, Step 2 | **Muss** | 14-tägige Kurse korrekt angezeigt |
| **S6** | Barrierefreiheit (Screenreader, Kontrast, Tastatur) | AF 1A | **Muss** | Test mit Sarah |
| **S7** | Fehlerfall: Keine Kurse → Hinweis | Exception E1 | **Muss** | Hinweistext erscheint |

---

## Nicht enthalten

- ❌ Stundenplan-Synchronisation mit Hochschulsystemen (MVP ohne externe Kopplung)
- ❌ Push-Erinnerungen vor Vorlesungsbeginn
- ❌ Automatische Raumänderungs-Benachrichtigungen

---

## Abnahme

Abnahmekriterien und Status werden zentral in der [Abnahmeübersicht](Abnahmeübersicht.md) gepflegt.

Fuer dieses Feature sind folgende IDs relevant:

- S1 bis S7
- Fokus auf S1, S2, S5 und S6

---

## Personas-Überblick für dieses Feature
- **Marco**: Plant Woche, braucht schnelle Übersicht
- **Tim**: Muss Räume und Zeiten verstehen, Orientierung
- **Sarah**: Muss barrierefrei und ohne Barrieren navigieren können

---

## Offene Punkte
- Synchronisation mit Hochschulsystemen?
- Technische Umsetzung siehe Tech-Design

---

*Letzte Aktualisierung: 2026-06-14*
