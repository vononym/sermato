# Rollenmodell

Zugriffsrollen regeln, was jemand in SerMaTo darf. Sie bauen aufeinander auf. Servicerollen wie Service Owner sagen dagegen, wer für einen Service zuständig ist, siehe `servicekatalog.md`.

- **Mitarbeiter:** alle in der Organisation
  - **Experte:** wer an mindestens einer Serviceerbringung beteiligt ist
    - **Konto-Designer:** Unterrolle, gestaltet Formulare, Flows, Redaktions-Flow und Design des eigenen Kontos, siehe `formulare.md`
    - **Service Owner:** Unterrolle, führt die Kostenmodelle der eigenen Services, siehe `servicekosten.md`
  - **Admin**
    - **Kontoadmin:** verwaltet das eigene Konto
    - **Globaler Admin:** verwaltet alles

## Wer darf was

| | Mitarbeiter | Experte | Kontoadmin | Globaler Admin |
| --- | --- | --- | --- | --- |
| Self-Service-Portal: Services bestellen, Störungen melden, eigene Tickets | ja | ja | ja | ja |
| Alle Tickets sehen und bearbeiten, Bereiche dazuholen | nein | ja | ja | ja |
| Services, Serviceumgebungen, Angebote, SLAs, Servicerollen besetzen | nein | alle | eigenes Konto | alle |
| FlowIQ und Audittrail | nein | nein | Tickets mit Beteiligung des eigenen Kontos | alle |
| Personen, Teams, Zugriffsrollen | nein | nein | eigenes Konto | alle |
| Knowledge-Artikel vorschlagen | nein | ja | ja | ja |
| Knowledge-Artikel produktiv schalten | nein | nur Knowledge Manager des Service | nur als Knowledge Manager | nur als Knowledge Manager |
| Formulare, Anfragevorlagen, Flows, Redaktions-Flow | nein | nur Konto-Designer, eigenes Konto | eigenes Konto | alle |
| Einstellungen und Design | nein | nur Konto-Designer, eigenes Konto | eigenes Konto | Organisation und alle |
| Kostensätze | nein | nein | eigenes Konto | alle |
| Konten, Servicekategorien, Liste der Servicerollen | nein | nein | nein | ja |
| Globale Admins ernennen | nein | nein | nein | ja |

Rechte addieren sich: Ein Kontoadmin, der auch Experte ist, darf beides.

Vertretungen, auch für Kontoadmin und Konto-Designer, stehen in `fokus.md`.

## Regeln

1. **Experte wird man automatisch**, nicht durch Zuweisung (Ausnahme: Konto-Designer ernennt der Admin): über ein Team, das bei einem Service Support oder First Level ist, oder über eine persönliche Servicerolle. Entfällt die letzte Beteiligung, entfällt die Rolle.
2. Ein Kontoadmin gehört immer zu einem Konto.
3. Mindestens ein Globaler Admin muss bleiben.
4. Jede Änderung an Rechten steht im Audittrail.

## Noch offen

- Weitere Unterrollen für Experten
- Experten auf eigene Services oder eigenes Konto begrenzen. Zurzeit darf jeder Experte alle Services ändern und über Servicerollen weitere Personen zu Experten machen.
- Sensible Tickets, z. B. aus dem Personalbereich, nur für beteiligte Bereiche sichtbar machen
- Vertretungen und Anmeldung über das Firmenkonto (Single Sign-on)

## Zusätzliche Rechte in Modulen

- **Resilience** hat eigene Rollen. Ohne sie sieht niemand Inhalte, auch kein Globaler Admin, siehe `resilience.md`.
- **Change-Kalender** hat zwölf einzeln einstellbare Rechte, siehe `change-kalender.md`.

## Rechte rund um Qualität und Zusammenarbeit

| Was | Wer |
| --- | --- |
| Serviceziele, Versionen, Umfragen, Service Journeys, Verbesserungen | Service Owner und die für das Service Level zuständige Servicerolle |
| Kennzahlenbibliothek | Globaler Admin |
| Federation beantragen und genehmigen | Service Owner |
| Advanced Security einschalten | Kontoadmin, Globaler Admin |
| Status über die Statusleiste setzen, Tickets gruppieren | Zuständige Teams des Tickets |
| Automatisierungen einstellen | Wer den Flow bearbeiten darf |
| Fehlgeschlagene Automatisierung abschließen | Zuständige des Schritts |
| Icon einer Organisation | Wer die Organisation bearbeiten darf |
