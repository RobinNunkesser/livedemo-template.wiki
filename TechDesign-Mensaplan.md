# Tech-Design: Mensaplan

> **Teaminternes Dokument** - technische Umsetzungsdetails zum Feature Mensaplan.

## Zweck

Dieses Dokument ergänzt die fachliche Seite [Feature: Mensaplan](Feature-Mensaplan.md) um technische Entscheidungen. Fachliche Anforderungen und Abnahme bleiben im Feature-Dokument.

## Architekturkontext

- Plattform: Flutter (eine Codebasis für Mobile und Desktop)
- Datenquelle: OpenMensa-kompatible API des Studentenwerks Dresden (`https://api.studentenwerk-dresden.de/openmensa/v2`, Canteen ID 6)
- Speicherung von Standardfiltern: lokal auf dem Gerät

## Technische Leitlinien

- **Caching-Strategie:** Kein Caching; Mensadaten werden bei jeder Anfrage live von der OpenMensa-API abgerufen. Dies sichert, dass Benutzer immer die aktuellen Menus sehen. Lokal werden nur Benutzereinstellungen (Filter, Allergene) gecacht.
- API-Fehler: nutzerfreundliche Fehlermeldung plus manuelles Neu-Laden
- Wiederholungsversuche: begrenzt und ohne Blockierung der UI
- Datenvalidierung vor Anzeige: unvollständige oder ungültige Datensätze werden nicht gerendert
- Logging: technische Fehler werden lokal nachvollziehbar protokolliert

## Endpoint-Matrix und Aufrufreihenfolge (verbindlich)

- Basis-URL: `https://api.studentenwerk-dresden.de/openmensa/v2`
- Canteen ID: `6`
- Reihenfolge beim Laden des Mensaplans:
	1. `GET /canteens/6/days`
	2. Tag mit heutigem Datum (`yyyy-mm-dd`) suchen
	3. Falls kein Eintrag fuer heute vorhanden: Leerzustand anzeigen
	4. Falls `closed=true` fuer heute: Mensa-geschlossen-Zustand anzeigen
	5. Falls `closed=false`: `GET /canteens/6/days/{today}/meals`
	6. Antwort validieren, in internes Modell mappen, ungueltige Eintraege verwerfen
- Die Datei [livedemo-template-wiki/openmensa-requests.http](openmensa-requests.http) ist die Referenz fuer manuelle Endpoint-Checks.

## Mapping- und Validierungsregeln (verbindlich)

- Meal wird nur angezeigt, wenn folgende Felder vorhanden und gueltig sind:
	- `id` (nicht null)
	- `name` (nicht leer)
	- `category` (nicht leer)
	- `prices` mit mindestens einem belegten Preisfeld (`students` oder `employees` oder `pupils` oder `others`)
- Optionalfelder:
	- `image`: bei leer/ungueltig auf Platzhalterbild mappen
	- Allergene/Zusatzstoffe: falls vorhanden in lesbare Labels mappen; unbekannte Codes werden ignoriert
- Ungueltige Meals werden stillschweigend verworfen und intern geloggt.
- Filterlogik:
	- Allergie-/Zusatzstoff-Filter entfernen betroffene Gerichte aus der sichtbaren Liste (Ausblenden, kein Ausgrauen)
	- Kategorie-Filter arbeitet inklusiv auf den ausgewaehlten Kategorien
	- Kombinierte Filter verwenden AND-Logik

## Timeout-, Retry- und Fehlerpolitik (verbindlich)

- HTTP-Timeout pro Request: 5 Sekunden
- Retry bei Netzwerkfehler/Timeout/5xx: genau 1 automatischer Retry
- Kein Retry bei 4xx-Antworten
- Schlaegt auch der Retry fehl, wird der Fehlerzustand mit manueller Aktion "Neu laden" angezeigt.
- Logging-Mindestinhalt pro Fehlerfall:
	- Endpoint
	- HTTP-Status (falls vorhanden)
	- Fehlerklasse (timeout/network/http/parse)
	- Timestamp (ISO-8601)

## Teststrategie fuer Umsetzung (Pflicht)

- Repository-Unit-Tests (mit HTTP-Mock):
	- Erfolgsfall `days` + `meals`
	- `closed=true`-Fall
	- Timeout/5xx mit genau einem Retry
	- 4xx ohne Retry
	- Verwerfen ungueltiger Meal-Datensaetze
- Provider-Tests:
	- Laden -> Erfolg
	- Laden -> Fehlerzustand + Retry-Aktion
	- Filterlogik: Allergene ausblenden, Kategorien filtern, kombinierte AND-Logik
- Widget-Tests:
	- Fehlerzustand mit "Neu laden"
	- Leerzustand (kein Angebot)
	- Mensa-geschlossen-Hinweis

## Definition of Ready fuer Implementierungsagent

- Die Endpoint-Checks aus [livedemo-template-wiki/openmensa-requests.http](openmensa-requests.http) liefern fuer die Zielumgebung valide Antworten.
- Akzeptanzkriterien A1-A16 in [livedemo-template-wiki/Abnahmeübersicht.md](Abnahmeübersicht.md) sind als Testfaelle referenziert.
- Umsetzungsarbeit darf ohne weitere Rueckfragen gestartet werden.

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

- Aktuell keine offenen technischen Entscheidungen fuer Sprint 1.

---

*Letzte Aktualisierung: 2026-06-19*
