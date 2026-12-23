# Self-Service-Portal

Eigene Oberfläche für alle Mitarbeitenden. Experten und Admins erreichen sie über „Portal“ und wechseln mit „Arbeitsbereich“ zurück.

## „Wie können wir dir helfen?“

1. Die Person beschreibt ihr Anliegen in eigenen Worten. Beim Tippen erscheinen schon passende Services.
2. SerMaTo stellt die Liste der Services zusammen, für die sie ein gültiges SLA hat. Nur diese Liste, die Titel der Anleitungen und der eingegebene Text gehen an die KI. Name, Tickets und nicht freigegebene Services gehen nicht mit.
3. Kennt SerMaTo Geräte oder Räume zur Serviceumgebung, die für das Portal freigegeben sind, gehen auch deren Namen mit.
4. Die KI liefert Störung oder Anfrage, Service, Alternativen, Titel, Beschreibung und eine passende Anleitung. Bei Anfragen wählt sie auch die Vorlage und füllt Formularfelder vor, deren Wert eindeutig im Text steht. Vertrauliche Felder bekommt sie nicht genannt.
4. `pruefen()` verwirft alles, was nicht zur Liste gehört. Bei Fehlern, Zeitüberschreitung oder ohne KI übernimmt die Schnellsuche in `prototyp/portal-suche.js`.
5. Die Person sieht den Vorschlag mit der zugesagten Zeit aus ihrem SLA, kann alles ändern und sendet selbst ab.
6. Ist die Störung schon bekannt, bietet das Portal „Betrifft mich auch“ an, statt ein zweites Ticket anzulegen. Wer sich anschließt, sieht den Stand, aber nicht die Beschreibung der anderen Person.

## Services auswählen

Logik in `prototyp/katalog-logik.js`, Oberfläche in `prototyp/portal-katalog.js`.

1. **Kategorie:** Die erste Ebene zeigt nur Kategorien, in denen etwas für die Person freigeschaltet ist. Ein Service steht dort nur, wenn er zu keiner Kategorie gehört.
2. **Service:** In der Kategorie stehen Unterkategorien und Services.
3. **Serviceumgebung:** Im Service stehen die Serviceumgebungen der Person. Gibt es nur eine, führt der Service direkt dorthin.

Der Pfad oben führt auf jede Ebene zurück. Suche und Filter gehen durch alle Ebenen darunter.

| Art | Form des Icons |
| --- | --- |
| Kategorie | Stern, in der sekundären Farbe |
| Service | abgerundetes Quadrat, in der Farbe des Kontos |
| Serviceumgebung | Kreis, in der Farbe des Kontos |

Die Art steht immer auch als Wort über dem Namen, die Form ist nie der einzige Hinweis. Das Wort „Serviceumgebung“ ist dafür auch im Portal erlaubt. Dieselben Formen gelten im Arbeitsbereich.

## Widgets

| Widget | Inhalt |
| --- | --- |
| Status | Störungen bei den eigenen Services, mit „Betrifft mich auch“ |
| Wir sind da | häufigste Servicezeit der eigenen Services und übliche Reaktionszeit, berechnet aus dem Audittrail |
| Deine Tickets unterwegs | Verfolgung wie bei einem Paket, mit nächstem Schritt und Termin |
| Mit einem Griff | gemerkte und häufig bestellte Services |
| Wie war’s? | Bewertung nach Abschluss mit einem Klick |
| Selbst gelöst | kurze Anleitungen, nur zu den eigenen Services |

Favoriten sind persönliche Einstellungen und stehen nicht im Audittrail.

## Vor dem Echtbetrieb

- **KI und Hosting:** Der Prototyp fragt Claude über das Konto der Person, die ihn öffnet. Für das Produkt braucht es ein Modell, dessen Betrieb zur Zusage „Hosting in Deutschland“ passt, dazu Auftragsverarbeitung und Information der Mitarbeitenden.
- Suchwörter der Services gehören in den Servicekatalog. Im Prototyp stehen sie im Code.
- Auswertung, wie oft Vorschläge übernommen oder geändert werden
- Benachrichtigungen per E-Mail, Spracheingabe, Fotos anhängen

## Bereiche und Wissen

- Jedes Support-Konto hat einen eigenen Portalbereich, auf Wunsch mit eigenem Design, siehe `konten.md`. Findet die Suche dort nichts, geht es mit einem Klick in allen Bereichen weiter.
- Anleitungen sind produktive Knowledge-Artikel, siehe `wissen.md`. Hilft eine nicht, steht das in der Meldung.

## Dazugekommen

- **Neu für dich** und Melden per Chat, siehe `kanaele.md`
- **Pulse** unter dem Startbereich, siehe `pulse.md`
- **Geplante Wartungen**: nur veröffentlichte Angaben zu Services, die die Person nutzt, siehe `change-kalender.md`
- **Wissen** und Learning Nuggets, siehe `lernen.md`
- Informationsanfrage, Beschwerde und Lob, siehe `kontaktkarte.md`

## „Betrifft mich auch“

- Der Knopf legt ein eigenes Ticket im Namen der Person an, die ihn anklickt, und gruppiert es mit dem zuerst erfassten Ticket (`r.gr`). Wer schon ein Ticket dazu hat, kommt dorthin.
- Gearbeitet wird nur am ersten Ticket. Ist es erledigt, sind es alle. Wird es wieder geöffnet, alle anderen auch.
- Zuständige können ein Ticket aus der Gruppe lösen, Tickets nachträglich gruppieren und allen auf einmal schreiben. Wer sonst betroffen ist, sehen Mitarbeitende nicht, nur die Anzahl.

## Feedback

Nach Tickets, zu Services und in Umfragen, siehe `servicequalitaet.md`.
