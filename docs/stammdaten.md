# Stammdaten und CMDB

## Stammdaten

Organisationen, Personen, Standorte, Gebäude, Skill-Pools und CABs, einmal gepflegt und überall genutzt. Was noch verwendet wird, lässt sich nicht löschen.

- **Personen und Organisationen:** Jede Person gehört zu genau einer Organisation (`usr.org`), ohne Angabe zum eigenen Unternehmen. Zuordnen geht an der Person oder für mehrere an der Organisation. Das dürfen Globaler Admin und Kontoadmin für die eigenen Leute. Die Organisation gibt keine Zugriffsrechte. Sie erscheint in Kontaktkarte, Profil und Listen und ist Zielgruppe für Pulse und Learning Nuggets. Beim Zusammenführen von Organisationen wandern die Personen mit.
- **Gebäude** gehören zu einem Standort, Personen und CIs können beides haben.
- **Skill-Pools** sammeln Personen mit Stufe: Grundwissen, Sicher, Fachlich führend. In Flows kann ein Schritt an einen Skill-Pool gehen (`k:<Pool>`).
- **CABs** beraten und stimmen über Changes ab: eine Stimme, Mehrheit oder alle. `c:*` ist das zuständige CAB, `c:!` das Emergency CAB. Ein Mitglied stimmt nicht zusätzlich für ein anderes. Wer den Change angelegt hat, stimmt nicht mit.

## CMDB

- **Produkt** ist das Modell oder die Art, **CI** das einzelne Stück. Jedes CI gehört zu einem Produkt und mindestens einer Serviceumgebung.
- Am Produkt hängen zwei Formulare: zusätzliche Fragen im Ticket und Angaben am CI selbst.
- **Redundanz:** CIs mit demselben Verbundnamen springen füreinander ein, wahlweise als Primär- und Ausfallsystem.
- **Abhängigkeiten:** benötigte CIs am CI, benötigte Services am Service. Kalender und Resilience folgen diesen Angaben.

## Bild am Produkt

- Jedes Produkt kann ein Bild haben (`bild`, ID im Dateispeicher), hochgeladen unter „Produkt bearbeiten“. Ohne Bild steht das Symbol der Produktart als Platzhalter.
- Es erscheint beim Service, auf der Produktseite, in Suche, Kontaktkarte, Bestellung, CMDB und Vorschau, immer über `PRM.bild(p)`.
- Gespeichert wird es erst mit dem Produkt, mit Ereignis im Audittrail.

## Bestellbare Produkte

Logik in `prototyp/produkte-logik.js`, Oberfläche in `prototyp/produkte.js`.

- Ein Produkt wird mit **Bestellung einrichten** als bestellbar markiert (`best`). Dazu gehört mindestens ein Service mit einer Anfragevorlage (`bsvc`), auf Wunsch ein Preis je Stück und eine Höchstmenge.
- **Der Service bleibt der Weg.** Bestellen kann, wer ein SLA zu einem dieser Services hat. Aus dem SLA kommt die zugesagte Lieferzeit, aus der Anfragevorlage kommen Fragen, Team und Flow.
- **Erst der Service, dann das Produkt:** Produkte erscheinen nur nach Auswahl eines Services: im Portal beim Service, in der Suche beim gefundenen Service, für Experten auf der Serviceseite und in der Kontaktkarte, dort auch für andere Personen. Eine Liste aller bestellbaren Produkte gibt es im Katalog nicht. Gepflegt werden Produkte in der CMDB.
- Aus der Bestellung wird eine Serviceanfrage. Produkt, Menge und Preis stehen dort als fester Stand (`r.prod`). Spätere Änderungen am Produkt ändern keine Bestellung.
- Schritte in Flows können vom bestellten Produkt abhängen, zum Beispiel eine Genehmigung nur für Notebooks. Automatisierungen kennen `{{produkt.name}}` und `{{produkt.menge}}`.
- Ein fehlender Preis bleibt leer und wird nie als 0 gezeigt. Preise stehen in der Währung des Kontos.
- **Rechte:** Einrichten kann, wer den jeweiligen Service bearbeiten darf. Services, die jemand nicht bearbeiten darf, bleiben unverändert.
- **Audittrail:** „Produkt bestellt“ und „Bestellung eines Produkts eingerichtet“ mit altem und neuem Stand.
- **Noch offen:** mehrere Produkte in einer Bestellung, Lagerbestand und das Zuordnen des gelieferten CI.
