# Architekturentscheidungen

> **Teaminternes Dokument** – Inhalt ist für das Entwicklungsteam bestimmt und wird nicht aktiv mit Kunden besprochen.

## Ziel dieses Dokuments

Das Team hält hier die wesentlichen technischen Entscheidungen fest – mit kurzem Grund. Kein vollständiges Designdokument; es reicht, wenn das Team weiß, worauf es aufbaut.

---

## Entscheidungen

### Plattform / Framework

| Frage | Entscheidung | Begründung |
|---|---|---|
| Auf welcher Plattform läuft CampusFlow? | Android, iOS, Desktop (Windows/macOS) | Scope fordert Desktop und Mobile |
| Welches Framework wird verwendet? | Flutter (Dart) | Eine Codebasis für alle Plattformen; gute Dokumentation; kein Backend nötig; für datenzentrierte Anzeigeoberflächen gut geeignet |
| Desktop und Mobile aus einer Codebasis oder getrennt? | Eine Codebasis (Flutter) | Reduziert Aufwand im Semester erheblich |

---

### Mensadaten

| Frage | Entscheidung | Begründung |
|---|---|---|
| Woher kommen die Speiseplandaten? | OpenMensa-API (öffentlich, kostenlos) | Kein Kontakt zur Mensa nötig; Daten sind maschinenlesbar verfügbar |
| Wird gecacht oder live abgerufen? | *(offen)* | |

---

### Übungsaufgaben

| Frage | Entscheidung | Begründung |
|---|---|---|
| Wo liegen die Aufgaben? | *(offen)* | |
| Werden Aufgaben dynamisch geladen oder sind sie fest einkodiert? | *(offen)* | |

---

### Stundenplan / Kursliste

| Frage | Entscheidung | Begründung |
|---|---|---|
| Woher kommen die Stundenplandaten? | *(offen)* | |

---

### Dozentenliste

| Frage | Entscheidung | Begründung |
|---|---|---|
| Woher kommen die Dozierendendaten? | *(offen)* | |

---

## Offene Punkte

- Mensadaten: Caching-Strategie (live oder gecacht?)
- Übungsaufgaben: Ablageort und Lademechanismus
- Stundenplan: Datenquelle
- Dozentenliste: Datenquelle
