# Störungen, Problems und Changes

ITIL (Version 5) legt kein festes Statusmodell fest. Die Status folgen den Aktivitäten der Praktiken Incident Management, Problem Management und Change Enablement und sind je Schritt im Flow änderbar.

| Flow | Status |
| --- | --- |
| Störung | Erfasst, In Diagnose, In Behebung, Gelöst, Geschlossen |
| Problem | Erfasst, In Analyse, Bekannter Fehler, Lösung in Arbeit, Gelöst, Geschlossen |
| Normal Change | Beantragt, In Bewertung, Im CAB (nur bei hohem Risiko), Zur Freigabe, Geplant, In Umsetzung, In Nachprüfung, Geschlossen |
| Emergency Change | Zur Freigabe durch das Emergency CAB, In Umsetzung, In Nachprüfung, Geschlossen |

- **Kein Standard Change.** Kommt eine Änderung öfter vor, macht der Change Manager am Ende eines Normal Change daraus eine Anfragevorlage, auf Wunsch mit den Umsetzungsschritten als Flow. An der Vorlage bleibt sichtbar, welcher Change sie freigegeben hat.
- Problems und Changes sind intern, Mitarbeitende sehen sie nie. Störung, Problem und Change lassen sich verknüpfen.
- Ändert sich das Risiko vor der Freigabe, berechnet SerMaTo die Schritte neu. Erledigtes bleibt erledigt.
- Der Termin kommt aus den Implementierungsfenstern, siehe `change-kalender.md`.

## BPMN

Jeder Flow lässt sich als BPMN-2.0-Modell ansehen: eingerichtete Flows, Standard-Flow eines Service, Redaktions-Flow, laufende Tickets und Vorgänge. Speichern als PDF oder als BPMN-XML mit Diagramm. Modell, Anordnung und Ausgabe stehen in `bpmn-logik.js`.
