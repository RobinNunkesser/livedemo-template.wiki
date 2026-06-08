# Architektur-C4-Sichten

> **Teaminternes Dokument** - Inhalt ist fuer das Entwicklungsteam bestimmt und wird nicht aktiv mit Kunden besprochen.

## Ziel

Dieses Dokument beschreibt die Architektur auf drei Ebenen:

- Kontext-Sicht (System und Umwelt)
- Container-Sicht (grobe Bausteine)
- Komponenten-Sicht (innere Struktur der App)

---

## 1. Kontext-Sicht

**System of Interest:** CampusFlow

**Akteure und externe Systeme:**

- Studierende und Beschaeftigte nutzen die App auf Mobile und Desktop
- OpenMensa-API liefert Mensadaten
- Keine Hochschul-SSO- oder LMS-Integration im MVP

```mermaid
flowchart LR
  U[Studierende/Beschaeftigte] --> A[CampusFlow App]
  A --> O[OpenMensa API]
```

---

## 2. Container-Sicht

CampusFlow besteht im MVP aus einem deploybaren Container (Flutter-App), intern aber klar getrennt in Schichten.

**Container im MVP:**

- Flutter-App (Android, iOS, Windows, macOS)
- Externes System: OpenMensa-API
- Lokaler Datenspeicher: SQLite (fuer nutzerverwaltete Uebungsaufgaben)
- Lokale statische Daten: JSON/Quellcode fuer Stundenplan und Dozentenliste

```mermaid
flowchart TB
  subgraph Device[Benutzergeraet]
    UI[Flutter UI]
    Domain[Anwendungslogik / Provider]
    Repo[Repositories]
    DB[(SQLite)]
    Static[(Lokale JSON/Quellcode-Daten)]
    UI --> Domain --> Repo
    Repo --> DB
    Repo --> Static
  end

  OM[OpenMensa API]:::ext
  Repo --> OM

  classDef ext fill:#f3f3f3,stroke:#777,stroke-width:1px;
```

---

## 3. Komponenten-Sicht (Flutter-App)

**UI-Schicht:**

- Screens und Widgets je Feature
- Formularseiten fuer Aufgaben-Creation/Update

**Application-Schicht:**

- State-Management mit Riverpod
- Use-Case-nahe Services (Filtern, Sortieren, Validieren)

**Data-Schicht:**

- `MensaRepository` (OpenMensa HTTP)
- `UebungsaufgabenRepository` (SQLite CRUD)
- `StundenplanRepository` (lokale JSON/Quellcode)
- `DozentenRepository` (lokale JSON/Quellcode)

```mermaid
flowchart LR
  subgraph UI[UI]
    MensaScreen[MensaScreen]
    AufgabenScreen[UebungsaufgabenScreen]
    StundenplanScreen[StundenplanScreen]
    DozentenScreen[DozentenScreen]
  end

  subgraph App[Application]
    Providers[Riverpod Provider/StateNotifier]
    Validation[Validation/Mapping]
  end

  subgraph Data[Data]
    MensaRepo[MensaRepository]
    AufgabenRepo[UebungsaufgabenRepository]
    StundenRepo[StundenplanRepository]
    DozentenRepo[DozentenRepository]
  end

  UI --> Providers --> Validation --> Data
```

---

## Grenzen und Annahmen

- MVP ist bewusst ohne Backend-Service konzipiert
- Datenhoheit fuer Uebungsaufgaben liegt lokal auf dem Geraet
- Erweiterung Richtung Remote-Backends ist vorbereitet, aber nicht Teil der ersten Version

## Verbindliche Abhaengigkeitsregel

- Erlaubte Richtung: `UI -> Application -> Data`.
- Nicht erlaubt: `UI -> Data` und `Application -> konkrete Adapter`.
- Externe Systeme (OpenMensa, SQLite, lokale Dateien) duerfen nur ueber Data-Adapter erreicht werden.

## Architektur-Naehte fuer Testbarkeit und Austauschbarkeit

- Jeder Datenzugriff wird als Port (Interface) in der Application-Schicht definiert.
- Die Data-Schicht implementiert diese Ports als Adapter (OpenMensa, SQLite, JSON).
- Provider erhalten Ports/Use-Cases per Dependency Injection, damit Tests mit Mocks/Fakes laufen.
- Domaenenlogik (Validierung/Filter/Sortierung) bleibt in Flutter-freien Use-Case-Klassen.
