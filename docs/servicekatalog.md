# Servicekatalog

Der zentrale Servicekatalog ist das Herzstück von SerMaTo. Jedes Ticket, ob Serviceanfrage oder Störung, bezieht sich auf einen Service.

## Begriffe

| Begriff | Bedeutung | Beispiel |
| --- | --- | --- |
| **Service** | Eintrag im Katalog mit Beschreibung, Rollen und Ablauf. Nur intern sichtbar. | Netzwerkdruck |
| **Servicebereitstellung** | Konkrete Form, in der ein Service läuft (in anderen Tools „Service-Instanz“). Darauf beziehen sich Störungen. | Netzwerkdruck Hamburg |
| **Serviceangebot** | Leistungsumfang und Zusagen: Servicezeit, Frist für Anfragen, Frist für Störungen | Premium Netzwerkdruck (inkl. Farbe und A3) |
| **SLA** | Verbindet eine Bereitstellung mit einem Serviceangebot für eine Gruppe von Konsumenten. Erst dadurch ist sie veröffentlicht. | Premium Netzwerkdruck in Hamburg für VIPs |

Alle vier haben einen eigenen, vollständigen Namen. Den Namen des SLA schlägt SerMaTo aus Angebot, Bereitstellung und Gruppe vor.

Ein Service hat beliebig viele Bereitstellungen und Serviceangebote. Ein SLA gehört zu genau einer Bereitstellung und einem Serviceangebot.

**Configuration Items** hängen an Bereitstellungen, siehe `wissen.md`. Den Ablauf einer Anfrage legt ein Workflow fest, sonst der Standardablauf des Service, siehe `workflows.md`.

## Servicekategorien

- Kategorien stehen vor den Services und haben höchstens zwei Stufen, z. B. Infrastruktur › Drucken.
- Jeder Service gehört zu genau einer Kategorie der ersten oder zweiten Stufe. So zählt er in Auswertungen nur einmal. Soll ein Service unter weiteren Begriffen auffindbar sein, lösen das später Suchbegriffe, nicht eine zweite Kategorie.
- Der Globale Admin legt Kategorien an, benennt sie um und löscht leere. Den Service ordnen Experten zu.
- „Servicekategorie“ ist nicht „Ticketart“ (Serviceanfrage, Störung).

## Anfragevorlagen

Jeder Service hat mindestens eine Anfragevorlage. Sie legt fest, was angefragt wird und welches Formular im Ticket erscheint, siehe `formulare.md`. Den Ablauf der Schritte übernimmt sie vom Service.

## Regeln

1. Konsumenten sehen nie den Service selbst, nur Bereitstellungen mit aktivem SLA für ihre Gruppe.
2. Gelten für eine Bereitstellung mehrere SLAs, zählt das speziellere vor „Alle Mitarbeitenden“.
3. Jedes Ticket speichert Service, Bereitstellung und SLA. Die Frist ergibt sich aus dem Serviceangebot.
4. Störungen nimmt das First Level Team auf, danach behebt sie das Support Team.
5. Ein SLA lässt sich erst veröffentlichen, wenn Service Owner, Support Team und First Level Team besetzt sind.
6. Ein beendetes SLA blendet die Bereitstellung aus. Offene Tickets laufen mit den alten Zusagen weiter.
7. Services pflegen alle Experten, der Kontoadmin des verantwortlichen Bereichs und der Globale Admin.

## Servicerollen

| Rolle | Besetzt mit |
| --- | --- |
| Service Owner | Person |
| Support Team | Team |
| First Level Team | Team |
| Problem Manager | Person |
| Change Manager | Person |
| Release Manager | Person |
| Knowledge Manager | Person, schaltet Knowledge-Artikel produktiv, siehe `wissen.md` |

Weitere Rollen ergänzt der Globale Admin, ohne dass Code geändert wird.

## Noch offen

- Fristen nach Servicezeit statt nach Kalenderzeit berechnen
- Preise je Serviceangebot
- Aufgaben von Problem, Change und Release Manager (eigene Ticketkategorien)
- Abhängigkeiten zwischen Services und Bereitstellungen
