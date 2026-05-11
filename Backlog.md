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

## Features

| Priorität | Feature | Use Case | Relevante Personas | Anforderung | Status | Issue |
|---|---|---|---|---|---|---|
| 1 | Mensaplan | UC 1.0: Tagesmenü einsehen und filtern | Marco (Überblick), Anja (Allergie-Filter ⭐), Tim (Bilder), Sarah (A11y) | [Feature: Mensaplan](Feature-Mensaplan) | 🔲 Offen | [#1](https://github.com/RobinNunkesser/livedemo-template/issues/1) |
| 2 | Stundenplan | UC 2.0: *(noch nicht ausgearbeitet)* | Marco, Tim | – | 🔲 Offen | – |
| 3 | Übungsaufgaben | UC 3.0: *(noch nicht ausgearbeitet)* | Alle | – | 🔲 Offen | – |
| 4 | Dozentenliste | UC 4.0: *(noch nicht ausgearbeitet)* | Tim (Kontakte), Marco (Schnelle Info) | – | 🔲 Offen | – |

---

## Personas

Siehe [Personas-Dokumentation](Personas.md) für Details:

| Persona | Profil | Kritische Features | Tech-Affinität |
|---|---|---|---|
| **Marco** | BA 4. Sem, Organisiert, plant täglich | Mensaplan, Stundenplan (schnell) | Hoch |
| **Anja** | MA 2. Sem, Allergien/Intoleranzen | Mensaplan + Allergie-Filter ⭐ | Mittel |
| **Tim** | BA (Austausch), neu, braucht Orientierung | Alle (intuitive UI, Bilder, Englisch) | Hoch |
| **Sarah** | BA 3. Sem, Screenreader-Nutzerin | Alle (barrierefrei WCAG 2.1 AA) | Hoch |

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
