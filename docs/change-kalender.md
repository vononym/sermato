# Change-Kalender

Er zeigt, was wann geändert wird, welche Services das trifft und wo es eng wird. Er ist kein allgemeiner Aufgabenkalender: Die Vorbereitung eines Change bleibt draußen, sichtbar ist nur die eigentliche Umsetzung.

## Grundsätze

- **Einträge werden nie gespeichert.** Sie entstehen jedes Mal aus dem Change. Es gibt keinen zweiten Datenbestand, der veralten kann.
- Fünf Zeiträume bleiben getrennt: Bearbeitung des Change, Implementierungsfenster, tatsächliche Umsetzung, geplante Auswirkung, tatsächliche Auswirkung.
- Eine mögliche Auswirkung ist nie eine geplante Unterbrechung. Sie ist gestrichelt, standardmäßig ausgeblendet und zählt in keiner Summe.
- Ein Wartungsfenster erlaubt Änderungen. Es heißt nicht, dass ein Service ausfällt.
- Nicht jede Überschneidung ist ein Konflikt. Gemeldet wird nur, was gemeinsame Services, CIs, Abhängigkeiten, Personen oder Ressourcen hat.
- Jeder Konflikt, jedes Fenster und jede Auswirkung nennt die betroffenen Services.

## Datenmodell

| Ort | Inhalt |
| --- | --- |
| `r.fen` am Change | Implementierungsfenster: Titel, Beginn, Ende, Team, Umsetzungsstand, tatsächliche Zeiten, Verlauf der Verschiebungen, Ausnahmen, Veröffentlichung |
| `r.auf` am Change | Aufgaben der Umsetzung: Art, Fenster, Zeiten, Spielraum, Reihenfolge, Team, Personen, Aufwand, Ressourcen, Dienstleister, CIs, Serviceumgebungen, Serviceangebote, Kalenderrelevanz |
| `a.wirk` an der Aufgabe | beliebig viele Serviceauswirkungen: Art, fest geplant oder nur möglich, Service, Funktion, Konsumenten, Standort, Zeiten, Schweregrad, Wahrscheinlichkeit, Alternative |
| `r.gh` | frühere Genehmigungen, die durch eine Verschiebung erneut nötig wurden, mit Grund |
| `S.kz` | Wartungsfenster, Änderungssperrzeiten, geschäftskritische Zeiträume, Nichtverfügbarkeiten |
| `S.kf` | Konfliktakte mit Kennung `KON-0001`, Status und vollständigem Verlauf |
| `S.kal` | Rechte und Regeln, `S.kals` die zuletzt gewählte Darstellung je Person |
| `ci.verb`, `ci.vrol`, `ci.hang` | redundanter Verbund, Rolle im Verbund, benötigte CIs |
| `svc.hang` | Services, ohne die ein Service nicht funktioniert |

Die Schritte im Flow des Change (`r.parts`) bleiben, wie sie sind: Sie steuern Bewertung, Genehmigung und Abschluss. Die Aufgaben in `r.auf` beschreiben die Umsetzung selbst.

## Ansichten

Changes, Services und Ressourcen nutzen dieselben Daten. Jede gibt es als Tag, Woche, Monat, Agenda, Zeitachse und Swimlanes, mit 20 Filtern, Suche, Gruppierung und gespeicherten Ansichten (`ansichten.md`). Farben kommen aus `KFARB`, dazu immer Symbol, Muster und Text.

Kalenderrelevanz ohne eigene Einstellung: Implementierung im Change-Kalender, alles mit Auswirkung im Servicekalender, Implementierung, Test, Rückfall und alles mit Personen oder Ressourcen im Ressourcenkalender.

## Konflikte

Hinweis, Warnung, kritisch, blockierend. Geprüft werden:

- **Zeit:** Sperrzeit, außerhalb des Wartungsfensters, geschäftskritischer Zeitraum
- **Service:** dieselbe Serviceumgebung, derselbe Service, voneinander abhängige Services, überschneidende Unterbrechungen, zugesagte Servicezeit und Lösungszeit, Wiederanlaufziel
- **Technik:** dasselbe CI, redundanter Verbund, Primär- und Ausfallsystem, gemeinsame Infrastruktur, technische Abhängigkeit
- **Ressourcen:** Person doppelt, Team zu klein, Abwesenheit, exklusive Ressource, Dienstleister, Team oder CI nicht verfügbar
- **Prozess:** fehlende Genehmigung, Voraussetzungen, Reihenfolge, gleichzeitige Tests, fehlende Pflichtnachweise

Nach einer Änderung werden nur die betroffenen Changes neu geprüft, sonst einmal je Stunde die nächsten 60 Tage. Ein Konflikt verschwindet nie: Er wird „Aufgelöst“, mit Grund. Ändern sich Zeit oder Schwere, verliert eine akzeptierte Abweichung ihre Gültigkeit. Ab „kritisch“ muss eine zweite Person sie genehmigen. Blockierende Konflikte verhindern den Beginn der Umsetzung.

## Auswirkungen über Abhängigkeiten

`betroffen()` folgt dem einen Abhängigkeitsgraphen (`REM.kanten()`) rückwärts und zeigt immer den Weg. Kreise enden von selbst.

| Stand | Bedeutung |
| --- | --- |
| Bestätigt | am Change eingetragen |
| Abgeleitet, möglich | ergibt sich aus einer Abhängigkeit |
| Redundanz fängt es voraussichtlich ab | ein anderes CI im Verbund bleibt in Betrieb |
| Unbekannt | direkt betroffen, aber noch keine Auswirkung angegeben |

## Verschieben und Genehmigung

Mit der Maus ziehen oder „Verschieben“ wählen. Vor dem Speichern zeigt die Vorschau neue und entfallende Konflikte, verletzte Spielräume und ob eine neue Genehmigung nötig ist. Wann das der Fall ist, stellt der Globale Admin ein. Eine Genehmigung wird nie still entwertet: Der Schritt öffnet sich wieder, der Grund steht im Ticket, im Audittrail und im Fokus.

Die Terminsuche schlägt bis zu fünf Termine vor, mit Vorteilen und Risiken. Sie verschiebt nichts von allein.

## Wartungsfenster und Sperrzeiten

Einmalig, an Wochentagen (auch alle n Wochen), am n-ten Wochentag im Monat oder Quartal, an einem Monatstag, an eigenen Terminen. Gerechnet wird in der Ortszeit der Regel. Fällt die Startzeit in die Lücke der Sommerzeit, beginnt das Fenster direkt danach; in der doppelten Stunde im Herbst gilt die erste.

Sperrzeiten erlauben nichts, nur Notfalländerungen, nur Änderungen ohne Auswirkung oder nur mit zusätzlicher Genehmigung. „Nur Standardänderungen“ gibt es nicht, weil SerMaTo keinen Standard Change kennt.

## Rechte

Zwölf getrennte Rechte, einstellbar unter „Regeln und Rechte“ für: alle Experten, Konto des Service und beteiligte Bereiche, zuständige Teams, Change Manager, Service Owner, Kontoadmin, Emergency CAB. Wer einen Change nicht sehen darf, sieht nur belegte Zeit, auch in Konflikten. Niemand genehmigt seine eigene Ausnahme oder Abweichung.

## Verbindungen

- **Fokus:** Ausnahme oder Abweichung genehmigen, Konflikt lösen, Auswirkung bestätigen, Fenster überprüfen, Nachweis ergänzen, eigene Verfügbarkeit bestätigen, erneut genehmigen, Konsumenten informieren. Feste Kennungen verhindern doppelte Aufgaben.
- **Pulse und Portal:** sieben Mitteilungen von der Ankündigung bis zur Absage. Öffentlich wird nur, was im Mitteilungsdialog steht, und nur nach der Genehmigung. Konsumenten sehen Service, Art, Zeit, Text, Alternative und Kontakt unter „Geplante Wartungen“.
- **Resilience:** kritische Geschäftsfunktionen, Pflichtnachweise, Dienstleister, Wiederanlaufziele, ohne eigene Datensätze.
- **FlowIQ:** Plan gegen Wirklichkeit, nur aus Ereignissen des Audittrails. Fenster ohne eingetragene Zeiten werden als fehlend ausgewiesen.

## Architektur

`kalender-logik.js` enthält alle Regeln ohne Oberfläche, `kalender.js` die Ansichten, `kalender-handeln.js` die Dialoge, `kalender-daten.js` erfundene Beispiele. Ein Index nach Monaten sorgt dafür, dass ein Monat nur seine eigenen Changes abfragt; auf dem Server entspricht das einem Index auf Beginn und Ende.

## Tests

`tests/kalender.test.js` deckt die Akzeptanzkriterien ab, darunter Zeitumstellung, inkrementelle gegen volle Prüfung und die Geschichte aufgelöster Konflikte. Kriterium 10 (Portal) und 15 (gespeicherte Ansichten) sind per Klicktest geprüft.

## Grenzen

- Konflikt- und Rechteprüfung laufen im Prototyp im Browser, im Produkt gehören sie auf den Server.
- Abwesenheiten kommen aus den eingetragenen Vertretungen. Arbeitszeitmodelle gibt es nicht, die Auslastung rechnet mit 8 Stunden je Werktag.
- Servicezeiten werden aus dem Text des Serviceangebots gelesen, zum Beispiel „Mo bis Fr, 8 bis 17 Uhr“. Andere Formulierungen bleiben ohne Prüfung.
- Ziehen geht mit der Maus, auf Touchgeräten über „Verschieben“.
- Keine Übergabe an Outlook oder andere Kalender, keine E-Mails.
