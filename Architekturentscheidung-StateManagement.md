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

---
*Entscheidung vom 18.05.2026*