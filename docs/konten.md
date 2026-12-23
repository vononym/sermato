# Konten: Organisation und Support-Konten

- **Organisationskonto** (Beispiel: Dingsbums GmbH): genau eines je Kunde. Hier steht das Grundsätzliche.
- **Support-Konten** (Beispiel: IT, Gebäude, Personal): liegen darunter, mit eigenen Services, Teams und Aufgaben. Es gibt nur diese zwei Ebenen.

## Einstellungen und Vererbung

| Einstellung | Organisation | Support-Konto |
| --- | --- | --- |
| Name, Owner, Icon und Icon-Farbe | eigene | eigene |
| Organisationen (Service Provider) | sichtbar für alle | nur im eigenen Konto |
| Sprache, Zeitzone, Währung | Vorgabe | erbt oder eigener Wert, je Feld |
| Vertretung durch Personen, durch Teams | nur hier | nein |
| Designsystem (Material 3, Fluent 2 oder Liquid Glass), siehe `designsysteme.md` | Vorgabe | erbt oder eigenes |
| Farben im Arbeitsbereich | Vorgabe | erbt oder eigene |
| Portal-Design | Vorgabe | erbt oder eigenes, im Ganzen |
| Redaktions-Flow | Vorgabe | erbt oder eigener |
| Flows | gelten für alle | eigene kommen dazu und gehen vor |
| Servicekategorien, Servicerollen | nur hier | nein |
| Kanäle (Teams, Slack, Google Chat) | nur hier | nein |

Geerbte Werte werden nicht kopiert. Ändert die Organisation etwas, wirkt es sofort in allen Konten, die erben.

## Portal-Design

- Felder: Überschrift, Farben, Startfläche (kräftig, farbig, ruhig), bewegte Formen, Logo.
- Das Portal der Organisation zeigt alle Bereiche. Jedes Support-Konto hat darin einen eigenen Portalbereich nur mit seinen Services, Tickets und Artikeln.
- Das eigene Design gilt im Portalbereich, auf den Seiten der Services dieses Kontos und in deren Tickets.
- Ohne eigenes Logo gilt das der Organisation, ohne dieses das von SerMaTo.

## Regeln

1. Der Globale Admin pflegt die Organisation und alle Konten, Kontoadmin und Konto-Designer nur das eigene Konto.
2. Gewählte Farben sind Ausgangsfarben. Kontrast vergibt Googles `material-color-utilities` für helles und dunkles Schema. Nur die SerMaTo-Marke ist fest hinterlegt.
3. Rot für Störungen und Überfälliges ist fest.
4. Intern wird in der Währung der Organisation gerechnet. Hat ein Konto eine andere, ist ein Umrechnungskurs Pflicht. Kostensätze werden beim Wechsel nicht umgerechnet.
5. Jede Änderung steht je Feld im Audittrail.

## Noch offen

- Vorgaben, die Konten nicht ändern dürfen
- Umrechnungskurse automatisch und mit Stichtag

## Weitere Einstellungen

| Einstellung | Organisation | Konto |
| --- | --- | --- |
| Anrede | Vorgabe | erbt oder eigener Wert |
| Beschwerden, Lob | Vorgabe | erbt oder eigener Wert |
| Resilience-relevant | – | nur je Konto, Kontoadmin oder Globaler Admin |

Sprache und Anrede kann jede Person im Profil selbst wählen.

## Advanced Security und Federation

Advanced Security ist ein Schalter je Konto. Federations stehen beim Konto, beantragen können sie nur Service Owner. Siehe `sicherheit.md`.
