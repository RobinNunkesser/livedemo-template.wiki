# Backlog

## Hinweis

Dieses Backlog ist das primäre Planungsdokument für Kunde und Team. Es enthält alle geplanten Features mit Use Cases 3.0, Personas und Status. 

**Anforderungsstruktur:**
- **Personas** definieren Nutzertypen und deren Bedarf (siehe [Personas](Personas.md))
- **Use Cases 3.0** beschreiben Geschäftsprozesse: Hauptfluss, Alternate Flows, Exceptions, Preconditions
- **Story Maps** zeigen, wie ein Use Case optional in kleinere User Stories für Sprint-Planung aufgebrochen werden kann
- Detaillierte Anforderungen befinden sich in den verlinkten Feature-Seiten

Kommentare, Rückfragen und Feedback bitte direkt auf der jeweiligen Feature-Seite oder als Kommentar im zugehörigen GitHub Issue hinterlassen.

---

## Umsetzung nach Mid-Fi-Abnahme

Der Mid-Fi-Prototyp ist abgenommen. Die konkrete Umsetzungsplanung für den Start liegt hier:

- [Sprint 1 Plan](Sprint-1-Plan.md)

---

## Features

| Priorität | Feature | Use Case | Relevante Personas | Anforderung | Status | Issue |
|---|---|---|---|---|---|---|
| 1 | Mensaplan | UC 1.0: Tagesmenü einsehen, filtern und Standardfilter speichern (lokal) | Marco (Überblick), Anja (Allergie-Filter ⭐), Tim (Bilder), Sarah (A11y), Dr. Julia (Diät-Filter ⭐), Peter (Mobile) | [Feature: Mensaplan](Feature-Mensaplan.md) | 🔲 Offen | [#1](https://github.com/RobinNunkesser/livedemo-template/issues/1) |
| 2 | Stundenplan | UC 2.0: Tages- und Wochenübersicht, Kursdetails, Filter | Marco, Tim | [Feature: Stundenplan](Feature-Stundenplan.md) | 🔲 Offen | – |
| 3 | Übungsaufgaben | UC 3.0: Aufgabenliste, Deadline-Tracking, Kurs-Filter | Marco, Anja, Tim, Sarah | [Feature: Übungsaufgaben](Feature-Übungsaufgaben.md) | 🔲 Offen | – |
| 4 | Dozentenliste | UC 4.0: Dozenten durchsuchen, Kontaktinfos, E-Mail-Kontakt | Tim (Kontakte), Marco (Schnelle Info), Anja, Sarah | [Feature: Dozentenliste](Feature-Dozentenliste.md) | 🔲 Offen | – |

---

## Personas

Siehe [Personas-Dokumentation](Personas.md) für Details:

| Persona | Rolle | Kritische Features | Tech-Affinität |
|---|---|---|---|
| **Marco** | BA-Student | Mensaplan, Stundenplan (schnell) | Hoch |
| **Anja** | MA-Studentin | Mensaplan + Allergie-Filter ⭐ | Mittel |
| **Tim** | BA-Student (Austausch) | Alle (intuitive UI, Bilder, Englisch) | Hoch |
| **Sarah** | BA-Studentin | Alle (barrierefrei WCAG 2.1 AA) | Hoch |
| **Dr. Julia** | Wissenschaftliche Mitarbeiterin | Mensaplan (Allergie/Diät-Filter ⭐) | Mittel-Hoch |
| **Peter** | Verwaltungsmitarbeiter | Mensaplan (Mobile-First) | Mittel |

---

## Validierungs-Fragen bei neuen Features

Beim Ausarbeiten eines neuen Features durchlaufen:

- ✅ Welche Personas brauchen dieses Feature?
- ✅ Gibt es Persona-spezifische Anforderungen (z.B. Allergie-Filter für Anja)?
- ✅ Können alle Personas es barrierefrei nutzen (besonders Sarah)?
- ✅ Funktioniert es auf Smartphone und Desktop?
- ✅ Ist die Komplexität angemessen (Use Case + Story Map für Sprint-Planung)?

---

## Statuslegende

| Symbol | Bedeutung |
|---|---|
| 🔲 Offen | Noch nicht begonnen |
| 🔄 In Umsetzung | Wird aktuell entwickelt |
| 👁️ In Abnahme | Fertig, wartet auf Kundenabnahme |
| ✅ Abgenommen | Formal abgenommen |
