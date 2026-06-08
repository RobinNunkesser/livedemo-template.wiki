# Architekturentscheidung: State Management mit Riverpod

## Kontext
Für das Flutter-Projekt wird ein State-Management-Ansatz benötigt, der sowohl für einfache als auch für wachsende Komplexität geeignet ist, testbar bleibt und von der Community aktiv gepflegt wird.

## Entscheidung
Wir verwenden Riverpod als zentrales State-Management-Framework für alle Features und Module.

## Begründung
- **Testbarkeit:** Riverpod ist unabhängig vom BuildContext und erleichtert Unit- und Widget-Tests.
- **Skalierbarkeit:** Auch bei wachsender App-Komplexität bleibt die Struktur übersichtlich.
- **Typisierung:** Bessere Typunterstützung und Fehlererkennung zur Entwicklungszeit.
- **Community & Wartung:** Riverpod ist weit verbreitet, aktiv gepflegt und zukunftssicher.
- **Flexibilität:** Unterstützt verschiedene Patterns (Provider, StateNotifier, Async, etc.)

## Alternativen
- Provider (einfach, aber weniger flexibel und testbar)
- BLoC (für sehr komplexe, reaktive Apps, aktuell Overkill)

## Auswirkungen
- Alle neuen Features und Module nutzen Riverpod für State Management.
- Bestehende Implementierungen werden bei Bedarf migriert.
- Dokumentation und Beispiele im Projekt orientieren sich an Riverpod.

## Verbindliche Nutzungsregeln

- Provider/StateNotifier orchestrieren nur und enthalten keine direkte Infrastruktur-Logik.
- Provider greifen nicht direkt auf HTTP, SQLite oder Dateisystem zu; sie verwenden Use Cases und Repository-Interfaces.
- Business-Regeln werden in Flutter-unabhaengigen Use-Case-Klassen gehalten.
- Jeder Provider wird mit Mock/Fake-Abhaengigkeiten testbar gehalten.

## Verifikation

- Unit-Tests fuer Use Cases (ohne Flutter und ohne echte externe Systeme).
- Provider-Tests fuer Loading/Success/Error-Pfade mit Mock/Fake-Repositories.
- Widget-Tests, in denen Abhaengigkeiten injiziert und externe Aufrufe ersetzt werden.

---
*Entscheidung vom 18.05.2026*