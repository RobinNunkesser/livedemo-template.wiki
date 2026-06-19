# Tech-Design: Stundenplan

> **Teaminternes Dokument** - technische Umsetzungsdetails zum Feature Stundenplan.

## Zweck

Dieses Dokument ergänzt die fachliche Seite [Feature: Stundenplan](Feature-Stundenplan.md) um technische Entscheidungen.

## Architekturkontext

- Plattform: Flutter (Cross-Plattform, mobile first)
- State Management: Riverpod
- Datenquelle (Phase 1): lokale Daten (JSON/Quellcode)
- Datenquelle (Phase 2): Remote-Quelle mit lokalem Fallback

## Technische Leitlinien

- **Architektur:**
  - Trennung von UI, Logik und Datenzugriff (MVC-Variante, wie in Flutter üblich)
  - State Management erfolgt zentral mit Riverpod (siehe Architekturentscheidung)
  - Ziel: Klare Trennung von Präsentation (Widgets), Steuerung (Provider/StateNotifier) und Daten (Model)
- **Datenhaltung (Phase 1):** Manuelle Liste im Quellcode oder JSON-Datei, lokal gebündelt mit der App
- **Seed-Daten in Sprint 1:** Fuer die erste Implementierung werden bewusst erfundene Seed-Daten verwendet; produktive Echtdaten sind nicht Voraussetzung fuer Sprint 1.
- **Datenhaltung (Phase 2, später):** Remote-Quelle mit lokalem Fallback möglich
- **Datenmodell:** Einträge enthalten:
  - Kursname, Zeit, Wochentag, Raum, Dozent (Pflichtfelder)
  - Rhythmus: wöchentlich (Standard) oder 14-täglich (mit Angabe: gerade/ungerade Kalenderwochen, gKW/uKW)
  - ggf. weitere Zusatzinfos
- **14-tägige Kurse (dynamische Berechnung):** Kurse mit Rhythmus "14-täglich" werden basierend auf gerade/ungerade Kalenderwochen berechnet:
  - Kalenderwochen sind standardmäßig ISO 8601 (Woche 1 = erste Woche mit Donnerstag im neuen Jahr)
  - **gKW (gerade Kalenderwochen):** Kurse in KW 2, 4, 6, 8, ...
  - **uKW (ungerade Kalenderwochen):** Kurse in KW 1, 3, 5, 7, ...
  - Semesterstart/-ende: Wird in den Kursdaten optional als Feldsätze dokumentiert; die App filtert nicht aktiv nach Semestergrenzen, sondern zeigt alle relevanten Wochen der 14-tägigen Kurse an.
- **Datenzugriff:**
  - Beim App-Start wird die Datei aus dem App-Bundle gelesen und in ein internes Modell überführt
  - Später: Remote-Quelle mit Download und lokalem Caching möglich
- **Validierung:** Struktur und Pflichtfelder werden beim Import geprüft
- **Erweiterbarkeit:** Später Anbindung an API (z.B. Stundenplan-Backend) möglich

## Datenmodell und Schnittstellen

- Importformat: JSON aus App-Bundle
- Pflichtfelder: Kursname, Zeit, Wochentag, Raum, Dozent
- Rhythmusfeld: wöchentlich oder 14-tägig (gKW/uKW)
- Schnittstelle intern: Provider liefert gefilterte Kurslisten für Tages- und Wochenansicht

## Offene Punkte

- Datenschutz/DSGVO bei personenbezogenen Daten
- Migration zu Remote-Quelle (Phase 2): Aktualisierungsmechanismus und Fallback-Logik

## Fehlerverhalten fuer statische Daten

- Bei fehlerhaften oder fehlenden statischen Stundenplan-Daten (JSON/App-Bundle) wird der Import hart mit Exception beendet.
- Grund: Die Daten sind Teil des ausgelieferten Artefakts; fehlerhafte Daten gelten als Build-/Release-Fehler und sollen frueh sichtbar scheitern.

## Nicht enthalten

- ❌ Live-Synchronisation mit Hochschulsystemen im MVP
- ❌ Push-Erinnerungen vor Vorlesungen
- ❌ Automatische Raumänderungs-Benachrichtigungen

---

**Beispiel für JSON:**

```json
[
  {
    "kurs": "Mathe 1",
    "wochentag": "Montag",
    "zeit": "08:00-09:30",
    "raum": "Raum 101",
    "dozent": "Dr. Müller",
    "rhythmus": "wöchentlich",
    "wochen": null
  },
  {
    "kurs": "Programmieren",
    "wochentag": "Dienstag",
    "zeit": "10:00-11:30",
    "raum": "Raum 202",
    "dozent": "Prof. Schmidt",
    "rhythmus": "14-täglich",
    "wochen": "gKW"
  },
  {
    "kurs": "Englisch",
    "wochentag": "Mittwoch",
    "zeit": "14:00-15:30",
    "raum": "Raum 303",
    "dozent": "Prof. Jones",
    "rhythmus": "14-täglich",
    "wochen": "uKW"
  }
]
```

---

*Letzte Aktualisierung: 2026-06-15*