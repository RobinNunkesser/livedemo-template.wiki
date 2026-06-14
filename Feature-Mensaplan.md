# Feature: Mensaplan

## Überblick

Nutzer können den aktuellen Mensaplan (Speisen des heutigen Tages) einsehen und optional nach Allergenen filtern. Dies ist die **Kernfunktion von CampusFlow**.

**Dokumentgrenze (fachlich):**
- Diese Seite beschreibt fachliche Anforderungen, Use Case und Abnahme.
- Technische Umsetzungsdetails sind im separaten Dokument [Tech-Design: Mensaplan](TechDesign-Mensaplan.md) festgehalten.

**Relevante Personas:** 
- **Marco** (schneller Überblick)
- **Anja** (Allergie-Filter kritisch ⭐)
- **Tim** (Bilder + Verständnis)
- **Sarah** (Barrierefreiheit)
- **Dr. Julia** (Allergie/Diät-Filter ⭐)
- **Peter** (Mobile-First, pragmatisch)

---

## Use Case 3.0: Tagesmenü einsehen und filtern

### Primärer Akteur
**Nutzer** (alle Personas: Marco, Anja, Tim, Sarah, Dr. Julia, Peter)
- Studierende (Marco, Anja, Tim, Sarah)
- Wissenschaftliche Mitarbeitende (Dr. Julia)
- Verwaltungsmitarbeitende (Peter)

### Sekundäre Akteure
- OpenMensa-API (Datenquelle)

### Vorbedingung
- CampusFlow-App ist auf Desktop oder Mobilgerät installiert
- Nutzer hat Internetverbindung
- OpenMensa-API (canteen ID 6) ist erreichbar
- Der aktuelle Tag ist ein Werktag und die Mensa hat regulär geöffnet

### Hauptfluss (HF): Speisen des heutigen Tages anzeigen

1. Nutzer öffnet CampusFlow-App auf der Startseite
2. System lädt automatisch Mensaplan für **das heutige Datum** (Datenquelle: OpenMensa-API, Canteen ID 6)
3. System erhält Speisenliste als JSON mit: Gericht-ID, Name, Kategorie, Preisen, optionalen Bild-URLs, Allergenen, Zusatzstoffen
4. System stellt dar:
   - **Gerichtname** (z.B. "Hähnchen-Curry mit Reis")
   - **Kategorie-Badge** (z.B. "Fleisch", "Vegetarisch", "Vegan")
   - **Preis** (z.B. "€3,50")
   - **Bild** (falls vorhanden von API, sonst Standard-Platzhalter)
5. Nutzer sieht die Speisenliste
6. Nutzer scrollt durch Angebot (optional)
7. → **Hauptfluss endet erfolgreich**: Nutzer kennt Speisen-Optionen für heute

### Alternate Flow 1A: Mit Allergie-Filter filtern (Persona Anja, wichtig!)

**Auslöser:** Nutzer tippt auf "Allergene filtern"-Button oder "Meine Allergien" in der Speisenliste

4a. System zeigt Allergen-Filter-Panel mit Checkboxen für die **14 EU-Hauptallergene** (EU-VO 1169/2011):
   - Glutenhaltiges Getreide
   - Krebstiere
   - Eier
   - Fisch
   - Erdnüsse
   - Soja
   - Milch/Laktose
   - Schalenfrüchte (Nüsse)
   - Sellerie
   - Senf
   - Sesam
   - Schwefeldioxid/Sulfit
   - Lupinen
   - Weichtiere

4a. System zeigt auch **häufige Zusatzstoffe** (vereinfachte Kategorien):
   - Künstliche Farbstoffe
   - Konservierungsstoffe
   - Antioxidationsmittel
   - Geschmacksverstärker

4b. Nutzer wählt **eine oder mehrere** Allergene/Zusatzstoffe, die zu meiden sind (z.B. "Glutenhaltiges Getreide" + "Schalenfrüchte")

4c. System **filtert Speisenliste**: Zeigt nur Gerichte, die KEINE der gewählten Allergene enthalten
   - Gefilterte Speisen sind mit grünem Checkmark oder ähnlich gekennzeichnet
   - Geblockte Speisen sind ausgegraut oder ausgeblendet

4d. Nutzer sieht gefilterte Liste

4e. → **Alternate Flow 1A endet erfolgreich**: Nutzer sieht nur sichere Speisen

### Alternate Flow 1B: Nach Kategorien filtern (Persona Marco für schnelle Auswahl)

**Auslöser:** Nutzer tippt auf "Kategorien"-Filter-Button

4b. System zeigt Kategorie-Filter-Panel mit Checkboxen:
   - Fleisch
   - Fisch
   - Vegetarisch
   - Vegan
   - Beilagen
   - Suppen
   - Getränke
   - Desserts

4c. Nutzer wählt eine oder mehrere Kategorien (z.B. "Vegetarisch" + "Vegan")

4d. System filtert Speisenliste nach Kategorien

4e. → **Alternate Flow 1B endet erfolgreich**: Nutzer sieht gezielt gewählte Speisen-Kategorien

### Alternate Flow 1C: Mehrfach-Filterung (Anja + Kategorie-Wunsch)

**Auslöser:** Nutzer hat sowohl Allergie- als auch Kategorie-Filter aktiv

4c. System kombiniert Filter mit **AND-Logik**: Zeige Speisen, die KEINE Allergene haben UND in gewählten Kategorien sind

4d. → **Alternate Flow 1C endet erfolgreich**: Nutzer sieht Schnittmenge der Filter

### Alternate Flow 1D: Filter dauerhaft speichern (Allergene + Zusatzstoffe)

**Auslöser:** Nutzer aktiviert "Als Standard speichern" im Filter-Panel

4d. Nutzer speichert aktuell gewählte Allergene/Zusatzstoffe als Standard

4e. System speichert die Auswahl **lokal auf dem Gerät** (ohne Login)

4f. Beim nächsten Öffnen des Mensaplans wendet das System die gespeicherten Filter automatisch an

4g. Nutzer kann gespeicherte Filter jederzeit bearbeiten oder per "Filter zurücksetzen" löschen

4h. → **Alternate Flow 1D endet erfolgreich**: Wiederkehrende Nutzer sparen Zeit

### Exception E1: Mensa geschlossen heute

**Auslöser:** API-Daten zeigen, dass keine Speisen für heute verfügbar sind (Mensa-Flag = closed)

4a. System erkennt: `mensa.status = "closed"`

4b. System zeigt prominente Meldung:
   ```
   ⚠️ Mensa heute geschlossen
   
   Die Mensa hat heute keine Öffnungszeiten.
   Übermorgen geht's wieder los!
   ```

4c. System bietet optional: "Wochenpläne" oder "Nächste Öffnung anzeigen" (wenn verfügbar) — aber nur als sekundärer Link

4d. → **Exception E1 endet**: Nutzer weiß, dass keine Speisen verfügbar sind

### Exception E2: OpenMensa-API nicht erreichbar / Timeout

**Auslöser:** System kann API-Daten nicht laden (Fehlercode 503, Timeout > 5 Sekunden, Connection Error)

3a. System versucht, die Daten erneut zu laden

3b. Wenn das erneute Laden fehlschlägt, zeigt das System eine Fehlermeldung:
   ```
   ❌ Mensaplan nicht verfügbar
   
   Die Daten konnten gerade nicht geladen werden.
   Bitte später versuchen.
   
   [Neu laden]
   ```

3c. System loggt Fehler intern für Debugging/Analyse durch das Projektteam

3d. Nutzer kann manuell "[Neu laden]"-Button drücken

3e. → **Exception E2 endet**: Nutzer weiß, dass technisches Problem vorliegt

### Exception E3: Ungültige API-Antwort / Datenqualität

**Auslöser:** API antwortet mit Status 200, aber Daten sind fehlerhaft/unvollständig (z.B. fehlende Gerichtsnamen, NaN-Preise)

3a. System validiert API-Daten:
   - Gerichtname: Pflicht (nicht null/leer)
   - Preis: Muss Zahl sein
   - Allergene: Darf nur bekannte Codes sein

3b. Datensätze, die Validierung nicht bestehen, werden **stillschweigend gefiltert** (nicht angezeigt)

3c. System zeigt ein Info-Banner, wenn Daten bereinigt wurden:
   ```
   ℹ️ Einige Speisen konnten nicht angezeigt werden 
      (unvollständige Daten)
   ```

3d. → **Exception E3 endet**: Nutzer sieht nur valide Daten

### Exception E4: Barrierefreiheit-Spezial (Persona Sarah)

**Auslöser:** Nutzer nutzt Screenreader oder Keyboard-Navigation

4a. System stellt sicher:
   - **Alle Speisen sind semantisch korrekt strukturiert**
   - **Alt-Texte für Bilder** (z.B. "Hähnchen-Curry mit Reis, mit Ei und Milch")
   - **Allergen-Filter ist via Tab-Navigation erreichbar** und mit Screenreader bedienbar
   - **Kontraste** entsprechen WCAG 2.1 AA (Minimum 4.5:1 für Text)
   - **Fokus-Indikatoren** sind sichtbar beim Keyboard-Navigieren

4b. → **Exception E4 endet**: Sarah kann App barrierefrei nutzen

---

### Postcondition (Erfolg)

Nach Hauptfluss oder Alternate Flows:
- ✅ Nutzer sieht **aktuelle Speisenliste** für heute
- ✅ Nutzer hat optional gefiltert (nach Allergenen und/oder Kategorien)
- ✅ Nutzer kann Allergie-/Zusatzstoff-Filter lokal dauerhaft speichern
- ✅ Alle sichtbaren Speisen haben mindestens: Name, Kategorie, Preis, (optional) Bild
- ✅ Allergen-Informationen sind klar und lesbar (keine Codes)
- ✅ UI ist responsive und nutzbar auf Desktop und Smartphone
- ✅ App ist barrierefrei (WCAG 2.1 AA)

### Postcondition (Fehler)

Nach Exception:
- ✅ Nutzer sieht klare Fehlermeldung
- ✅ Nutzer kann reagieren: neu laden oder später versuchen
- ✅ Fehler ist intern für das Projektteam geloggt

---

## Anforderungen (aus Use Case abgeleitet)

| # | Anforderung | Aus UC-Fluss | Priorität | Acceptance |
|---|---|---|---|---|
| **A1** | Speisen des heutigen Tages werden angezeigt (OpenMensa-API, Canteen ID 6) | HF, Step 2-3 | **Muss** | API antwortet, Daten sind in App sichtbar |
| **A2** | Je Gericht: Mindestens Gerichtname und Preis | HF, Step 4 | **Muss** | Alle Gerichte zeigen Name+Preis |
| **A3** | Bild wird angezeigt, falls verfügbar; sonst Platzhalter | HF, Step 4 | **Soll** | Bild/Platzhalter sichtbar |
| **A4** | 14 EU-Hauptallergene können gefiltert werden | AF 1A, Step 4a | **Muss** | Filter zeigt alle 14 Allergene |
| **A5** | Allergen-Bezeichnungen sind lesbar (keine Codes) | AF 1A, Step 4a | **Muss** | z.B. "Glutenhaltiges Getreide", nicht "EX1" |
| **A6** | Zusatzstoffe können gefiltert werden | AF 1A, Step 4a | **Soll** | Filter zeigt Zusatzstoffe |
| **A7** | Mensa-Geschlossenheit wird angezeigt | Exception E1 | **Muss** | Klare Meldung bei geschlossener Mensa |
| **A8** | API-Fehler werden benutzerfreundlich angezeigt | Exception E2 | **Muss** | Fehlermeldung + Retry-Option |
| **A9** | Datenvalidierung: Fehlerhafte Einträge werden gefiltert | Exception E3 | **Soll** | Nur valide Daten angezeigt |
| **A10** | Responsive Design: Funktioniert auf Desktop & Mobilgerät | HF + AFs | **Muss** | Testet auf iPhone, iPad, Desktop |
| **A11** | Barrierefreiheit WCAG 2.1 AA | Exception E4 | **Muss** | Screenreader-Test, Kontrast-Check, Keyboard-Nav |
| **A12** | Filterungen können kombiniert werden (Allergie + Kategorie) | AF 1C | **Soll** | AND-Logik funktioniert |
| **A13** | Filter können zurückgesetzt werden | (impliziert) | **Soll** | "Clear filters"-Button oder ähnlich |
| **A14** | Allergie-/Zusatzstoff-Filter können lokal als Standard gespeichert werden | AF 1D | **Soll** | Auswahl bleibt auf dem Gerät erhalten |
| **A15** | Gespeicherte Filter werden beim erneuten Öffnen automatisch angewendet | AF 1D | **Soll** | Mensaplan startet mit aktivem Standardfilter |

## Nicht enthalten

- ❌ Wochenvorschau (Speisen für Montag-Freitag) — aktuell nur heute
- ❌ Bewertungen oder Kommentare zu Speisen
- ❌ Bestellfunktion oder Zahlungsintegration
- ❌ Push-Benachrichtigungen für neue Menüs
- ❌ Synchronisierung gespeicherter Filter zwischen mehreren Geräten

---

## Story Map (Optional für Sprint-Planung)

Falls Feature zu groß für einen Sprint ist, kann es in kleinere User Stories aufgebrochen werden:

| Story | Beschreibung | Abhängig von | Personas |
|---|---|---|---|
| **US 1.1** | Heute-Speisen von OpenMensa-API laden und anzeigen | – | Alle |
| **US 1.2** | Allergen-Filter UI + Logik implementieren | US 1.1 | Anja (kritisch), Dr. Julia (kritisch) |
| **US 1.3** | Kategorien-Filter UI + Logik implementieren | US 1.1 | Marco |
| **US 1.4** | Fehlerbehandlung (API-Timeout, Mensa geschlossen) | US 1.1 | Alle |
| **US 1.5** | Barrierefreiheit (Screenreader, Kontraste, Keyboard) | US 1.1-1.4 | Sarah |
| **US 1.6** | Responsive Design & Mobilgerät-Testing (Mobile-First) | US 1.1-1.5 | Alle (Peter: Mobile kritisch) |
| **US 1.7** | Allergie-/Zusatzstoff-Filter lokal speichern und automatisch anwenden | US 1.2 | Anja, Dr. Julia |

## Umsetzung

→ [GitHub Issue #1](https://github.com/RobinNunkesser/livedemo-template/issues/1)

---

## Abnahme

| Anforderung | Personas | Erfüllt | Bemerkung |
|---|---|---|---|
| A1 | Alle | ☐ | OpenMensa-API loaded, Daten sichtbar |
| A2 | Alle | ☐ | Name + Preis angezeigt |
| A3 | Alle | ☐ | Bilder/Platzhalter für alle Gerichte |
| A4 | Anja, Dr. Julia | ☐ | 14 Allergene filterbar |
| A5 | Anja, Dr. Julia | ☐ | Allergen-Namen lesbar, keine Codes |
| A6 | Alle | ☐ | Zusatzstoffe filterbar |
| A7 | Alle | ☐ | Mensa-Geschlossen-Meldung funktioniert |
| A8 | Alle | ☐ | API-Fehler werden angezeigt |
| A9 | Alle | ☐ | Validierung: Fehlerhafte Daten gefiltert |
| A10 | Alle | ☐ | Desktop + Mobile funktionieren (Peter: Mobile-First) |
| A11 | Sarah | ☐ | WCAG 2.1 AA erfüllt, Screenreader-Test |
| A12 | Marco, Anja, Dr. Julia | ☐ | Allergie + Kategorie-Filter kombinierbar |
| A13 | Alle | ☐ | Filter zurücksetzen funktioniert |
| A14 | Anja, Dr. Julia | ☐ | Standardfilter lokal speichern funktioniert |
| A15 | Anja, Dr. Julia | ☐ | Gespeicherte Filter werden automatisch angewendet |

**Abgenommen von:** *(Name)*  
**Datum:** *(Datum)*  
**Unterschrift / Bestätigung:** *(Kommentar oder Unterschrift)*

---

## Personas-Überblick für dieses Feature

- **Marco**: Braucht schnelle Übersicht ohne Scroll-Überlastung
- **Anja**: Allergie-Filter ist **KRITISCH** — muss prominent + fehlerfrei sein
- **Tim**: Profitiert von Bildern + intuitiver UI (Sprachbarriere)
- **Sarah**: Muss barrierefrei (Screenreader, Kontrast, Keyboard) nutzbar sein
- **Dr. Julia**: Allergie-Filter ist **KRITISCH** (wie Anja); zuverlässige Daten essentiell
- **Peter**: Mobile-First erforderlich; keine Komplexität (intuitive Bedienung)

---

*Letzte Aktualisierung: 2026-06-14*
