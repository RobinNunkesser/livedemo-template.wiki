# Scope

## Ziel dieses Dokuments

Dieses Dokument legt fest, was CampusFlow in der ersten Version leistet und was bewusst ausgeschlossen ist.

---

## In Scope

Diese Funktionen sind verbindlich für die erste Version:

| Funktion | Kurzbeschreibung | Fertig, wenn … |
|---|---|---|
| Mensaplan | Tagesaktuelle Speisepläne anzeigen | Speisen des aktuellen Tages sind sichtbar; Daten kommen aus einer öffentlichen Quelle (z. B. OpenMensa-API); Allergie-/Zusatzstoff-Filter koennen lokal als Standard gespeichert werden |
| Stundenplan / Kursliste | Übersicht der eigenen Lehrveranstaltungen | Mindestens Kursname, Zeit und Ort sind dargestellt |
| Übungsaufgaben | Lernunterstützende Aufgaben zu Fachthemen des Studiengangs einsehen | Einzelne Aufgaben sind abrufbar; eine Aufgabe wird in einer Sitzung vollständig bearbeitet oder gar nicht |
| Dozentenliste | Ansprechpersonen schnell finden | Name und Kontaktinfo je Dozierender sind abrufbar |

---

## Out of Scope

Diese Dinge werden in dieser Version bewusst nicht umgesetzt:

- Anbindung an Hochschulsysteme (kein SSO, keine automatische Datensynchronisation)
- Chat, Foren oder Community-Funktionen
- Push-Benachrichtigungen oder Kalenderexport
- Nutzerverwaltung oder Authentifizierung (kein Login erforderlich)
- Geraeteuebergreifende Synchronisierung persoenlicher Filtereinstellungen (nur lokale Speicherung)
- Direkter Kontakt zu IT-Betrieb oder Mensa/Servicebereich
- Mehrsprachigkeit der UI (MVP ist Deutsch; Englisch ist explizit out of scope)

---

## Akzeptanz (grob)

Das Team betrachtet die Version als abgabereif, wenn:

- Alle vier Kernfunktionen auf Desktop und Mobilgerät funktionieren
- Typische Abläufe (z. B. „Was gibt's heute in der Mensa?") ohne Erklärung bedienbar sind
- Keine kritischen Fehler im Betrieb auftreten
