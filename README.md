<img src="prototyp/logo.png" alt="SerMaTo" width="320">

# SerMaTo

Service Management Tool für Unternehmen: einfach, mit dem Service im Mittelpunkt und offen für alle Bereiche, nicht nur für die IT.

## Leitlinien

- **Einfach:** Anwender wählen einen Service, den Rest regelt SerMaTo.
- **Self-Service-Portal:** Mitarbeitende beschreiben ihr Anliegen, KI findet den Service, siehe `docs/portal.md`.
- **Service im Mittelpunkt:** Jede Funktion klärt ihren Bezug zum Service. Der zentrale Servicekatalog ist das Herzstück, siehe `docs/servicekatalog.md`. Jede Anfrage und jede Störung gehört zu einem Service.
- **Organisation und Support-Konten:** Die Organisation gibt Grundeinstellungen vor, darunter hat jeder Bereich ein eigenes Konto, siehe `docs/konten.md`.
- **Einfache Rechte:** Mitarbeiter, Experten und zwei Arten von Admins, siehe `docs/rollenmodell.md`.
- **Eigenes Gesicht:** Jedes Support-Konto kann ein eigenes Design und Portal-Design haben, siehe `docs/konten.md`. Zur Wahl stehen Material 3, Microsoft Fluent 2 und Apple Liquid Glass, siehe `docs/designsysteme.md`.
- **Kanäle:** Anliegen im Portal, in Microsoft Teams, Slack oder Google Chat melden und verfolgen, siehe `docs/kanaele.md`.
- **Fokus:** Eine Arbeitsliste für alles, was zu tun ist, mit Vertretungen, siehe `docs/fokus.md`.
- **Zusammenarbeit:** Mehrere Bereiche arbeiten an derselben Anfrage.
- **Nachvollziehbar:** Ein lückenloser Audittrail ermöglicht FlowIQ, das Process Mining von SerMaTo, siehe `docs/audittrail.md`.
- **Passende Formulare:** Je nach Service erscheinen Zusatzfelder im Ticket, siehe `docs/formulare.md`.
- **Nachrichten:** Öffentlich und intern, direkt im Ticket, siehe `docs/nachrichten.md`.
- **Organisationen:** Interne und externe Service Provider, siehe `docs/organisationen.md`.
- **Ansichten:** Tabelle, Liste und Karten, gespeichert und geteilt, siehe `docs/ansichten.md`.
- **Drei Sprachen:** Deutsch, Englisch, Französisch, auch für Inhalte, siehe `docs/sprachen.md`.
- **Barrierefrei:** Ziel WCAG 2.2 AA und EN 301 549, siehe `docs/barrierefreiheit.md`.
- **Flows:** Schritte, Genehmigungen und Bedingungen für jedes Objekt, siehe `docs/flows.md`.
- **Wissen:** Knowledge-Artikel mit Redaktions-Flow, siehe `docs/wissen.md`.
- **Lernen:** Learning Nuggets mit drei Fragen, siehe `docs/lernen.md`.
- **Störungen, Problems, Changes:** Flows nach ITIL, als BPMN und PDF, siehe `docs/aenderungen.md`.
- **Change-Kalender:** Changes, Services und Ressourcen, mit Konflikten und Terminsuche, siehe `docs/change-kalender.md`.
- **Resilience:** Digitale operationale Resilienz nach DORA, siehe `docs/resilience.md`.
- **Pulse:** Meldungen für genau die richtigen Menschen, siehe `docs/pulse.md`.
- **Kontaktkarte:** Tickets am Telefon aufnehmen, Beschwerden und Lob, siehe `docs/kontaktkarte.md`.
- **Stammdaten und CMDB:** siehe `docs/stammdaten.md`.
- **Texte und Anhänge:** offenes Format für Schnittstellen, siehe `docs/inhalte.md`.
- **Servicequalität:** Nutzen, Leistungssicherheit, Nachhaltigkeit und Nutzungserlebnis an einem Ort, siehe `docs/servicequalitaet.md`.
- **Automatisierung:** Flows lösen Webhooks aus und warten auf Antworten, siehe `docs/flows.md`.
- **Sicherheit und Federation:** Tickets nur für beteiligte Teams, Zusammenarbeit zwischen Konten nach Genehmigung, siehe `docs/sicherheit.md`.
- **Vorschau:** Jeder Name führt zum Datensatz, siehe `docs/vorschau.md`.
- **Zeiten:** Aufwände auf jede Aktivität buchen, mit Prozent je Tag und Woche, siehe `docs/zeiten.md`.
- **Projekte:** Budget, Retainer oder Time and Material, mit Schnittstelle zur Abrechnung, siehe `docs/projekte.md`.
- **Urlaub und Krankmeldungen:** Antrag, Genehmigung, Urlaubskonto, siehe `docs/abwesenheit.md`.
- **Kosten verstehen:** Service Owner ermitteln, was ihre Services kosten, siehe `docs/servicekosten.md`.
- **Hosting in Deutschland.**
- **Design:** Google Material 3 mit M3 Expressive als Standard, je Konto wahlweise Microsoft Fluent 2 oder Apple Liquid Glass, siehe `docs/designsysteme.md`.

## Stand

`prototyp/index.html` ist ein klickbarer Prototyp mit Beispieldaten. Er läuft ohne Installation im Browser. Eingaben bleiben nur in diesem Browser; es gibt noch keinen Server, keine Anmeldung und keine Datenbank.
