# Servicequalität

SerMaTo bewertet Services nach Nutzen, Leistungssicherheit, Nachhaltigkeit und Nutzungserlebnis. Es gibt keine eigenen Experience Level Agreements: Ziele zum Erlebnis sind normale Serviceziele.

## Aufbau

| Objekt | Was dort steht | Speicher |
| --- | --- | --- |
| Kennzahl | Was gemessen wird und wie, ohne Zielwert | `S.kzl` |
| Serviceangebot, Version | Leistungsumfang, Zeiten und alle Serviceziele | `S.angv` |
| SLA | Kunde, Serviceumgebung, Abdeckung, Gültigkeit, Verlauf der Angebotsversionen (`vh`) | `S.sla` |
| Messwert | Wert, Zeitpunkt, Quelle, Datenqualität, Kontext zum Messzeitpunkt (`ctx`) | `S.mw` |
| Bewertung | Festgeschriebenes Ergebnis eines beendeten Zeitraums | `S.szb` |
| Feedback, Umfragen | Abfragen, Fragen, Antworten, Einladungen | `S.fbd`, `S.fbo`, `S.fba`, `S.fbw`, `S.umf`, `S.umein` |
| Service Journey, Verbesserung, Serviceüberprüfung | | `S.jour`, `S.vb`, `S.prf` |

Die Vorgabe spricht von Serviceinstanz. In SerMaTo heißt das **Serviceumgebung**. FlowLens heißt **FlowIQ**.

## Entscheidungen

1. **Zielwerte stehen nur in der Angebotsversion.** Ein SLA zeigt sie schreibgeschützt. Braucht ein Kunde etwas Eigenes, bekommt er ein eigenes Serviceangebot. Auch die Zusagen für Anfragen und Störungen sind Serviceziele (`fest: 'rd'` und `'ih'`).
2. **Aktive Versionen sind unveränderlich.** Eine neue Version gilt nur für neue SLAs, für alle ab einem Zeitpunkt oder für ausgewählte SLAs mit eingetragener Zustimmung. Bestehende SLAs ändern sich nie unbemerkt.
3. **Messwerte wissen nichts von Zielen.** Welche SLAs ein Wert betrifft, berechnet `zuordnung()`. Technische Werte gelten für alle SLAs der Serviceumgebung, Feedback nur für das SLA mit der engsten Abdeckung. Mehrfach zählt ein Wert nur, wenn das am SLA ausdrücklich steht.
4. **Der Kontext wird mitgespeichert.** Ein späterer Wechsel der Organisation ändert alte Werte nicht.
5. **Festgeschriebenes bleibt.** Kommen Werte nach, entsteht eine Neubewertung neben der alten Bewertung.

## Rechenregeln

- Summe, Durchschnitt, gewichteter Durchschnitt, Median, Minimum, Maximum, Perzentil, Anteil, Anzahl, Verhältnis. Zusammengefasste Werte zählen mit ihrer Anzahl. Was sich daraus nicht richtig rechnen lässt, ergibt keinen Wert.
- Fehlende Werte sind nie 0 und nie negativ. Unter der Mindestanzahl lautet das Ergebnis „Nicht ausreichend bewertbar“, nie „Erfüllt“.
- Nur verbindliche Ziele verletzen ein SLA. Interne Ziele und beobachtete Kennzahlen nicht.
- Die Gesamtbewertung von 0 bis 100 ist gewichtet und zeigt verletzte Ziele immer daneben.
- Gute Technik bei schlechtem Erlebnis wird als Lücke gezeigt.
- Zusammenhänge in FlowIQ sind Hinweise, nie nachgewiesene Ursachen.

## Feedback

- Höchstens drei Fragen, Schließen geht immer. Die Bewertung eines Tickets zählt nie als Bewertung des Service.
- Umfragen gehen an Personen, die ein SLA abdeckt. Stichprobe und Sperrfrist verhindern zu viele Fragen.
- Anonyme Antworten speichern weder Person noch Uhrzeit, nur den Tag und das SLA.

## Datenschutz und Rechte

- Freitexte sehen Service Owner und wer für den Service zuständig ist. Andere sehen nur Zusammenfassungen, Mitarbeitende nichts.
- Kleine Gruppen bleiben verborgen, auch wenn sich ihre Zahl aus der Differenz ergäbe.
- Gelöscht wird nach der eingestellten Frist, Zusammenfassungen bleiben.

## Tests

`tests/qualitaet.test.js` prüft die 20 Akzeptanzkriterien der Vorgabe unter ihrer Nummer, dazu Randfälle.

## Grenzen

- Ohne Server rechnet der Browser, sobald jemand SerMaTo öffnet. Bewertungen, Einladungen und Erinnerungen laufen nicht von selbst im Hintergrund.
- Messwerte kommen aus Tickets, Feedback, Eingabe von Hand und Dateien. Schnittstellen zu Überwachungssystemen fehlen und werden so angezeigt.
- Umfragen erscheinen nur im Portal, nicht per E-Mail oder Chat.
- Rechte prüft der Prototyp nur in der Oberfläche.
