# Workflows

Zu finden unter Verwaltung › Workflows. Ein Workflow legt fest, wer was in welcher Reihenfolge tut. Er hängt an einem Objekt und startet, sobald dort etwas passiert.

## Objekte und Auslöser

| Objekt | Auslöser |
| --- | --- |
| Serviceanfrage | gestellt, abgeschlossen |
| Störung | gemeldet, behoben |
| Service, Servicebereitstellung, Serviceangebot | angelegt |
| SLA | veröffentlicht, beendet |
| Configuration Item | angelegt, geändert, gelöscht |
| Knowledge-Artikel | produktiv geschaltet, zurückgezogen |
| Kostenmodell | freigegeben |
| Person | angelegt, andere Rechte |
| Konto | angelegt |

Außer beim Kostenmodell kann ein Workflow auch von Hand gestartet werden.

## Wirkung

- **Serviceanfrage gestellt, Störung gemeldet:** Der Workflow liefert die Schritte des Tickets. Ohne Workflow gilt der Standardablauf.
- **Alles andere:** Es entsteht ein **Vorgang** neben dem Objekt, zu finden unter Tickets und beim Service. Der Vorgang begleitet die Änderung, er hält sie nicht auf.

## Schritte

- Art: Aufgabe oder Genehmigung. Zuständig: Bereich, Team oder Servicerolle des Service.
- „Beginnt nach“ kann mehrere Schritte nennen. Verweise zeigen nur nach oben, Kreise sind so ausgeschlossen.
- Bedingungen beziehen sich auf Formularfelder, Personengruppe, Bereitstellung oder CI-Art. Vertrauliche Felder stehen nicht zur Wahl.
- Entfällt ein Schritt, wartet der nächste auf dessen Vorgänger.

## Genehmigungen

- Wer den Vorgang ausgelöst hat, kann ihn nicht selbst genehmigen. Kontoadmin des Bereichs und Globaler Admin vertreten.
- Eine Ablehnung braucht eine Begründung und beendet Ticket oder Vorgang.

## Regeln

1. Der genaueste Workflow gewinnt: Anfragevorlage vor Service vor allen Services, bei Gleichstand Konto vor Organisation. Je Ereignis läuft einer.
2. Zwei gleich genaue Workflows für dasselbe können nicht zugleich eingeschaltet sein.
3. Änderungen erzeugen eine neue Version. Laufende Tickets und Vorgänge behalten ihre Schritte.
4. Organisationsweite Workflows pflegt der Globale Admin, die eines Kontos Kontoadmin und Konto-Designer.

## Noch offen

- Workflows, die eine Änderung aufhalten, bis sie genehmigt ist
- Fristen, Erinnerungen und Eskalation je Schritt, automatische Schritte
- Process Mining für Vorgänge, zurzeit nur für Tickets
