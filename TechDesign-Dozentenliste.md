# Tech-Design: Dozentenliste

> **Teaminternes Dokument** - technische Umsetzungsdetails zum Feature Dozentenliste.

## Zweck

Dieses Dokument ergänzt die fachliche Seite [Feature: Dozentenliste](Feature-Dozentenliste.md) um technische Entscheidungen.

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
- **Datenhaltung (Phase 1):** Dozentenliste wird lokal gebündelt mit der App (manuelle Liste im Quellcode oder JSON)
- **Datenhaltung (Phase 2, später):** Remote-Quelle (LDAP, Hochschul-API) mit lokalem Fallback möglich
- **Datenmodell:** Einträge enthalten:
  - Name, Titel (Prof./Dr./Assistant), Fachbereich, E-Mail
  - Optional: Bürostandort, Sprechstunden, Telefon, Fachgebiete, zugeordnete Kurse
- **Bildmaterial:** Kein Bildmaterial (Profile Pictures) in MVP; Kontakt erfolgt ausschließlich über E-Mail und Sprechstunden.
- **Sprechstunden-Verwaltung:** Statisch gepflegt im JSON/Quellcode (z.B. "Mo 10-12, Mi 14-16"). Keine dynamische Abfrage oder Buchungssystem im MVP.
- **Datenzugriff:**
  - Beim App-Start wird die Datei aus dem App-Bundle gelesen und in ein internes Modell überführt
  - Live-Suche und Filterung erfolgt in-Memory
  - Später: Remote-Quelle mit Download und lokalem Caching möglich
- **Validierung:** Struktur und Pflichtfelder (Name, E-Mail) werden bei Import geprüft
- **Suche & Filterung:**
  - Suche: Case-insensitive, nach Name (Vor- und Nachname)
  - Filter: Nach Fachbereich oder zugeordneten Kursen

## Datenmodell und Schnittstellen

- Importformat: JSON aus App-Bundle
- Pflichtfelder: Name, E-Mail, Fachbereich
- Optionale Felder: Telefon, Buero, Sprechstunden, Kurse
- Schnittstelle intern: Such- und Filterfunktionen arbeiten auf in-Memory-Listen

## Offene Punkte

- LDAP-Integration für Phase 2 planen
- Adressdaten und Kartenverlinkung (Google Maps API?) — optional für Phase 1 oder Phase 2 unterscheiden
- Fehlerbehandlung bei fehlerhaften oder fehlenden Daten
- Migration zu Remote-Quelle (Phase 2): Aktualisierungsmechanismus und Sync-Logik

## Nicht enthalten

- ❌ Vollständige LDAP-/Hochschul-Integration im MVP (Phase 2)
- ❌ Bildmaterial / Profile Pictures für Dozenten im MVP
- ❌ Dynamische Sprechstunden-Abfrage oder Buchungssystem im MVP (statisch gepflegt)
- ❌ In-App-Chat oder Ticketing mit Dozierenden
- ❌ Automatische Übersetzung von Kontaktinformationen
- ❌ Google Maps / Kartenverlinkung für Büros (Phase 2 oder optional)

---

## Datenmodell-Beispiel

**JSON-Format:**

```json
[
  {
    "id": "prof_schmidt_001",
    "name": "Prof. Dr. Schmidt",
    "titel": "Prof.",
    "grad": "Dr.",
    "fachbereich": "Informatik",
    "email": "schmidt@uni.de",
    "telefon": "+49 123 456789",
    "buero": "Raum 201, Geb. A",
    "sprechstunden": "Mo 10-12, Mi 14-16",
    "kurse": ["Programmieren 1", "Algorithms"],
    "fachgebiete": ["Softwareentwicklung", "Algorithmen"]
  },
  {
    "id": "dr_mueller_001",
    "name": "Dr. Müller",
    "titel": "Dr.",
    "grad": null,
    "fachbereich": "Mathematik",
    "email": "mueller@uni.de",
    "telefon": "+49 123 987654",
    "buero": "Raum 305, Geb. B",
    "sprechstunden": "Di 09-11, Do 13-15",
    "kurse": ["Mathe 1", "Mathe 2"],
    "fachgebiete": ["Analysis", "Lineare Algebra"]
  }
]
```

---

*Letzte Aktualisierung: 2026-06-15*