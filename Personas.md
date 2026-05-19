# Personas – CampusFlow Nutzertypen

## Hintergrund

Diese Personas repräsentieren primär typische Studierenden-Typen und ergänzend Beschäftigte an der Hochschule. Sie dienen als Bezugsrahmen für Feature-Anforderungen und Designentscheidungen. Im MVP liegt der Fokus auf Studierenden; Beschäftigten-Personas sind vorrangig für den Mensaplan relevant.

---

## Persona 1: Marco – Der Studienplaner

![Avatar Marco](assets/personas/Gemini_Generated_Image_2ibzjl2ibzjl2ibz.png)

**Profil**
- Studienphase: Bachelor, 4. Semester
- Alter: 21
- Typ: Organisiert, plant Tagesablauf effizient
- Tech-Affinität: Hoch
- Besonderheiten: Keine Diät-Restriktionen, nutzt Smartphone und Desktop parallel

**Motivation & Ziele**
- „Ich möchte meinen Tag strukturieren und Pausen optimal nutzen"
- Zwischen Vorlesungen schnell wissen: Was gibt's zu essen? Wo ist der nächste Kurs?
- Plant nicht ad hoc – braucht Übersicht über die ganze Woche

**Typische Nutzungsszenarien**
- Morgens: Stundenplan + Mensaplan überflug (Desktop, 5 Min)
- Zwischen Kursen: Schneller Check auf Smartphone „Wann bin ich fertig?" + „Mensa offen?"
- Abends: Planing der nächsten Woche mit Lehrveranstaltungen

**Schmerzbereiche**
- Will **schnell** Informationen → keine tiefe Navigation
- Überlappende Informationen ermüdend (überall einzeln nachschauen müssen)

**Anforderungs-Implikationen**
- Features müssen auf Smartphone schnell laden
- Zusammengefasste Übersichten bevorzugt (Wochensicht, nicht nur Tagesview)
- Filterungen sollten optional sein, Default sollte sinnvoll sein

---

## Persona 2: Anja – Die Allergikerin

![Avatar Anja](assets/personas/Gemini_Generated_Image_4tx3jj4tx3jj4tx3.png)

**Profil**
- Studienphase: Master, 2. Semester
- Alter: 24
- Typ: Gesundheitsbewusst, achtet auf Ernährung
- Tech-Affinität: Mittel
- Besonderheiten: Multiple Lebensmittel-Allergien (Nüsse, Gluten), auch Intoleranzen

**Motivation & Ziele**
- „Ich muss schnell herausfinden, ob ich etwas essen kann, ohne nachzufragen oder Codes nachschlagen zu müssen"
- Sichere Speisen finden → Vertrauen in Datenqualität ist wichtig
- Will nicht jedes Gericht einzeln dekodieren

**Typische Nutzungsszenarien**
- Kommt in die Mensa, öffnet App: filtert sofort auf Allergene
- Braucht **lesbare Bezeichnungen** der Allergene, nicht „Codes wie EX1, EX14"
- Speichert häufige Allergie-Kombinationen (wenn möglich)

**Schmerzbereiche**
- Unklare Kennzeichnungen sind stressig + gefährlich
- Will verlässliche, aktuelle Daten
- Zu viele Filter verwirren sie

**Anforderungs-Implikationen**
- Allergen-Filter ist **KRITISCH** und muss prominent sein
- Klare, lesbare Beschreibungen (EU-VO 1169/2011 Allergen-Namen, nicht Codes)
- Optional später: Favoriten-Allergiene speichern
- Zuverlässige Datenquellen (nicht aus Nutzer-Input)

---

## Persona 3: Tim – Der Austauschstudent

![Avatar Tim](assets/personas/Gemini_Generated_Image_6r9dmd6r9dmd6r9d.png)

**Profil**
- Studienphase: Bachelor, Gaststudent für 1 Semester
- Alter: 22
- Typ: Neugierig, möchte schnell ins Studium integrieren
- Tech-Affinität: Hoch
- Besonderheiten: Erste Woche an der Uni, Deutsch auf B1-Niveau, eigene Sprache Englisch

**Motivation & Ziele**
- „Ich muss mich schnell zurechtfinden: Wo sind die Kurse? Wann und wo essen wir?"
- Möchte mit Kommilitonen abhängen → braucht Ort/Zeit-Infos
- Will Hochschule kennenlernen (Mensa, Campus, Personen)

**Typische Nutzungsszenarien**
- Ankunft: Stundenplan einsehen, Ortsangaben checken
- Erste Mensa-Besuche: Speisen verstehen, Preise sehen
- Sucht Dozenten/Assistenten um Fragen zu stellen

**Schmerzbereiche**
- Sprachbarriere: deutsche Gerichtsnamen sind oft unklar
- Kulturrelle Besonderheiten (z.B. Veganes Angebot) vs. Herkunftsland
- Fühlt sich überfordert von Komplexität

**Anforderungs-Implikationen**
- UI sollte intuitiv sein, wenige Texte
- Bilder von Speisen helfen der Verständigung
- Optional später: Englische Übersetzungen für Gerichtsnamen
- Kontaktinfo zu Ansprechpersonen (Tutor, Koordinator) sollte leicht zu finden sein

---

## Persona 4: Sarah – Die Effiziente mit Accessibility-Fokus

![Avatar Sarah](assets/personas/Gemini_Generated_Image_1lbxu01lbxu01lbx.png)

**Profil**
- Studienphase: Bachelor, 3. Semester
- Alter: 20
- Typ: Effizient, nutzt Assistive Technologies
- Tech-Affinität: Hoch
- Besonderheiten: Nutzt Screenreader, braucht hohe Kontraste, Keyboard Navigation

**Motivation & Ziele**
- „Ich möchte dieselben Informationen genauso schnell abrufen wie sehende Kommilitonen"
- Barrierefreier Zugang sollte Standard sein, nicht Spezialfall

**Typische Nutzungsszenarien**
- Screenreader-Nutzung bei Mensaplan: Speisenliste vorlesen lassen
- Keyboard-Navigation für Stundenplan-Filter
- App sollte mit Standard-Screenreadern kompatibel sein

**Schmerzbereiche**
- Viele Apps ignorieren Accessibility Anforderungen
- Bilder ohne Alt-Text sind nutzlos
- Kontraste oft zu schwach

**Anforderungs-Implikationen**
- WCAG 2.1 AA Compliance (Level AA minimum)
- Alle Bilder mit aussagekräftigen Alt-Texten
- Hohe Kontraste im Design
- Keyboard Navigation für alle Funktionen
- Semantic HTML / Proper ARIA Labels

---

## Persona 5: Dr. Julia – Die Wissenschaftliche Mitarbeiterin

![Avatar Dr. Julia](assets/personas/Gemini_Generated_Image_bjsp60bjsp60bjsp.png)

**Profil**
- Position: Postdoc / Wissenschaftliche Mitarbeiterin
- Alter: 28
- Typ: Fokussiert, plant Mittagspause zwischen Meetings
- Tech-Affinität: Mittel-Hoch
- Besonderheiten: Büro auf dem Campus, flexible Pausen, manchmal Allergien / Diät-Einschränkungen

**Motivation & Ziele**
- „Ich brauche schnell zu wissen, ob ich in die Mensa gehen soll oder etwas mitbringen muss"
- Zwischen Meetings/Forschung schnelle Pausen-Planung
- Will sich nicht mit Mensa-Codes auseinandersetzen müssen

**Typische Nutzungsszenarien**
- Morgens: Überblick über den Tag (z.B. „Wann hab ich Zeit für Pause?")
- Mittags: Schneller Check auf Smartphone „Was gibt's heute? Passt das zu meiner Diät?"
- Bei Meetings mit Studierenden: Gemeinsam Mensa-Zeit planen

**Schmerzbereiche**
- Zeitdruck: Kan von der Vorlesung direkt zur Mensa nicht (anderer Campus-Bereich)
- Allergien wie Anja, aber auch: vegetarisch/vegan aus Gewissens-Gründen
- Menü-Code-Dekodieren in der Warteschlange ist unpraktisch

**Anforderungs-Implikationen**
- Allergen-Filter wichtig (wie bei Anja)
- Kategorie-Filter für Ernährungspräferenzen (vegan/vegetarisch)
- Zuverlässige Datenqualität (Julia verlässt sich drauf)
- Optional später: Integration mit Outlook-Kalender (Mittagspausen blocken)

---

## Persona 6: Peter – Der Verwaltungsmitarbeiter

![Avatar Peter](assets/personas/peter.svg)

**Profil**
- Position: Verwaltungsmitarbeiter (Sekretariat, Lehrorganisation, IT-Support)
- Alter: 32
- Typ: Pragmatisch, nutzt viele Tools parallel
- Tech-Affinität: Mittel
- Besonderheiten: Nicht viel Zeit, nutzt hauptsächlich Desktop-Browser im Büro

**Motivation & Ziele**
- „Ich will schnell entscheiden: Gehe ich rein oder mache ich mir was mit?"
- Wenig Zeit, will keine Umschweife
- Vertraut auf zuverlässige Daten (wie Hochschul-Intranet)

**Typische Nutzungsszenarien**
- Mittags aus dem Büro raus: Quick-Check auf dem Smartphone „Was gibt's?"
- Manchmal auch: Gast-Besuch oder Meetings über Mittagszeit planen → Mensa für Gäste checken

**Schmerzbereiche**
- Will nicht mit Codes oder Filtern kämpfen
- Vertraut nur auf „echte" Datenquellen (daher OpenMensa-API gut!)
- Nutzt eher Smartphone/Mobile, weniger Desktop

**Anforderungs-Implikationen**
- Mobile-First Design kritisch
- Keine Lernkurve gewünscht (intuitive Bedienung)
- Zuverlässige Datenquellen wichtig (transparente API-Herkunft gut)
- Optional später: Export-Funktion (für Meetings/Gäste-Planung)

---

## Persona-Übersicht (Tabellarisch)

| Persona | Rolle | Typ | Tech-Affinität | **Kritische Features** | **Anforderungen** |
|---|---|---|---|---|---|
| **Marco** | BA-Student, 4. Sem | Organisiert | Hoch | Mensaplan, Stundenplan | Schnell, responsive, Wochenübersicht |
| **Anja** | MA-Studentin, 2. Sem | Allergikerin | Mittel | Mensaplan (Allergie-Filter) | Klare Allergene, Filterung, Zuverlässigkeit |
| **Tim** | BA-Student (Austausch) | Neu, Orientierung | Hoch | Alle (Orientierung) | Intuitiv, Bilder, Kontakte, Englisch |
| **Sarah** | BA-Studentin, 3. Sem | Accessibility-Fokus | Hoch | Alle (Accessibility) | WCAG AA, Screenreader, Keyboard Nav |
| **Dr. Julia** | Postdoc / Wiss. Mitarbeiterin | Fokussiert | Mittel-Hoch | Mensaplan (Allergie/Diät) | Schnell, Filter, Zuverlässigkeit, später: Kalender-Integration |
| **Peter** | Verwaltungsmitarbeiter | Pragmatisch | Mittel | Mensaplan | Mobile-First, intuitiv, Zuverlässigkeit, keine Lernkurve |

---

## Validierungs-Fragen bei neuen Features

Wenn ein neues Feature geplant wird, durchlauft folgende Checkliste für jede Persona:

- ✅ Braucht diese Persona das Feature?
- ✅ Gibt es Persona-spezifische Anforderungen (z.B. Allergie-Filter für Anja)?
- ✅ Kann die Persona das Feature barrierefrei nutzen (Sarah)?
- ✅ Ist die UI für die Tech-Affinität geeignet?
- ✅ Funktioniert es auf Smartphone/Desktop?

Wenn **keine Persona** ein Feature braucht → aus Scope raus oder explizit als "nice-to-have" markiert.
