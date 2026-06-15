# Tech-Design: Mensaplan

> **Teaminternes Dokument** - technische Umsetzungsdetails zum Feature Mensaplan.

## Zweck

Dieses Dokument ergänzt die fachliche Seite [Feature: Mensaplan](Feature-Mensaplan.md) um technische Entscheidungen. Fachliche Anforderungen und Abnahme bleiben im Feature-Dokument.

## Architekturkontext

- Plattform: Flutter (eine Codebasis für Mobile und Desktop)
- Datenquelle: OpenMensa-API (Canteen ID 6)
- Speicherung von Standardfiltern: lokal auf dem Gerät

## Technische Leitlinien

- **Caching-Strategie:** Kein Caching; Mensadaten werden bei jeder Anfrage live von der OpenMensa-API abgerufen. Dies sichert, dass Benutzer immer die aktuellen Menus sehen. Lokal werden nur Benutzereinstellungen (Filter, Allergene) gecacht.
- API-Fehler: nutzerfreundliche Fehlermeldung plus manuelles Neu-Laden
- Wiederholungsversuche: begrenzt und ohne Blockierung der UI
- Datenvalidierung vor Anzeige: unvollständige oder ungültige Datensätze werden nicht gerendert
- Logging: technische Fehler werden lokal nachvollziehbar protokolliert

## Accessibility-Umsetzung (technisch)

- Semantische Struktur für Screenreader über Flutter-Accessibility-Mechanismen
- Tastaturbedienung und sichtbare Fokusindikatoren für interaktive Elemente
- Kontrastprüfung nach WCAG 2.1 AA
- Sinnvolle Alternativtexte für Bilder

## Datenmodell und Schnittstellen

- Eingangsformat: OpenMensa-JSON
- Pflichtfelder bei Anzeige: Gerichtname, Preis, Kategorie
- Optionale Felder: Bild-URL, Allergene, Zusatzstoffe

## Nicht enthalten

- ❌ Bestell- oder Zahlungsfunktion
- ❌ Geräteübergreifende Synchronisation gespeicherter Filter
- ❌ Push-Benachrichtigungen für neue Menüs

## Offene technische Entscheidungen

- Konkrete Retry-Politik bei API-Timeouts
- Einheitliches Format für interne Fehlerprotokolle

---

*Letzte Aktualisierung: 2026-06-15*
