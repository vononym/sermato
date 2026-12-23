# Advanced Security und Federation

Logik in `prototyp/sicherheit-logik.js`, Oberfläche in `prototyp/sicherheit.js`.

## Advanced Security

- Schalter je Konto (`a.sich`), im Prototyp eingeschaltet für das Konto Personal.
- Ein Ticket sieht dann nur, wer zu einem Team gehört, bei dem es liegt oder lag, wer eine Aufgabe darin persönlich hat, wer diese vertritt, und wer es selbst gestellt hat.
- Das gilt auch für Admins. Ihr Recht zu verwalten öffnet keine Tickets.
- Geschützte Tickets fehlen in Listen, Suche, Fokus, Kalender und Audittrail. FlowIQ zählt sie mit, zeigt aber nur Bereiche.

## Federation

- Verbindet genau zwei Konten für ausdrücklich genannte Services (`S.fed`).
- **Beantragen und genehmigen** dürfen nur Service Owner. Zustimmen müssen die Owner aller genannten Services. Eigene Services der beantragenden Person gelten als genehmigt.
- Erst eine aktive Federation erlaubt es, Aufgaben aus Flows an das andere Konto oder eines seiner Teams zu geben, im Flow oder von Hand am Schritt.
- Endet sie, behalten laufende Tickets ihre Schritte. Neue Schritte gehen an den eigenen Bereich, mit Hinweis.
- Die Beispielkonten arbeiteten schon zusammen, dafür sind passende Federations angelegt.

## Regel

Jede neue Liste, Suche oder Auswertung mit Tickets fragt `app.sieht(r)`, Ereignisse `app.siehtEv(e)`. Auf dem Server gehört die Prüfung in jede Abfrage.
