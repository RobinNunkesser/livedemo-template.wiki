# TechDesign-Stundenplan

## Technische Leitlinien

- **Plattform:** Flutter (Cross-Plattform, mobile first)
- **Architektur:**
  - Trennung von UI, Logik und Datenzugriff (MVC-Variante, wie in Flutter üblich)
  - State Management erfolgt zentral mit Riverpod (siehe Architekturentscheidung)
  - Ziel: Klare Trennung von Präsentation (Widgets), Steuerung (Provider/StateNotifier) und Daten (Model)
- **Datenhaltung (Phase 1):** CSV- oder JSON-Datei lokal gebündelt mit der App
- **Datenhaltung (Phase 2, später):** Remote-Quelle mit lokalem Fallback möglich
- **Datenmodell:** Einträge enthalten:
  - Kursname, Zeit, Wochentag, Raum, Dozent (Pflichtfelder)
  - Rhythmus: wöchentlich (Standard) oder 14-täglich (mit Angabe: gerade/ungerade Kalenderwochen, gKW/uKW)
  - ggf. weitere Zusatzinfos
- **Datenzugriff:**
  - Beim App-Start wird die Datei aus dem App-Bundle gelesen und in ein internes Modell überführt
  - Später: Remote-Quelle mit Download und lokalem Caching möglich
- **Validierung:** Struktur und Pflichtfelder werden beim Import geprüft
- **Erweiterbarkeit:** Später Anbindung an API (z.B. Stundenplan-Backend) möglich

## Offene Punkte

- Mechanismus zur Verarbeitung von 14-tägigen Kursen (Berechnung gerade/ungerade Wochen)
- Fehlerbehandlung bei fehlerhaften oder fehlenden Daten
- Datenschutz/DSGVO bei personenbezogenen Daten
- Migration zu Remote-Quelle (Phase 2): Aktualisierungsmechanismus und Fallback-Logik

---

**Beispiel für CSV:**

```
Kursname,Wochentag,Uhrzeit,Raum,Dozent,Rhythmus,Wochen
Mathe 1,Montag,08:00-09:30,Raum 101,Dr. Müller,wöchentlich,
Programmieren,Dienstag,10:00-11:30,Raum 202,Prof. Schmidt,14-täglich,gKW
Englisch,Mittwoch,14:00-15:30,Raum 303,Prof. Jones,14-täglich,uKW
```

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

*Letzte Aktualisierung: 18.05.2026*