# ADR-004: State Management mit Riverpod und Schichtregeln

- **Status:** Accepted
- **Datum:** 2026-06-15
- **Kontext:** Fuer das Flutter-Projekt wird ein State-Management-Ansatz benoetigt, der testbar, skalierbar und mit klarer Schichtentrennung umsetzbar ist.

## Entscheidungsfrage

Welches State-Management wird genutzt, und welche verbindlichen Architekturregeln gelten fuer die Umsetzung?

## Optionen

1. Provider (einfach, aber weniger strikt in der Architekturfuehrung)
2. BLoC (leistungsfaehig, fuer den Projektumfang aktuell zu schwergewichtig)
3. Riverpod mit klaren Schichtregeln und testbarer Orchestrierung

## Entscheidung

Wir verwenden **Riverpod** als zentrales State Management und legen verbindliche Schichtregeln fest.

## Trade-offs

**Vorteile:**

- Hohe Testbarkeit ohne Bindung an `BuildContext`
- Gute Skalierbarkeit bei wachsender Feature-Anzahl
- Klare Trennung zwischen UI-Orchestrierung und Domaenenlogik

**Nachteile:**

- Mehr initiale Strukturdisziplin noetig als bei rein pragmatischen Loesungen
- Team muss Regeln konsistent in Reviews durchsetzen

## Konsequenzen

- Provider und StateNotifier orchestrieren nur und enthalten keine Infrastruktur-Logik.
- Provider greifen nicht direkt auf HTTP, SQLite oder Dateisystem zu; sie verwenden Use Cases und Repository-Interfaces.
- Business-Regeln liegen in Flutter-unabhaengigen Use-Case-Klassen.
- Pro Feature sind Unit-Tests fuer Use Cases, Provider-Tests mit Mock/Fake-Repositories und Widget-Tests ohne echte externe Zugriffe verbindlich.