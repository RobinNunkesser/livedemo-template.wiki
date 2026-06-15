# Feature: Dozentenliste

## Überblick

Nutzer können Dozenten und Ansprechpersonen einsehen, deren Kontaktinformationen abrufen und bei Fragen oder Problemen schnell Kontakt aufnehmen. Dies hilft Studierenden, insbesondere Austauschstudierenden, sich in der Hochschulgemeinschaft zurechtzufinden.

**Dokumentgrenze (fachlich):**
- Diese Seite beschreibt fachliche Anforderungen, Use Case und Abnahme.
- Technische Umsetzungsdetails werden im separaten Dokument [Tech-Design: Dozentenliste](TechDesign-Dozentenliste.md) festgehalten.

**Relevante Personas:**
- **Tim** (Austauschstudent, braucht schnell Kontaktinfos, Sprachbarriere)
- **Marco** (möchte schnell Dozenten einer Vorlesung finden)
- **Anja** (organisiert, möchte Ansprechpersonen bei Allergien kontaktieren)
- **Sarah** (barrierefreie Darstellung)

---

## Text-Review für Stakeholder

Die UI-Architektur ist zentral in [UI-Architektur](UI-Architektur.md) beschrieben. Für die Dozentenliste bietet sich für die erste Abstimmung diese textuelle Struktur an:

1. **Einstieg** - Nutzer gelangt über die Tab-Navigation in die Dozentenliste.
2. **Inhalt** - Dozenten werden mit Name, Titel und Kurzinfos angezeigt.
3. **Suche und Filter** - Nutzer grenzt die Liste live ein.
4. **Detailzugriff** - E-Mail, Sprechstunden und Büroinfos sind in einer klaren Detailansicht sichtbar.
5. **Kontaktaktion** - E-Mail wird direkt aus der App angestoßen.
6. **Leer- oder Teilzustand** - Fehlende Informationen werden sichtbar, aber nicht blockierend dargestellt.
7. **Wichtiger Hinweis** - Diese Abstimmung definiert noch kein konkretes visuelles Layout.

## Use Case 3.0: Dozentenliste durchsuchen und Kontaktinfos einsehen

### Primärer Akteur
**Nutzer** (Personas: Tim, Marco, Anja, Sarah)

### Sekundäre Akteure
- (später: Hochschulsystem, LDAP, API)

### Vorbedingung
- CampusFlow-App ist installiert
- Dozentenliste ist vorhanden (mind. Name, Titel, Kurs, E-Mail)
- Nutzer hat Internetverbindung (für E-Mail/Kontakt)

### Hauptfluss (HF): Dozentenliste durchsuchen und Kontaktinfos anzeigen
1. Nutzer öffnet die App und wählt „Dozentenliste"
2. System zeigt Liste aller Dozenten und Ansprechpersonen
3. Jeder Eintrag zeigt: Name, Titel (z.B. "Prof.", "Dr.", "Assistant"), Fachbereich/Kurse
4. Nutzer kann auf einen Dozenten tippen für Details
5. System zeigt: Name, Titel, E-Mail, Bürozeiten (optional), Fachgebiete, Kurse
6. Nutzer kann E-Mail-Adresse anklicken zum Kontakt aufnehmen
7. → **Hauptfluss endet erfolgreich**: Nutzer hat Kontaktinfos und kann kommunizieren

### Alternate Flow 1A: Dozenten nach Kurs filtern (Persona Marco, Tim)

**Auslöser:** Nutzer tippt auf "Nach Kurs filtern"-Button

3b. System zeigt Filter-Panel mit Liste aller Kurse
3c. Nutzer wählt einen oder mehrere Kurse
3d. System zeigt nur Dozenten, die diese Kurse unterrichten
3e. → **Alternate Flow 1A endet erfolgreich**: Nutzer sieht relevante Dozenten

### Alternate Flow 1B: Dozenten nach Name durchsuchen (Persona Marco, Tim)

**Auslöser:** Nutzer nutzt die Suchfunktion

2b. Nutzer tippt Name oder Namensteile in Suchfeld
2c. System filtert live: zeigt nur Dozenten, deren Namen der Eingabe entsprechen
2d. → **Alternate Flow 1B endet erfolgreich**: Nutzer findet gesuchten Dozenten

### Alternate Flow 1C: Kontakt via E-Mail oder Sprechstunde (Persona Tim, Anja)

**Auslöser:** Nutzer möchte Dozent kontaktieren

5b. Nutzer sieht Kontaktmöglichkeiten:
   - E-Mail-Button: Öffnet Mail-App mit vorgefüllter E-Mail-Adresse
   - Sprechstunden-Info: Zeigt verfügbare Zeiten
   - Bürostandort: Adresse und ggf. Kartenlink

5c. → **Alternate Flow 1C endet erfolgreich**: Nutzer hat Kontakt aufgenommen

### Alternate Flow 1D: Barrierefreie Nutzung (Persona Sarah)
- System stellt sicher: Screenreader, Kontraste, Tastaturbedienung

### Exception E1: Keine Dozenten vorhanden
- System zeigt Hinweis: „Keine Dozenten gefunden."

### Exception E2: Kontaktinfos unvollständig
- System zeigt verfügbare Infos, kennzeichnet fehlende (z.B. „Sprechstunden nicht bekannt")

---

### Postcondition (Erfolg)
- ✅ Nutzer sieht Dozentenliste mit Kontaktinfos
- ✅ Nutzer kann nach Kurs filtern oder durchsuchen
- ✅ Nutzer kann Kontaktinfos abrufen und E-Mail senden
- ✅ Barrierefreiheit ist gewährleistet

### Postcondition (Fehler)
- ✅ Nutzer sieht klare Fehlermeldung
- ✅ Fehler ist intern dokumentiert

---

## Anforderungen (aus Use Case abgeleitet)

| # | Anforderung | Aus UC-Fluss | Priorität | Acceptance |
|---|---|---|---|---|
| **D1** | Dozentenliste wird angezeigt | HF, Step 2 | **Muss** | Alle Dozenten sichtbar |
| **D2** | Grundinfos angezeigt (Name, Titel, Fachbereich) | HF, Step 3 | **Muss** | Infos vorhanden |
| **D3** | Detailseite mit Kontaktinfos abrufbar | HF, Step 5 | **Muss** | E-Mail, Bürozeiten sichtbar |
| **D4** | E-Mail-Kontakt möglich | AF 1C | **Muss** | Mail-App öffnet sich |
| **D5** | Suche nach Name funktioniert | AF 1B | **Soll** | Live-Filterung funktioniert |
| **D6** | Filter nach Kurs möglich | AF 1A | **Soll** | Kurs-Filter funktioniert |
| **D7** | Sprechstunden angezeigt (falls vorhanden) | AF 1C | **Soll** | Zeiten/Info sichtbar |
| **D8** | Bürostandort/Adresse angezeigt | AF 1C | **Soll** | Adresse oder Kartenlink |
| **D9** | Barrierefreiheit (Screenreader, Kontrast, Tastatur) | AF 1D | **Muss** | Test mit Sarah |
| **D10** | Fehlerbehandlung bei fehlenden Infos | Exception E2 | **Soll** | Unvollständige Daten gekennzeichnet |

---

## Abnahme

Abnahmekriterien und Status werden zentral in der [Abnahmeübersicht](Abnahmeübersicht.md) gepflegt.

Fuer dieses Feature sind folgende IDs relevant:

- D1 bis D10
- Fokus auf D1, D3, D4 und D9

---

## Nicht enthalten

- ❌ Vollständige Synchronisation mit Hochschulverzeichnissen (LDAP/API) im MVP
- ❌ In-App-Chat oder Ticketing mit Dozierenden
- ❌ Automatische Übersetzung von Kontaktinformationen

---

## Personas-Überblick für dieses Feature
- **Tim**: Austauschstudent, braucht schnell Kontaktinfos, Sprachbarriere (Englische Namen/Infos hilfreich)
- **Marco**: Möchte schnell Dozenten einer Vorlesung finden
- **Anja**: Organisiert, möchte Ansprechpersonen bei Fragen/Allergien kontaktieren
- **Sarah**: Muss barrierefrei und ohne Barrieren navigieren können

---

## Offene Punkte
- Bildmaterial für Dozenten (optional)?
- Sprechstunden-Verwaltung und Aktualisierung (dynamisch oder statisch)?
- Rauminfos und Kartenverlinkung (Google Maps, OpenStreetMap)?
- Technische Umsetzung siehe Tech-Design

---

*Letzte Aktualisierung: 2026-06-14*