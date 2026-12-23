# Wissen: Knowledge-Artikel und Configuration Items

Ein Knowledge-Artikel ist eine kurze Anleitung, die Mitarbeitenden im Portal unter „Vielleicht hilft das sofort“ gezeigt wird.

## Zuordnung

- Jeder Artikel gehört zu genau einem Service, ohne Service lässt sich keiner anlegen. Die Ansicht „Wissen“ ist deshalb nach Service gruppiert. Ohne weitere Auswahl gilt er für den ganzen Service.
- Er kann auf eine oder mehrere Serviceumgebungen und auf Configuration Items (CI) begrenzt werden. Dann erscheint er nur dort.
- Ein CI (Gerät, Server, Software, Raum) gehört zu mindestens einer Serviceumgebung. Pro CI ist festgelegt, ob Mitarbeitende es im Portal auswählen können.
- Der genaueste Artikel wird zuerst vorgeschlagen: CI vor Serviceumgebung vor Service.

## Redaktions-Flow

Entwurf → Prüfschritte → produktiv schalten.

1. Jeder Experte kann vorschlagen, auch direkt aus einem Ticket.
2. Prüfschritte sind frei einstellbar: Name, wer prüft, Vier-Augen-Prinzip. Der Flow steht bei der Organisation, ein Konto kann einen eigenen haben.
3. Produktiv schaltet nur ein **Knowledge Manager** des Service. Es kann mehrere geben, einer genügt. Das ist fest. Ob er Prüfschritte überspringen darf, ist einstellbar.
4. Eine neue Fassung ersetzt die produktive erst, wenn sie freigegeben ist.
5. Nach einer einstellbaren Zahl von Monaten steht der Artikel zur erneuten Prüfung an.
6. Laufende Artikel behalten den Weg, mit dem sie eingereicht wurden.

## Ausbau zum Knowledge Management

- **Arten** wie Anleitung, FAQ, bekannter Fehler oder Learning Nugget, eigene Arten mit eigenen Feldern sind möglich.
- **Editor** mit Überschriften, Schritten, Listen, Hinweisen, Tabellen, Bildern, Videos, Präsentationen, Code und Verweisen, siehe `inhalte.md`.
- **Versionen:** Jede produktive Fassung bleibt erhalten und lässt sich vergleichen und wiederherstellen.
- **Überprüfung:** Vorlaufzeit und Turnus sind einstellbar, fällige Artikel stehen im Fokus. Abgelaufene erscheinen nicht mehr im Portal.
- **Feedback:** „Hat geholfen“ oder nicht, mit Kommentar. Negatives Feedback wird zur Aufgabe.
- **Wissenslücken** aus Suchen ohne Treffer, häufigen Störungen, Anfragen und Rückfragen, als Vorschlag, den ein Mensch bestätigt.
- **Auswertungen** zeigen Nutzung, Abdeckung je Service und Lernstand, keine Rangliste von Personen.

Daten: `wa` Artikel, `wart` Arten, `wl` Lücken, `wfb` Feedback, `ws` Suchen ohne Treffer, `wk` Einstellungen. Tests: `wissen.test.js`, `lernen.test.js`, `format.test.js`.

## Noch offen

- Übernahme von CIs aus anderen Systemen
- Suche nach Bedeutung statt nach Wörtern, sie braucht einen Server

Wird ein Hindernis aus dem Feedback mehrmals genannt, lässt sich daraus eine Wissenslücke anlegen.
