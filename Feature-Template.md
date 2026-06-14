# Feature: <Name>

## Überblick

Kurze Beschreibung des Nutzens und des fachlichen Ziels des Features.

**Dokumentgrenze (fachlich):**
- Diese Seite beschreibt fachliche Anforderungen, Use Case und Abnahme.
- Technische Umsetzungsdetails sind im separaten Dokument [Tech-Design: <Name>](TechDesign-<Name>.md) festgehalten.

**Relevante Personas:**
- **<Persona 1>** (<Nutzen>)
- **<Persona 2>** (<Nutzen>)

---

## Use Case 3.0: <Use-Case-Name>

### Primärer Akteur
**Nutzer** (Personas: <Liste>)

### Sekundäre Akteure
- <System/API/Datenquelle>

### Vorbedingung
- App ist installiert und lauffähig
- Notwendige Daten sind verfügbar

### Hauptfluss (HF): <Ziel des Hauptflusses>
1. Nutzer öffnet das Feature
2. System lädt und zeigt die relevanten Daten
3. Nutzer interagiert mit der Ansicht
4. → **Hauptfluss endet erfolgreich**: Fachliches Ziel erreicht

### Alternate Flow 1A: <Name>

**Auslöser:** <Aktion oder Bedingung>

2a. <Reaktion System>
2b. <Ergebnis>
2c. → **Alternate Flow 1A endet erfolgreich**

### Exception E1: <Name>

**Auslöser:** <Fehlerzustand>

2a. System zeigt verständliche Fehlermeldung
2b. System bietet eine klare Folgeaktion an (z. B. neu laden)
2c. → **Exception E1 endet**

---

### Postcondition (Erfolg)
- ✅ <Ergebnis 1>
- ✅ <Ergebnis 2>

### Postcondition (Fehler)
- ✅ Nutzer sieht klare Fehlermeldung
- ✅ Nutzer kann reagieren

---

## Anforderungen (aus Use Case abgeleitet)

| # | Anforderung | Aus UC-Fluss | Priorität | Acceptance |
|---|---|---|---|---|
| **<K1>** | <Anforderungstext> | HF, Step X | **Muss/Soll** | <Prüfbares Kriterium> |
| **<K2>** | <Anforderungstext> | AF/Exception | **Muss/Soll** | <Prüfbares Kriterium> |

---

## Abnahme

| Anforderung | Personas | Erfüllt | Bemerkung |
|---|---|---|---|
| <K1> | <Liste> | ☐ | |
| <K2> | <Liste> | ☐ | |

**Abgenommen von:** *(Name)*
**Datum:** *(Datum)*
**Unterschrift / Bestätigung:** *(Kommentar oder Unterschrift)*

---

## Nicht enthalten

- ❌ <Bewusst aus dem Scope ausgeschlossen>
- ❌ <Nicht Teil des MVP>

---

## Offene Punkte

- <Offene Frage 1>
- <Offene Frage 2>

---

*Letzte Aktualisierung: YYYY-MM-DD*
