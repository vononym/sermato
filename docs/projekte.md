# Projekte und Abrechnung

Jedes Projekt gehört zu genau einer **Organisation** (`stammdaten.md`), mindestens einem **Service** und einem Konto. „Alle Services“ wird ausdrücklich gewählt.

## Drei Arten der Abrechnung

| Art | Was abgerechnet wird | Was SerMaTo überwacht |
| --- | --- | --- |
| **Budget** | Raten nach Plan, zusammen höchstens das Budget | Wert der gebuchten Zeit gegen das Budget |
| **Retainer** | Preis je Monat, dazu Stunden über dem Kontingent | Kontingent des Monats, auf Wunsch mit Übertrag |
| **Time and Material** | freigegebene, abrechenbare Zeit × Stundensatz | freiwillige Obergrenze |

- Ab 80 % erscheint „Fast aufgebraucht“, über 100 % „Überschritten“, dann auch im Fokus der Projektleitung.
- Ein eigener Stundensatz je Person geht vor dem Satz des Projekts.
- Beim Retainer gelten nicht genutzte Stunden höchstens einen Monat weiter.
- Beträge sind ganze Cent und werden je Position einmal gerundet. Steuer rechnet das Abrechnungssystem.

## Vom Buchen zur Rechnung

1. Projektmitglieder buchen Zeit.
2. Die Projektleitung gibt frei, **nie die eigenen Zeiten**. Die gibt ein Admin des Kontos frei.
3. Unter „Abrechnung“ entsteht je Projekt und Monat eine Abrechnung. Sie steht zum Abruf bereit oder wird übergeben.
4. Abgerechnete Zeiten sind gesperrt. Fehler gleicht eine Korrekturbuchung aus, sie steht in der nächsten Abrechnung desselben Monats.
5. Später freigegebene Zeiten ergeben einen Nachtrag. Nichts wird zweimal abgerechnet.

Zurückziehen geht nur, solange die Abrechnung noch nicht abgerufen oder übergeben ist.

## Dashboard

Unter „Zeiten“, „Dashboard“: ein Monat, nach Kunde (Organisation) und Projekt, Vorgabe ist der laufende.

| Wert | Bedeutung |
| --- | --- |
| Abgerechnet | Summe der erstellten Abrechnungen für diesen Monat |
| Bereit | freigegeben, noch nicht abgerechnet |
| Wartet auf Freigabe | käme dazu, wenn alle gebuchten Zeiten freigegeben würden |
| Wert des Monats | alle drei zusammen |

- Beim Retainer zählt der Monatspreis plus Mehrstunden, beim Budget die Rate des Monats, nicht die gebuchte Zeit.
- Offenes aus früheren Monaten steht als Hinweis darunter, höchstens drei Jahre zurück.
- Verschiedene Währungen werden nie zusammengezählt.
- Sichtbar nur für Projektleitung und Admins, und nur für deren Projekte.

## Rechte

| Wer | Darf |
| --- | --- |
| Admins, Service Owner | Projekte anlegen |
| Projektleitung, Admins des Kontos | bearbeiten, Beträge sehen, freigeben, abrechnen |
| Projektmitglieder | buchen, Stunden sehen |
| Expertinnen und Experten des Kontos | Projekt und Stunden sehen, keine Beträge |

## Schnittstelle

Beschreibung: `api/abrechnung.yaml` (OpenAPI 3.1). Zwei Wege: Das andere System **holt ab**, oder SerMaTo **übergibt** an eine Adresse.

- Inhalt: Organisation mit Kundennummer des Kontos, Projekt, Positionen, Summe ohne Steuer, freigegebene Zeiten mit Service.
- Nie enthalten: Urlaub, Krankmeldungen, interne und nicht freigegebene Zeiten. Namen von Personen nur, wenn der Globale Admin das einschaltet.
- Jede Abrechnung trägt einen `schluessel`. Kommt sie wegen einer Störung doppelt an, erkennt das andere System sie daran.
- Zugangsdaten nur als `{{geheim.NAME}}`, Adressen nur `https` und nie im internen Netz.
- Der Prototyp hat keinen Server und sendet nichts. In DEV und QA antwortet er mit gekennzeichneten Testantworten.

## Vor dem Echtbetrieb

- Welches Abrechnungssystem zuerst? Danach richten sich Feldnamen, Steuerschlüssel und Kostenstellen.
- Aufbewahrung und Unveränderbarkeit abrechnungsrelevanter Daten (GoBD) mit der Steuerberatung klären.
- Umrechnung bei Projekten in anderer Währung, Rundung auf Viertelstunden, Reisekosten
