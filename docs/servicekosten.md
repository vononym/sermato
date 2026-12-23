# Service Cost Calculator

Hilft Service Ownern, die Kosten eines Services zu finden, zu belegen, zu berechnen und aktuell zu halten. Umgesetzt ist Phase 1 der Spezifikation im Prototyp. Ziel ist Transparenz, nicht nur eine Zahl.

## Aufbau

| Datei | Aufgabe |
| --- | --- |
| `prototyp/kosten-rechnen.js` | Rechenlogik ohne Oberfläche, läuft später unverändert auf dem Server |
| `prototyp/kosten-texte.js` | alle Beschriftungen, Fragen und Meldungen, vorbereitet für weitere Sprachen |
| `prototyp/kosten.js` | Ansichten, Rechte, Freigabe |
| `tests/kosten.test.js` | Tests, Aufruf: `node --test tests/*.test.js` |

## Rechenregeln

1. Unbekannt ist nie 0. Positionen ohne Betrag fehlen in der Summe und werden als offen gezählt.
2. Laufende Kosten werden auf Monat und Jahr umgerechnet.
3. Bei einmaligen Kosten werden drei Dinge getrennt: tatsächliche Ausgabe, Abschreibung und Verteilung. Ins Jahr zählt nur Abschreibung oder Verteilung.
4. Kosten je Einheit = Jahreskosten ÷ Zeiträume im Jahr ÷ Menge je Zeitraum.
5. Der Risikozuschlag steht neben den Kosten. In den Preisvorschlag fließt er nur ein, wenn das angehakt ist.
6. Aufschlag: Kosten × (1 + Satz). Marge: Kosten ÷ (1 − Satz), nur unter 100 %.
7. Eine Quelle darf je Geschäftsjahr zu höchstens 100 % verteilt sein. Kreise zwischen Services sind gesperrt.
8. Gerundet wird auf 4 Nachkommastellen, angezeigt auf 0 oder 2.

Kontrollrechnung „Digital Workplace“: 23.000 € laufend im Monat, 24.000 € einmalig auf 36 Monate, 500 Nutzer. Ergebnis: 284.000 € im Jahr, 47,33 € je Nutzer und Monat, bei 15 % Marge 55,69 €.

## Rechte

| | Service Owner | Kontoadmin (eigenes Konto), Globaler Admin | Leser | Andere |
| --- | --- | --- | --- | --- |
| Modell sehen | eigene Services | ja | ja | nein |
| Einzelne Personalkosten sehen | ja | ja | nur Summe | nein |
| Anlegen, bearbeiten, einreichen, Leserechte vergeben | ja | nein | nein | nein |
| Freigeben, zurückweisen | nein | ja, nicht bei selbst eingereichten | nein | nein |
| Exportieren | ja | ja | nein | nein |

Weil der Service Owner vertrauliche Kosten sieht, setzen ihn nur er selbst, der Kontoadmin oder der Globale Admin. Wer für eine offene Frage eingetragen ist, sieht nur die Frage und keine Beträge.

## Status

Entwurf → In Prüfung → Freigegeben → Ersetzt → Archiviert. Freigegebene Modelle sind unveränderbar, Änderungen brauchen eine neue Version. Bei der Freigabe werden Ergebnis und Quellen festgehalten. Alle Schritte stehen im Audittrail.

## Datenmodell für den Server

| Tabelle | Inhalt | Wichtige Regeln |
| --- | --- | --- |
| `service_cost_model` | Version einer Kalkulation | Fremdschlüssel auf Service, optional Angebot und Serviceumgebung. Eindeutig: Service, Angebot, Serviceumgebung, Szenario, Version |
| `service_cost_item` | einzelne Position | gehört zu genau einem Modell, Beträge als `NUMERIC(18,4)`, Betrag darf leer sein |
| `cost_discovery_question` | Frage der Ermittlung | Kategorie, Reihenfolge, aktiv |
| `cost_discovery_response` | Antwort, Verantwortlicher, Hinweis | eindeutig je Modell und Frage |
| `cost_allocation` | Umlage | Quelle: Modell oder `cost_source`, manuelle Werte nur mit Begründung |
| `cost_source` | Vertrag, Rechnung, ERP-Beleg, Schätzung | im Prototyp noch Felder der Position |
| `cost_scenario` | abweichende Annahmen | im Prototyp ein Feld des Modells |
| `cost_model_approval` | Einreichung und Entscheidung | nur anhängen |
| `cost_category` | eigene Kategorien | je Mandant |

Migrationen: Tabellen anlegen, Fragen einspielen, Auslöser gegen Änderungen an freigegebenen Modellen, Rechte je Rolle. Alle Rechenregeln und Rechte prüft der Server noch einmal.

## Grenzen des Prototyps

- Speicherung nur im Browser, keine echte Rechteprüfung, daher keine echten Kosten eintragen
- Belege als Link oder Fundstelle, noch kein Hochladen von Dateien
- Eine Währung je Modell. Quellen in anderer Währung werden von Hand eingetragen
- Export als CSV, die Excel öffnet, keine .xlsx-Datei
- Umlageschlüssel werden eingegeben, nicht aus Ticketzahlen übernommen
- SerMaTo kennt noch keine Abhängigkeiten zwischen Services, deshalb werden unterstützende Services von Hand gewählt

## Nächste Phasen

- **Phase 2:** automatische Übernahme unterstützender Services, Szenarien nebeneinander mit änderbaren Annahmen, eigene Fragenkataloge
- **Phase 3:** ERP, Verträge, Anlagen, Plan-Ist-Vergleich, Verbrauchsdaten, Showback und Chargeback, geplante Prüfungen

## Wirtschaftlichkeit

Bei den Servicekosten steht, was Zeitverlust und Verbesserungen bedeuten könnten. Grundlage sind Messwerte und eingetragene Annahmen. Fehlt eine Angabe, bleibt das Ergebnis leer.
