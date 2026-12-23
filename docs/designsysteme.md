# Designsysteme: Material 3 und Fluent 2

Jedes Konto wählt, wie SerMaTo aussieht: **Material 3** (mit M3 Expressive) oder **Microsoft Fluent 2**. Funktionen, Texte und Wege sind in beiden gleich. Material 3 ist der Standard.

## Wo gilt was

| Bereich | Es gilt |
| --- | --- |
| Arbeitsbereich | das Designsystem des Kontos der angemeldeten Person |
| Portal | das der Organisation, bei eigenem Portal-Design das des Kontos |
| Keine eigene Wahl | das Konto erbt von der Organisation (`ds` ist leer) |

Eingestellt wird es im Konto-Design, mit Vorschau. Jede Änderung steht im Audittrail. Ändern dürfen es dieselben Personen wie die Farben: Globaler Admin, Kontoadmin und Konto-Designer.

## Was sich unterscheidet

| | Material 3 | Fluent 2 |
| --- | --- | --- |
| Schrift | Roboto | Segoe UI, sonst die Systemschrift des Geräts |
| Icons | Material Symbols | Fluent System Icons |
| Ecken | groß, wandeln sich beim Drücken | 4 Pixel für Bedienelemente, 8 für Flächen |
| Knöpfe | 40 bis 56 Pixel hoch | 32 bis 40 Pixel hoch |
| Felder | Beschriftung im Rahmen | Beschriftung darüber, betonte Unterkante |
| Bewegung | Federkurven | kurz und ruhig, 100 bis 300 ms |
| Neutrale Flächen | aus den Kontofarben | Grautöne von Fluent |

Die Kontofarben gelten in beiden. Auch die Formen Kategorie (Stern), Service (Quadrat) und Serviceumgebung (Kreis) bleiben unterscheidbar.

## Technik

- `prototyp/designsystem-logik.js`: Vererbung, neutrale Farben, Stufen für Ecken und Schrift. Getestet in `tests/designsystem.test.js`.
- `prototyp/designsystem.js`: Komponenten sind einmal für Material 3 geschrieben. Das Fluent-Stylesheet entsteht daraus zur Laufzeit, ergänzt um `FLUENT` für alles, was in Fluent anders aufgebaut ist.
- `prototyp/fluent-icons.js`: Zuordnung vom Material-Symbols-Namen zum Fluent-Icon. Fehlt ein Icon, erscheint das Material Symbol.
- Werte stammen aus `@fluentui/tokens`, Icons aus `@fluentui/svg-icons`, beide von Microsoft unter MIT-Lizenz.

## Regeln

1. Neue Icons immer über `ico('name')` und gleich mit Eintrag in `fluent-icons.js`.
2. Neue Komponenten in beiden Designsystemen prüfen, hell, dunkel und bei 320 Pixel.
3. Abweichungen für Fluent nur in `FLUENT`, nie in den Komponenten.
4. Weitere Designsysteme gibt es nicht.

## Grenzen

- Der Prototyp bildet Fluent 2 mit Microsofts Werten und Icons nach. Microsofts fertige Komponenten (Fluent UI React) sind nicht eingebaut. Ob das Produkt sie nutzt, gehört zur Architekturentscheidung.
- Segoe UI darf nicht mitgeliefert werden. Sie erscheint nur auf Geräten, auf denen sie installiert ist, also vor allem unter Windows.
