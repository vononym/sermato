# Urlaub und Krankmeldungen

Für alle Personen: im Portal über das Menü der Person, im Arbeitsbereich unter „Zeiten“.

## Urlaub

1. Die Person beantragt. SerMaTo zählt nur ihre Arbeitstage, ohne Feiertage am Standort, und zeigt, wer sonst abwesend ist.
2. Es entscheidet, wer bei der Person eingetragen ist, sonst der Kontoadmin, sonst der Globale Admin. **Nie die Person selbst.** Eine Ablehnung braucht eine Begründung.
3. Genehmigte Tage senken die Sollzeit und erscheinen im Change-Kalender als Abwesenheit.

- Das Urlaubskonto: Anspruch und Übertrag, davon genommen, geplant, beantragt, noch frei.
- Resturlaub verfällt nie von selbst. Ob er verfällt, hängt auch davon ab, ob der Arbeitgeber rechtzeitig darauf hingewiesen hat.
- Tage mit ärztlich bescheinigter Krankheit zählen nicht als Urlaub (§ 9 BUrlG).
- Eine Vertretung trägt jede Person selbst ein, siehe `fokus.md`.

## Krankmeldung

- Melden mit erstem Tag und, wenn bekannt, letztem Tag. „Ich selbst“ oder „Mein Kind“. **Nach der Diagnose fragt SerMaTo nie**, es gibt dafür auch kein Textfeld.
- Dauert es länger als drei Kalendertage, zeigt SerMaTo, bis wann die Bescheinigung nötig ist: am darauffolgenden Arbeitstag (§ 5 EFZG). Der Arbeitgeber darf sie früher verlangen, das ist einstellbar.
- Bei gesetzlich Versicherten ruft der Arbeitgeber die Bescheinigung elektronisch bei der Krankenkasse ab (eAU). Im Prototyp vermerkt die Personalstelle nur, dass sie vorliegt.

## Wer sieht was

| Wer | Sieht |
| --- | --- |
| die Person | alles Eigene |
| Vorgesetzte und Personalstelle | Art, Zeitraum, Bescheinigung ja oder nein |
| Team | nur „abwesend“ und Zeitraum |
| Audittrail | „Abwesenheit geändert“ und Name, ohne Art und Zeitraum |
| Schnittstelle, FlowIQ, KI | nichts |

Krankmeldungen sind Gesundheitsdaten (Art. 9 DSGVO).

## Vor dem Echtbetrieb

- Abruf der eAU und Übergabe an die Lohnabrechnung
- Löschfristen für Krankmeldungen, Rechtsgrundlage und Betriebsvereinbarung
- Jahreswechsel mit Übertrag, anteiliger Urlaub bei Eintritt und Austritt, Prüfung des Anspruchs für künftige Jahre
- Regionale Feiertage innerhalb eines Bundeslands, andere Länder
