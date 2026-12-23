# Zeiten: Aufwände buchen

Expertinnen, Experten und Admins buchen, wie viel Zeit sie wofür gebraucht haben. Gerechnet wird nur in `prototyp/zeit-logik.js`.

## Worauf gebucht wird

| Ziel | Wo |
| --- | --- |
| Tickets, Problems, Changes, Vorgänge, Knowledge-Artikel und jede andere Objektseite | Abschnitt „Zeiten“ auf der Seite |
| Projekte | Projektseite oder „Zeit buchen“ |
| Interne Aufgaben (Besprechung, Weiterbildung, Verwaltung) | „Zeit buchen“, die Liste pflegen Globaler Admin und Personalstelle |

- Der Service kommt vom Ziel. Interne Aufgaben gelten ausdrücklich für alle Services (`*`).
- Eine Buchung auf ein Ticket kann zusätzlich zu einem Projekt gehören. Passen Service und Organisation der anfragenden Person zu genau einem Projekt, ist es vorausgewählt.
- Dauer als `1:30`, `1,5` oder `45 min`. Höchstens 24 Stunden am Tag, ab 10 Stunden erscheint ein Hinweis auf das Arbeitszeitgesetz.
- Eigene Buchungen lassen sich ändern, bis sie freigegeben sind.

## Prozent

| Wert | Rechnung |
| --- | --- |
| Arbeitszeit | vereinbarte Stunden je Woche ÷ volle Stelle (Vorgabe 40), auch je Tag |
| Heute, diese Woche | gebuchte Zeit ÷ vereinbarte Zeit, ohne Feiertage und genehmigte Abwesenheiten |
| Durchschnitt je Woche | höchstens die letzten 8 abgeschlossenen Wochen ab der ersten Buchung, ganz freie Wochen zählen nicht |

Tage ohne vereinbarte Zeit haben keinen Prozentwert, nie 0 %. Feiertage folgen dem Bundesland des Standorts, je Person änderbar. Ohne Bundesland gelten nur die bundesweiten.

## Wer sieht was

- Jede Person: ihre eigenen Buchungen.
- Vorgesetzte: nur Summen und Prozent ihrer Leute, keine einzelnen Einträge.
- Projektleitung und Admins des Kontos: die Buchungen auf ihre Projekte.
- Alle mit Zugang zu einem Objekt: die Summe der gebuchten Zeit, ohne Namen.
- Der Audittrail nennt keine Dauer. FlowIQ wertet Buchungen nicht aus.

## Vor dem Echtbetrieb

- **Kein Nachweis nach dem Arbeitszeitgesetz:** Gebucht wird Aufwand, nicht Beginn, Ende und Pausen. Wer beides braucht, braucht zusätzlich eine Arbeitszeiterfassung.
- **Mitbestimmung:** Solche Auswertungen sind in Betrieben mit Betriebsrat in der Regel mitbestimmungspflichtig. Vor der Einführung klären, ebenso Datenschutz und Aufbewahrung.
- Stoppuhr, Buchen per Chat, Import aus dem Kalender
