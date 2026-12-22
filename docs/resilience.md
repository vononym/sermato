# Resilience

Digitale operationale Resilienz nach DORA, als zusätzliche Sicht auf vorhandene Objekte. SerMaTo unterstützt die Arbeit, es **bescheinigt keine Konformität**. Umsetzung, Kontrollen, Nachweise und Wirksamkeit stehen deshalb überall getrennt.

## Grundsätze

- **Service im Mittelpunkt:** Jede Geschäftsfunktion, jedes Risiko, jede Kontrolle, Maßnahme, jeder Vertrag, Plan, Test, jedes Audit und jede Cyberbedrohung gehört zu mindestens einem Service oder ausdrücklich zu allen. Ohne eigene Angabe leitet `svcVon()` ihn ab, der genaueste Bezug zählt: Service, CI, Dienstleister, dann Funktion, Risiko, Kontrolle oder Plan. Speichern ohne Bezug geht nicht, Altbestand erscheint als Lücke. Die Serviceseite zeigt alles zu diesem Service.
- Ein Service kann selbst eine **Geschäftsfunktion** sein (`fkt.gf`). Der Schalter steht am Service, Name und Konto kommen immer von dort.
- Ein Konto nimmt teil, wenn es in seinen Einstellungen **Resilience-relevant** ist (`acc.res`). Ausschalten löscht nichts.
- Unbekannt ist nie 0 und nie „nein“. Priorität und SLA entscheiden nicht über die regulatorische Einstufung.
- Alle Schwellen und Fristen stehen mit Fundstelle und Regelfassung in `resilienz-recht.js`, nirgends sonst.

## Keine doppelten Daten

| Regulatorischer Begriff | Objekt in SerMaTo | Ergänzung |
| --- | --- | --- |
| IKT-Drittdienstleister | Organisation | `S.re.dl[org]` |
| IKT-Asset | Configuration Item | `ci.rz` |
| IKT-Vorfall | Störung | `r.reg` |
| Änderung | Normal und Emergency Change | `r.chg`, `r.fen`, `r.auf` |
| Schulung | Learning Nugget | Verknüpfung in der Kontrolle |
| Geschäftsfunktion, Risiko, Kontrolle, Maßnahme, Vertrag, Plan, Test, Audit | neu | `S.re.fkt`, `risk`, `ktr`, `mass`, `vertr`, `plan`, `test`, `audit` |
| Weitere Abhängigkeit | neu | `S.re.bez` mit Quelle und Stand |
| Registerstand, eingefrorener Auditstand | neu | `S.re.reg`, `S.re.arch`, versiegelt mit SHA-256-Kette |

## Rollen

Geschäftsleitung, Compliance, IKT-Risikomanagement, Informationssicherheit, Meldeverantwortung, Geschäftsfortführung, Dienstleistermanagement, Interne Revision, je Konto oder überall. Der Globale Admin vergibt sie, sieht dadurch aber keine Inhalte. Vier Augen gelten für Einstufung, Auswirkungsanalyse, Risikoakzeptanz, Meldungen, Pläne, Testergebnisse und Wirksamkeit.

## Rechtsgrundlagen

Geprüft am 22.12.2026 an Zweitveröffentlichungen der Amtsblatttexte. Vor dem Einsatz muss eine Juristin oder ein Jurist sie bestätigen.

| Quelle | Genutzt für |
| --- | --- |
| Verordnung (EU) 2022/2554 (DORA) | Anforderungen, Vertragsinhalte nach Art. 30 |
| Del. VO (EU) 2024/1772 | Klassifizierung, Schwellen, Cyberbedrohungen, wiederkehrende Vorfälle |
| Del. VO (EU) 2025/301 | Fristen: 4 Stunden, 24 Stunden, 72 Stunden, 1 Monat, Verschiebung an Wochenenden und Feiertagen |
| DVO (EU) 2025/302 | Felder der Meldungen |
| DVO (EU) 2024/2956 mit Berichtigung | Tabellen des Informationsregisters |

## Umsetzungsmatrix

| Anforderung | Automatisch | Von Menschen zu bewerten |
| --- | --- | --- |
| Governance, Art. 5 | Rollen, vier Augen, Audittrail | Verantwortung der Leitung, Strategie |
| Rahmen, Art. 6, 16 | Lücken, Kennzahlen, Berichte | Eignung des Rahmens, Ausnahmen |
| Identifizieren, Art. 8 | Abhängigkeiten, abgeleitete Kritikalität, Altsysteme, überfällige Bewertungen | Einstufung als kritisch oder wichtig |
| Schutz und Changes, Art. 9 | Sperre ohne Rückfallplan, Testplan, Testergebnis, Sicherheitsbewertung und Trennung der Personen, Change-Kalender | Qualität der Nachweise |
| Reaktion, Art. 11, 12 | Fälligkeit von Plänen und Tests, verschlüsselte Notfallmappe | Inhalt der Pläne |
| Lernen, Art. 13 | Pflicht-Nuggets, Nachbetrachtung | Lehren aus Vorfällen |
| Kommunikation, Art. 14 | Pulse mit Kenntnisnahme, Portal | Krisenkommunikation |
| Vorfälle, Art. 17 bis 23 | Vorschlag zur Einstufung, Fristen, fehlende Angaben, Meldungsentwurf | Einstufung, Übermittlung an die Aufsicht |
| Tests, Art. 24 bis 27 | Planung, Wiederholung, Abweichung vom Wiederanlaufziel | Durchführung, bedrohungsorientierte Tests |
| Dienstleister, Art. 28 bis 30 | Informationsregister, Vertragsprüfung, Konzentration, Ketten | Eignung, Exit-Strategie, Ersetzbarkeit |

NIS2, ISO 27001, ISO 22301, BSI IT-Grundschutz und interne Vorgaben lassen sich einschalten. Anforderungen liefert SerMaTo nur für DORA mit, für die anderen trägst du eigene ein.

## Laufende Kontrollen mit FlowIQ

Genehmigung vor Umsetzung, Tests vor Umsetzung, Trennung der Personen, Einstufung innerhalb der eingestellten Zeit, fristgerechte Meldungen, Dienstleisterprüfung, Maßnahmen, Kontrollprüfungen. Ergebnis je Fall: erfüllt, mögliche Abweichung, bestätigte Abweichung, zu wenig Daten. Bewertet werden Abläufe, nie Personen.

## Phasen

1. Rechtswerte und Logik mit Tests, 2. Objekte und Abhängigkeiten, 3. Vorfälle und Meldungen, 4. Register, Verträge, Dienstleister, 5. Pläne, Tests, Audits, 6. Changes, FlowIQ, Pulse, Fokus. Alle sechs sind im Prototyp umgesetzt. Offen ist Phase 7: Server, echte Anmeldung, Schnittstellen.

## Tests

`tests/resilienz.test.js` mit 31 Tests zu den 24 Akzeptanzkriterien, dazu Klicktests für alle Seiten, 320 Pixel Breite, drei Sprachen und Prüfungen mit axe.

## Noch nicht unterstützt

- Übermittlung an Behörden. Ein Export gilt nicht als Meldung.
- xBRL-Paket und Excel-Vorlage der BaFin. Es gibt Excel und CSV mit den amtlichen Tabellen- und Spaltencodes.
- Konsolidierung über mehrere Unternehmen, mehrere Speicherländer je Zeile, Zweigniederlassungen in der Oberfläche
- Auswahllisten der Meldeformulare, zum Beispiel Vorfallarten: bisher freier Text
- Besonders geschützter Ablauf für bedrohungsorientierte Penetrationstests
- Feiertage außerhalb Deutschlands und regionale Feiertage: von Hand eintragen
- Schnittstellen zu SIEM, Monitoring oder Discovery, automatische Aufbewahrung und Löschung

## Technische Einschränkungen

Der Prototyp hat keinen Server. Rechte, Vier-Augen-Prinzip und Unveränderbarkeit sind nachgebildet. Die Prüfsummen machen Änderungen erkennbar, verhindern sie aber nicht.
