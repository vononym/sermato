# Konto-Design

Zu finden unter Verwaltung › Konto-Design. Der Globale Admin pflegt das Unternehmen und alle Konten, Kontoadmin und Konto-Designer nur das eigene Konto.

| Feld | Bedeutung |
| --- | --- |
| Name | Name des Kontos, überall sichtbar |
| Owner | Person, die das Konto verantwortet. Gibt allein keine Rechte, dafür gibt es den Kontoadmin. |
| Zeitzone | Alle Daten, Uhrzeiten und Fälligkeiten |
| Währung | Kostensätze und Auswertungen |
| Icon-Farbe | Jedes Icon, das einem Objekt des Kontos zugewiesen ist |
| Systemfarben | SerMaTo-Marke (Standard), Vorlage „Grün, Blau, Orange“, Vorlage „Rot, Orange, Pink“ oder eigene Palette aus drei Farben |

## Regeln

1. **Vererbung:** Das Unternehmen gibt Zeitzone, Währung und Systemfarben vor. Ein Konto kann eigene Werte festlegen, sonst gilt „Wie Unternehmen“. Personen ohne Konto sehen immer das Design des Unternehmens.
2. **Lesbarkeit:** Die gewählten Farben sind Ausgangsfarben. Helligkeit und Kontrast vergibt Googles `material-color-utilities`, jeweils für helles und dunkles Schema.
3. **Fehlerfarbe:** Rot für Störungen und Überfälliges ist fest und nicht wählbar.
4. **Mehrere Währungen:** Intern wird in der Unternehmenswährung gerechnet. Hat ein Konto eine andere Währung, ist ein Umrechnungskurs Pflicht. Admins sehen Auswertungen in der Währung ihres Kontos.
5. Beim Wechsel der Währung bleiben die Zahlen der Kostensätze gleich und müssen geprüft werden.
6. Jede Änderung steht im Audittrail, je Feld mit altem und neuem Wert.

## Noch offen

- Logo je Konto
- Umrechnungskurse automatisch und mit Stichtag, damit alte Auswertungen stabil bleiben
