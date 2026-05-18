# Tech-Design: Mensaplan

> **Teaminternes Dokument** - technische Umsetzungsdetails zum Feature Mensaplan.

## Zweck

Dieses Dokument ergaenzt die fachliche Seite [Feature: Mensaplan](Feature-Mensaplan.md) um technische Entscheidungen. Fachliche Anforderungen und Abnahme bleiben im Feature-Dokument.

## Architekturkontext

- Plattform: Flutter (eine Codebasis fuer Mobile und Desktop)
- Datenquelle: OpenMensa-API (Canteen ID 6)
- Speicherung von Standardfiltern: lokal auf dem Geraet

## Technische Leitlinien

- API-Fehler: nutzerfreundliche Fehlermeldung plus manuelles Neu-Laden
- Wiederholungsversuche: begrenzt und ohne Blockierung der UI
- Datenvalidierung vor Anzeige: unvollstaendige oder ungueltige Datensaetze werden nicht gerendert
- Logging: technische Fehler werden lokal nachvollziehbar protokolliert

## Accessibility-Umsetzung (technisch)

- Semantische Struktur fuer Screenreader ueber Flutter-Accessibility-Mechanismen
- Tastaturbedienung und sichtbare Fokusindikatoren fuer interaktive Elemente
- Kontrastpruefung nach WCAG 2.1 AA
- Sinnvolle Alternativtexte fuer Bilder

## Offene technische Entscheidungen

- Caching-Strategie fuer Mensadaten (live vs. kurzzeitiger Cache)
- Konkrete Retry-Politik bei API-Timeouts
- Einheitliches Format fuer interne Fehlerprotokolle
