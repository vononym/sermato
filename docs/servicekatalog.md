# Servicekatalog

Der zentrale Servicekatalog ist das Herzstück von SerMaTo. Jedes Ticket, ob Serviceanfrage oder Störung, bezieht sich auf einen Service.

## Begriffe

| Begriff | Bedeutung | Beispiel |
| --- | --- | --- |
| **Service** | Eintrag im Katalog mit Beschreibung, Rollen und Flow. Nur intern sichtbar. | Netzwerkdruck |
| **Serviceumgebung** | Konkrete Form, in der ein Service läuft (in anderen Tools „Service-Instanz“, englisch „Service Environment“). Darauf beziehen sich Störungen. | Netzwerkdruck Hamburg |
| **Serviceangebot** | Leistungsumfang und Zusagen: Servicezeit, Frist für Anfragen, Frist für Störungen | Premium Netzwerkdruck (inkl. Farbe und A3) |
| **SLA** | Verbindet eine Serviceumgebung mit einem Serviceangebot für eine Gruppe von Konsumenten. Erst dadurch ist sie veröffentlicht. | Premium Netzwerkdruck in Hamburg für VIPs |

Alle vier haben einen eigenen, vollständigen Namen. Den Namen des SLA schlägt SerMaTo aus Angebot, Serviceumgebung und Gruppe vor.

Ein Service hat beliebig viele Serviceumgebungen und Serviceangebote. Ein SLA gehört zu genau einer Serviceumgebung und einem Serviceangebot.

**Configuration Items** hängen an Serviceumgebungen, siehe `wissen.md`. Die Schritte einer Anfrage legt ein Flow fest, sonst der Standard-Flow des Service, siehe `flows.md`.

## Servicekategorien

- Kategorien stehen vor den Services und haben höchstens zwei Stufen, z. B. Infrastruktur › Drucken.
- Jeder Service gehört zu höchstens einer Kategorie der ersten oder zweiten Stufe. Ohne Kategorie steht er im Portal auf der ersten Ebene. So zählt er in Auswertungen nur einmal. Soll ein Service unter weiteren Begriffen auffindbar sein, lösen das später Suchbegriffe, nicht eine zweite Kategorie.
- Der Globale Admin legt Kategorien an, benennt sie um und löscht leere. Den Service ordnen Experten zu.
- „Servicekategorie“ ist nicht „Ticketart“ (Serviceanfrage, Störung).

## Anfragevorlagen

Jeder Service hat mindestens eine Anfragevorlage. Sie legt fest, was angefragt wird und welches Formular im Ticket erscheint, siehe `formulare.md`. Die Reihenfolge der Schritte übernimmt sie vom Service.

## Regeln

1. Konsumenten sehen nie den Service selbst, nur Serviceumgebungen mit aktivem SLA für ihre Gruppe.
2. Gelten für eine Serviceumgebung mehrere SLAs, zählt das speziellere vor „Alle Mitarbeitenden“.
3. Jedes Ticket speichert Service, Serviceumgebung und SLA. Die Frist ergibt sich aus dem Serviceangebot.
4. Störungen nimmt das First Level Team auf, danach behebt sie das Support Team.
5. Ein SLA lässt sich erst veröffentlichen, wenn Service Owner, Support Team und First Level Team besetzt sind.
6. Ein beendetes SLA blendet die Serviceumgebung aus. Offene Tickets laufen mit den alten Zusagen weiter.
7. Services pflegen alle Experten, der Kontoadmin des verantwortlichen Bereichs und der Globale Admin.

## Servicerollen

First Level Team und Support Team lassen sich je Serviceumgebung überschreiben, sonst gilt das Team des Service. Laufende Tickets behalten ihr Team.

| Rolle | Besetzt mit |
| --- | --- |
| Service Owner | Person |
| Support Team | Team |
| First Level Team | Team |
| Problem Manager | Person |
| Change Manager | Person |
| Release Manager | Person |
| Knowledge Manager | eine oder mehrere Personen, schalten Knowledge-Artikel produktiv, siehe `wissen.md` |

Weitere Rollen ergänzt der Globale Admin, ohne dass Code geändert wird.

## Mitgelieferter Service

Jede Installation bringt in der IT den Service **SerMaTo** (Kategorie Service Management) mit der Serviceumgebung „SerMaTo Produktiv“, Serviceangebot und SLA mit. Die Anfragevorlage **Neuer Service** fragt die Servicerollen ab. Der genannte Service Owner bekommt die erste Aufgabe, bestimmt das Support Team, beschreibt den Service und legt ihn direkt aus dem Ticket an. Formular und Flow sind frei änderbar.

Jeder Service hat einen Service Provider, siehe `organisationen.md`.

## Noch offen

- Fristen nach Servicezeit statt nach Kalenderzeit berechnen
- Preise je Serviceangebot
- Aufgaben von Problem, Change und Release Manager (eigene Ticketkategorien)
- Abhängigkeiten zwischen Services und Serviceumgebungen

## Bezug zum Service

Alles in SerMaTo hängt an einem Service, direkt oder nachvollziehbar abgeleitet: Tickets, Problems, Changes, Wissen, Learning Nuggets, CIs, Kosten, Risiken, Kontrollen, Maßnahmen, Verträge, Pläne, Tests, Audits, Konflikte. Die Serviceseite führt es zusammen: SLAs, Umgebungen, Angebote, CIs, Wissen, Geschäftsfunktion, Risiken, geplante Änderungen, Abhängigkeiten, offene Tickets und Kosten.

## Typ der Vereinbarung

Jedes SLA bekommt beim Anlegen genau einen Typ:

| Typ | Englisch | Bedeutung |
| --- | --- | --- |
| Leistungsvereinbarung | Outbound SLA | Leistung gegenüber einem Kunden |
| Bezugsvereinbarung | Inbound SLA | Leistungsbezug von einem externen Anbieter |
| Unterstützungsvereinbarung | Supporting SLA | Leistungsbezug von einem internen Serviceanbieter |

- Nur Leistungsvereinbarungen machen einen Service für Konsumenten sichtbar.
- Bezugs- und Unterstützungsvereinbarungen decken Serviceumgebungen anderer Services ab und erscheinen als Abhängigkeit in `REM.kanten()`.
- Ob ein Anbieter extern ist, kommt aus der Organisation des Service und wird geprüft.

## Versionen, Ziele und Abdeckung

Serviceziele stehen in den Versionen des Serviceangebots, die Abdeckung am SLA, siehe `servicequalitaet.md`.

## Services aus der Liste

`prototyp/services-it.js` enthält die Services aus der gelieferten Excel-Liste. „Drucken“ und „E-Mail“ gab es im Katalog schon, sie wurden nicht doppelt angelegt.
