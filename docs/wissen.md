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

## Noch offen

- Bilder und Videos in Artikeln
- Übernahme von CIs aus anderen Systemen, Beziehungen zwischen CIs
