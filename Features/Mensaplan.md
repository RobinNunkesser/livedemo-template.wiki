# Feature: Mensaplan

## User Story

**Als** Studierende/r  
**möchte ich** den Mensaplan für den heutigen Tag sehen,  
**damit ich** schnell entscheiden kann, was ich in der Mensa essen möchte.

**Akzeptanzkriterien (aus Kundensicht):**
- Ich sehe die Speisen des heutigen Tages mit Name und Preis
- Ich kann nach Allergenen und Zusatzstoffen filtern, ohne Codes nachschlagen zu müssen
- Gibt es heute kein Angebot (Mensa geschlossen), erhalte ich eine klare Meldung
- Die Funktion ist auf meinem Smartphone genauso nutzbar wie am Desktop

## Anforderungen

| # | Anforderung | Priorität |
|---|---|---|
| A1 | Speisen des heutigen Tages werden angezeigt (Datenquelle: OpenMensa-API, Canteen ID 6) | Muss |
| A2 | Je Gericht werden mindestens Gerichtname und Preis angezeigt | Muss |
| A3 | Ist ein Bild zum Gericht verfügbar, wird es angezeigt; fehlt ein Bild, wird ein Platzhalter verwendet | Soll |
| A4 | Gerichte können nach Allergenen (EU-VO 1169/2011, 14 Hauptallergene) und Zusatzstoffen (EU-VO 1333/2008 / ZZulV) gefiltert werden | Muss |
| A5 | Filterbezeichnungen sind für Nutzende lesbar (keine rohen Codes) | Muss |
| A6 | Ist die Mensa an dem Tag geschlossen, wird eine entsprechende Meldung angezeigt | Muss |
| A7 | Ist die API nicht erreichbar, wird eine Fehlermeldung angezeigt | Muss |
| A8 | Funktion läuft auf Desktop und Mobilgerät | Muss |

## Nicht enthalten

- Wochenvorschau
- Gespeicherte Filtereinstellungen
- Anzeige von Allergenen / Zusatzstoffen direkt beim Gericht (nur Filter)

## Umsetzung

→ [GitHub Issue #1](https://github.com/RobinNunkesser/livedemo-template/issues/1)

---

## Abnahme

| Anforderung | Erfüllt | Bemerkung |
|---|---|---|
| A1 | ☐ | |
| A2 | ☐ | |
| A3 | ☐ | |
| A4 | ☐ | |
| A5 | ☐ | |
| A6 | ☐ | |
| A7 | ☐ | |
| A8 | ☐ | |

**Abgenommen von:** *(Name)*  
**Datum:** *(Datum)*  
**Unterschrift / Bestätigung:** *(Kommentar oder Unterschrift)*
