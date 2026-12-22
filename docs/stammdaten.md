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
