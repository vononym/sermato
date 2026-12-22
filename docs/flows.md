# Flows

Zu finden unter Verwaltung › Flows. Ein Flow legt fest, wer was in welcher Reihenfolge tut. Er hängt an einem Objekt und startet, sobald dort etwas passiert.

## Objekte und Auslöser

| Objekt | Auslöser |
| --- | --- |
| Serviceanfrage | gestellt, abgeschlossen |
| Störung | gemeldet, behoben |
| Service, Serviceumgebung, Serviceangebot | angelegt |
| SLA | veröffentlicht, beendet |
| Configuration Item | angelegt, geändert, gelöscht |
| Knowledge-Artikel | produktiv geschaltet, zurückgezogen |
| Kostenmodell | freigegeben |
| Person | angelegt, andere Rechte |
| Organisation | angelegt, für alle Konten sichtbar |
| Konto | angelegt |

Außer beim Kostenmodell kann ein Flow auch von Hand gestartet werden.

## Wirkung

- **Serviceanfrage gestellt, Störung gemeldet:** Der Flow liefert die Schritte des Tickets. Ohne Flow gilt der Standard-Flow.
- **Alles andere:** Es entsteht ein **Vorgang** neben dem Objekt, zu finden unter Tickets und beim Service. Der Vorgang begleitet die Änderung, er hält sie nicht auf.

## Schritte

- Art: Aufgabe oder Genehmigung. Zuständig: Bereich, Team Servicerolle des Service oder eine Person oder ein Team aus dem Formular.
- „Beginnt nach“ kann mehrere Schritte nennen. Verweise zeigen nur nach oben, Kreise sind so ausgeschlossen.
- Bedingungen beziehen sich auf Formularfelder, Personengruppe, Serviceumgebung oder CI-Art. Vertrauliche Felder stehen nicht zur Wahl.
- Entfällt ein Schritt, wartet der nächste auf dessen Vorgänger.

## Genehmigungen

- Wer den Vorgang ausgelöst hat, kann ihn nicht selbst genehmigen. Genehmigen kann nur, wer zuständig ist oder vertritt. Adminrechte reichen nicht.
- Eine Ablehnung braucht eine Begründung und beendet Ticket oder Vorgang.

## Regeln

1. Der genaueste Flow gewinnt: Anfragevorlage vor Service vor allen Services, bei Gleichstand Konto vor Organisation. Je Ereignis läuft einer.
2. Zwei gleich genaue Flows für dasselbe können nicht zugleich eingeschaltet sein.
3. Änderungen erzeugen eine neue Version. Laufende Tickets und Vorgänge behalten ihre Schritte.
4. Organisationsweite Flows pflegt der Globale Admin, die eines Kontos Kontoadmin und Konto-Designer.

## Noch offen

- Flows, die eine Änderung aufhalten, bis sie genehmigt ist
- Fristen, Erinnerungen und Eskalation je Schritt, automatische Schritte
- FlowIQ für Vorgänge, zurzeit nur für Tickets
