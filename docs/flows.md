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

- Art: Aufgabe, Genehmigung oder Automatisierung. Zuständig: Bereich, Team Servicerolle des Service oder eine Person oder ein Team aus dem Formular.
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
- Fristen, Erinnerungen und Eskalation je Schritt für Aufgaben
- FlowIQ für Vorgänge, zurzeit nur für Tickets

## Zuständige aus den Stammdaten

Ein Schritt kann an einen Skill-Pool gehen, eine Genehmigung an ein CAB. Bei Abstimmungen zählt SerMaTo die nötigen Stimmen, siehe `stammdaten.md`. Standard-Flows für Störung, Problem und Changes stehen in `aenderungen.md`, dort auch die BPMN-Ansicht.

Zwei Prüfungen können den Schritt „In Umsetzung“ anhalten: fehlende Pflichtnachweise aus Resilience und blockierende Konflikte aus dem Change-Kalender.

## Automatisierung

Dritte Art von Schritt neben Aufgabe und Genehmigung. Logik in `prototyp/automat-logik.js`, Oberfläche in `prototyp/automat.js`.

- **Auslösen:** Webhook mit Methode, https-Adresse, Kopfzeilen und Inhalt. Platzhalter wie `{{ticket.nummer}}`, `{{service.name}}`, `{{formular.…}}` und `{{ergebnis.…}}` werden passend maskiert eingesetzt. Vertrauliche Formularfelder stehen nicht zur Wahl.
- **Antwort:** direkt auswerten, auf einen Rückruf an `{{rueckruf.adresse}}` warten oder regelmäßig nachfragen, bis ein Feld den erwarteten Wert hat.
- **Ergebnisse:** Felder der Antwort lassen sich übernehmen (`Bestellnummer = order.id`), stehen am Schritt und in späteren Automatisierungen bereit.
- **Wiederholen:** bei keiner Antwort, 408, 429 und 5xx, mit wachsender Pause. Andere Fehler wiederholt SerMaTo nicht. Der `Idempotency-Key` bleibt über alle Versuche gleich.
- **Scheitert es,** landet der Schritt im Fokus der Zuständigen: noch einmal auslösen oder mit Notiz von Hand abschließen. Alternativ läuft der Flow ohne Ergebnis weiter.
- Späte und doppelte Antworten ändern nichts.

Sicherheit:

- Nur https, keine internen Adressen, keine Platzhalter im Servernamen. Der Server muss das nach der Namensauflösung noch einmal prüfen.
- Zugangsdaten nur als `{{geheim.NAME}}`. Den Wert kennt allein der Server. In Audittrail und Verlauf stehen nur Schritt, Servername und Ergebnis.
- Rückrufadressen sind zufällig, gelten für einen Schritt und nur, solange er wartet.

**Grenze des Prototyps:** Er sendet nichts. Er zeigt den fertigen Aufruf und arbeitet in DEV und QA mit Testantworten, die als Test gekennzeichnet sind. Im BPMN-Modell ist die Automatisierung ein `serviceTask`, das Warten ein `receiveTask`.

## Andere Konten

Aufgaben an andere Konten und deren Teams setzen eine aktive Federation voraus, siehe `sicherheit.md`.
