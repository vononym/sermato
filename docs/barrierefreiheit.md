# Barrierefreiheit

Ziel ist WCAG 2.2 Stufe AA und EN 301 549 V4.1.1 (September 2026, baut auf WCAG 2.2 auf).

## Regeln

1. Alles ist mit der Tastatur bedienbar, der Fokus ist sichtbar, wird nicht verdeckt und bleibt nach einer Aktion an seinem Platz.
2. Jede Seite hat einen eigenen Titel, eine Hauptüberschrift und Überschriften ohne Sprünge.
3. Kontrast mindestens 4,5:1 für Text und 3:1 für Bedienelemente, hell und dunkel. Farbe trägt nie allein eine Bedeutung.
4. Ziele sind mindestens 24 × 24 Pixel groß, üblich sind 40 bis 48.
5. Keine Seite scrollt bei 320 Pixel Breite seitwärts, Tabellen haben einen eigenen Rahmen.
6. Dauerhafte Bewegung lässt sich anhalten, `prefers-reduced-motion` schaltet sie ab.
7. Meldungen erreichen Screenreader über `#live`. Fehler stehen als Text am Feld.
8. Grafiken gibt es auch als Tabelle.
9. Die Sprache der Seite und abweichender Textteile ist ausgezeichnet.
10. Einstellungen des Geräts gelten: Tag und Nacht, reduzierte Bewegung, hoher Kontrast.

## Stand

Automatisch geprüft mit axe-core über alle Bereiche, hell und dunkel: kein bekannter Verstoß. Automatische Prüfungen finden nur einen Teil der möglichen Probleme und belegen keine Konformität.

## Noch offen

- Umschalter für Tag und Nacht. Bis dahin gilt die Einstellung des Geräts.
- Prüfung mit Screenreadern (NVDA, JAWS, VoiceOver), Sprachsteuerung und 400 % Zoom durch Menschen, auch durch Betroffene
- Erklärung zur Barrierefreiheit, Dokumentation und Support nach EN 301 549 Kapitel 12
- Unabhängiger Prüfbericht vor dem ersten Kundeneinsatz

## Kalender und Grafiken

- Ereignisse tragen Symbol, Muster und Text, nie nur Farbe. Für Screenreader stehen Art, Zeit und Stand im Eintrag.
- Alles, was sich ziehen lässt, geht auch über „Verschieben“.
- Auf schmalen Bildschirmen startet der Kalender als Agenda. Stundenraster und Zeitachse lassen sich mit der Tastatur scrollen.
- Abhängigkeitsgrafiken stehen zusätzlich als Text auf der Seite.
