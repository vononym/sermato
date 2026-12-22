# Formular-Erweiterungen

Zusatzfelder im Ticket, die nur erscheinen, wenn sie gebraucht werden.

## So hängt es zusammen

Service → Anfragevorlage → Formular → Angaben im Ticket

| Begriff | Bedeutung | Beispiel |
| --- | --- | --- |
| **Formular** | Felder, Pflichtangaben und Bedingungen. Gehört einem Konto. | Neuer Laptop |
| **Anfragevorlage** | Art einer Serviceanfrage. Das Formular ist hier fest hinterlegt. | Laptop: „Neuer Laptop“, „Zubehör nachbestellen“ |

## Bedingungen

1. **Service:** Das Formular erscheint, sobald der Service mit der passenden Vorlage gewählt wird.
2. **Serviceumgebung und Gruppe:** Je Vorlage einschränkbar, z. B. nur bei „Netzwerkdruck Hamburg“ oder nur für VIPs.
3. **Zwischen Feldern:** Ein Feld erscheint nur, wenn ein Feld weiter oben einen bestimmten Wert hat, nicht hat oder ausgefüllt ist. Das wirkt auch über mehrere Stufen. Pflicht gilt nur für sichtbare Felder.

Feldarten: kurzer Text, langer Text, Zahl, Datum, Auswahl, Mehrfachauswahl, Ja oder Nein, Person.

## Regeln

- Formulare und Vorlagen pflegen Konto-Designer und Kontoadmin für das eigene Konto, der Globale Admin für alle.
- Jedes Speichern erhöht die Version. Tickets behalten Beschriftungen und Werte der Version, mit der sie erstellt wurden.
- Ein Formular lässt sich nur löschen, wenn es an keiner Vorlage hängt.
- Vertrauliche Felder sehen nur die anfragende Person, der verantwortliche Bereich des Service und der Globale Admin. Ihre Werte stehen nicht im Audittrail, und die KI bekommt diese Felder nicht genannt.

## Noch offen

- Eigene Schritte und Fristen je Vorlage, auch abhängig von Antworten
- Formulare für Störungen
- Angaben im Ticket nachträglich ändern, Dateien hochladen
- Auswertung von Formularfeldern
