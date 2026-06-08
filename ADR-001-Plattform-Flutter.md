# ADR-001: Flutter als Plattformstrategie

- **Status:** Accepted
- **Datum:** 2026-06-08
- **Kontext:** CampusFlow soll auf Mobile und Desktop laufen, bei begrenzter Semesterzeit.

## Entscheidungsfrage

Welche Technologie soll fuer eine gemeinsame Codebasis auf Android, iOS, Windows und macOS verwendet werden?

## Optionen

1. Flutter (Dart), eine gemeinsame Codebasis
2. Native Entwicklung je Plattform
3. Web-App als primaeres Ziel, Desktop nur ueber Browser

## Entscheidung

Wir verwenden **Flutter** mit gemeinsamer Codebasis fuer Mobile und Desktop.

## Trade-offs

**Vorteile:**

- Hoher Umsetzungsgrad mit kleinem Team
- Einheitliches UI-Verhalten ueber Plattformen
- Geringerer Wartungsaufwand als mehrere Native-Apps

**Nachteile:**

- Plattform-spezifische Details koennen Zusatzaufwand verursachen
- Performance-Tuning in Spezialfaellen aufwaendiger als nativ

## Konsequenzen

- Architektur und Komponenten werden Flutter-zentriert modelliert
- Build- und Test-Pipeline muss Multi-Plattform-Builds unterstuetzen
