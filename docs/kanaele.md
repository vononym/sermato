# Kanäle: Portal, Microsoft Teams, Slack, Google Chat

Mitarbeitende melden, ergänzen und verfolgen ihre Anliegen dort, wo sie ohnehin arbeiten. Das Portal gibt es immer, die drei Chats verbindet die Organisation.

## Zwei getrennte Fragen

| | Wer entscheidet | Wo |
| --- | --- | --- |
| Wo werde ich informiert? | jede Person für sich | Profil, „So erreichen wir dich“ |
| Wo kann ich melden, ergänzen, verfolgen? | überall, wo die Organisation verbunden ist | Portal und Chats |

- Zur Wahl stehen nur verbundene Kanäle. Standard ist das Portal, niemand wird ungefragt in einem Chat angeschrieben.
- Im Portal steht immer alles, unter „Neu für dich“. Wird ein gewählter Kanal getrennt, gilt bis dahin das Portal, die Wahl bleibt gespeichert.
- Anlässe: neue Nachrichten, neuer Stand, erledigt oder abgelehnt. Sie sind für den Chat einzeln abschaltbar. Niemand wird über das eigene Tun informiert.

## Im Chat

| Eingabe | Wirkung |
| --- | --- |
| freier Text | derselbe Weg wie im Portal: KI mit `pruefen()`, sonst Schnellsuche, dann Vorschlag mit Serviceumgebung und zugesagter Zeit |
| „Stand“ | die offenen eigenen Tickets, höchstens fünf |
| „#1047 Text“ oder Knopf „Ergänzen“ | öffentliche Nachricht im Ticket |
| „Hilfe“ | was möglich ist |

1. Jedes Anliegen gehört wie immer zu Service, Serviceumgebung und SLA. Ein Mensch bestätigt den Vorschlag, bevor ein Ticket entsteht.
2. Ist eine Störung schon bekannt, bietet der Chat „Betrifft mich auch“ an.
3. Ticket und Nachricht zeigen ihren Kanal. In der Ticketliste gibt es dafür die Spalte „Kanal“ mit Filter.

## Schutz

- Der Chat zeigt nur eigene Tickets und freigeschaltete Services. Fremde und unbekannte Nummern bekommen dieselbe Antwort.
- **Konten mit Advanced Security:** Anliegen gehen im Portal weiter, Benachrichtigungen nennen nur Nummer und Link.
- **Vertrauliche Formularfelder** erscheinen nie im Chat, auch hier geht es im Portal weiter.
- **Interne Nachrichten** erreichen keinen Kanal.
- Je Kanal lässt sich einstellen, dass Benachrichtigungen nur Nummer und Link enthalten.

## Rechte und Audittrail

Kanäle verbindet nur der Globale Admin, für die ganze Organisation (`S.co.kan`). Den eigenen Kanal wählt jede Person selbst (`u.kan`, `u.anl`). Beides steht im Audittrail, ebenso der Kanal neuer Tickets.

## Technik

- `prototyp/kanal-logik.js`: Wahl, Anlässe, Empfänger, Schutz, Eingaben im Chat. Getestet in `tests/kanal.test.js`.
- `prototyp/kanal.js`: Profil, Einstellungen, Unterhaltung, „Neu für dich“. Tickets legt nur `sende()` in `portal.js` an, für alle Kanäle.

## Vor dem Echtbetrieb

- Der Prototyp stellt die Chats nach. Für das Produkt braucht es je eine App für Teams, Slack und Google Chat, die die Organisation freigibt.
- **Hosting:** Was im Chat steht, liegt auch bei Microsoft, Slack oder Google. Das passt nur dann zur Zusage „Hosting in Deutschland“, wenn Kunden das wissen und selbst entscheiden. Vertrag und Datenschutz vorher klären.
- Anmeldung: Das Chat-Konto muss sicher zur Person in SerMaTo gehören, am besten über die gemeinsame Firmenanmeldung.
- Gemeinsame Räume (Teams-Kanäle, Slack-Channels, Google Spaces): zuerst nur Einzelunterhaltung. In einem Raum lesen andere mit, dort darf SerMaTo nichts Persönliches antworten.
- Dateien und Fotos aus dem Chat, Genehmigungen und Aufgaben für Experten im Chat
