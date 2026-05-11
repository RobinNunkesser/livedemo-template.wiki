# Personas – CampusFlow Nutzertypen

## Hintergrund

Diese Personas repräsentieren die typischen Studierenden-Typen an der Hochschule. Sie dienen als Bezugsrahmen für alle Feature-Anforderungen und Designentscheidungen. Jedes Feature wird gegen diese Personas validiert.

---

## Persona 1: Marco – Der Studienplaner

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

## Persona-Übersicht (Tabellarisch)

| Persona | Studium | Diät | Tech-Affinität | **Kritische Features** | **Anforderungen** |
|---|---|---|---|---|---|
| **Marco** | BA, 4. Sem | Standard | Hoch | Mensaplan, Stundenplan | Schnell, responsive, Wochenübersicht |
| **Anja** | MA, 2. Sem | Allergien | Mittel | Mensaplan (Allergie-Filter) | Klare Allergene, Filterung, Zuverlässigkeit |
| **Tim** | BA (Austausch) | Standard | Hoch | Alle (Orientierung) | Intuitiv, Bilder, Kontakte, Englisch |
| **Sarah** | BA, 3. Sem | Standard | Hoch | Alle (Accessibility) | WCAG AA, Screenreader, Keyboard Nav |

---

## Validierungs-Fragen bei neuen Features

Wenn ein neues Feature geplant wird, durchlauft folgende Checkliste für jede Persona:

- ✅ Braucht diese Persona das Feature?
- ✅ Gibt es Persona-spezifische Anforderungen (z.B. Allergie-Filter für Anja)?
- ✅ Kann die Persona das Feature barrierefrei nutzen (Sarah)?
- ✅ Ist die UI für die Tech-Affinität geeignet?
- ✅ Funktioniert es auf Smartphone/Desktop?

Wenn **keine Persona** ein Feature braucht → aus Scope raus oder explizit als "nice-to-have" markiert.
