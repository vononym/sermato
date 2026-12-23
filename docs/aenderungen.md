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

## Auswirkung einer Störung

Pflichtangabe bei jeder Störung, Standard ist **Niedrig**. Logik in `prototyp/auswirkung-logik.js`.

| Auswirkung | Bedeutung |
| --- | --- |
| Niedrig | Service für einen Benutzer beeinträchtigt |
| Medium | Service nicht verfügbar für einen Benutzer |
| Hoch | Service für einige Benutzer beeinträchtigt |
| Top | Service nicht verfügbar für einige Benutzer |

- **Automatisch hochstufen:** Sind zwei oder mehr Störungen an derselben Serviceumgebung offen, wird aus Niedrig Hoch und aus Medium Top, bei allen offenen Störungen dort. Geprüft wird beim Melden, bei „Betrifft mich auch“, beim Weiterleiten an eine andere Serviceumgebung und beim Wiederöffnen. Wer gemeldet hat, spielt keine Rolle.
- **Im Audittrail** steht „Auswirkung automatisch hochgestuft“ von „System“, mit altem und neuem Wert, der Zahl der offenen Störungen und dem auslösenden Ticket. Auch die erste Angabe und jede Änderung von Hand stehen dort.
- Ändern können Zuständige des Tickets mit Begründung. Von selbst zurückgestuft wird nie.
- „Betrifft mich auch“ übernimmt die Auswirkung des ersten Tickets.
- Störungen aus der Zeit vor diesem Feld gelten als Niedrig.

## BPMN

Jeder Flow lässt sich als BPMN-2.0-Modell ansehen: eingerichtete Flows, Standard-Flow eines Service, Redaktions-Flow, laufende Tickets und Vorgänge. Speichern als PDF oder als BPMN-XML mit Diagramm. Modell, Anordnung und Ausgabe stehen in `bpmn-logik.js`.

## Status über die Statusleiste setzen

- Wer für das Ticket zuständig ist, klickt in der Statusleiste auf einen anderen Status. SerMaTo zeigt, welche Schritte das erledigt oder wieder öffnet, und verlangt eine Notiz, intern oder öffentlich.
- Der Status bleibt immer der des Schritts, der dran ist. Es gibt keinen zweiten Status daneben.
- **Vorwärts** werden die Schritte davor erledigt, bei „Geschlossen“ alle. **Zurück** werden der Schritt und alle danach geöffnet.
- Genehmigungen lassen sich so nie erledigen und beim Zurückgehen nie entwerten. Auch laufende Automatisierungen, Sperren aus Resilience und Change-Kalender sowie Schritte anderer Konten halten den Wechsel auf. SerMaTo nennt den Grund.
- Im Audittrail stehen die einzelnen Schritte und „Status geändert“ mit altem und neuem Wert.
