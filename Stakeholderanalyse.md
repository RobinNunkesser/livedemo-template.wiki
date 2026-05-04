# Stakeholder-Analyse

## Ziel und Umfang

Diese Analyse bleibt bewusst schlank und fokussiert auf die erste Projektversion (MVP).

- Umfang: 1 Seite
- Fokus: Priorisierung von Anforderungen und frühe Konflikterkennung
- Aktualisierung: Alle 2 bis 3 Wochen im Projektverlauf

## Stakeholder-Übersicht (kompakt)

| Stakeholder | Hauptziel | Einfluss | Betroffenheit | Wichtigste Erwartung | Hauptrisiko bei Nichterfüllung |
|---|---|---|---|---|---|
| Studierende | Studienalltag effizient organisieren | Mittel | Hoch | Schneller Zugriff auf Mensa, Stundenplan, Aufgaben; aktueller Mensaplan als täglicher Mehrwert | Niedrige Akzeptanz der App |
| Dozierende | Informationen und Aufgaben klar bereitstellen | Mittel | Mittel | Verlässliche Darstellung von Kurs- und Aufgabeninfos; Mensaplan als nützliche Zusatzinfo | Zusätzlicher Kommunikationsaufwand |
| Hochschulverwaltung | Einheitliche Informationsbereitstellung | Hoch | Mittel | Übersichtliche, konsistente Informationen | Inkonsistente Inhalte zwischen Kanälen |
| IT-Betrieb der Hochschule | – (nicht involviert) | – | Niedrig | Keine Abhängigkeit angestrebt; App läuft ohne Hochschul-Infrastruktur | Kein Risiko im Projektverlauf |
| Mensa/Servicebereich | – (nicht involviert) | – | Niedrig | Mensadaten werden über öffentlich verfügbare Quellen (z. B. OpenMensa-API) bezogen | Kein Risiko im Projektverlauf |
| Projektteam (Entwicklung) | Umsetzbarer Scope im Semester | Hoch | Hoch | Klare Priorisierung und stabile Anforderungen | Scope Creep und Terminrisiko |

## Einfluss x Betroffenheit (Priorisierung)

- Hoch Einfluss, hoch Betroffenheit: Projektteam
- Hoch Einfluss, mittel Betroffenheit: Hochschulverwaltung
- Mittel Einfluss, hoch Betroffenheit: Studierende
- Mittel Einfluss, mittel Betroffenheit: Dozierende
- Nicht involviert (kein Kontakt erforderlich): IT-Betrieb der Hochschule, Mensa/Servicebereich

## Konflikte und Umgang

- Wunsch nach vielen Features vs. Semesterzeit: MVP strikt auf Kernfunktionen begrenzen.
- Mensaplan als Querschnittsfunktion: Nützlich für Studierende und Beschäftigte gleichermaßen; Datenbezug erfolgt über öffentliche Quellen (z. B. OpenMensa-API), ohne direkten Kontakt zur Mensa.
- Komfort vs. Datenschutz/Sicherheit: Nur notwendige Daten verarbeiten und transparent machen.
- Schnelle Entwicklung vs. Stabilität: Jede Iteration mit kurzem Funktions- und Regressionstest abschließen.


