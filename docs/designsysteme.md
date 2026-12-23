# Designsysteme: Material 3, Fluent 2 und Liquid Glass

Jedes Konto wählt, wie SerMaTo aussieht: **Material 3** (mit M3 Expressive), **Microsoft Fluent 2** oder **Apple Liquid Glass**. Funktionen, Texte und Wege sind überall gleich. Material 3 ist der Standard.

## Wo gilt was

| Bereich | Es gilt |
| --- | --- |
| Arbeitsbereich | das Designsystem des Kontos der angemeldeten Person |
| Portal | das der Organisation, bei eigenem Portal-Design das des Kontos |
| Keine eigene Wahl | das Konto erbt von der Organisation (`ds` ist leer) |

Eingestellt wird es im Konto-Design, mit Vorschau. Jede Änderung steht im Audittrail. Ändern dürfen es dieselben Personen wie die Farben: Globaler Admin, Kontoadmin und Konto-Designer.

## Was sich unterscheidet

| | Material 3 | Fluent 2 | Liquid Glass |
| --- | --- | --- | --- |
| Schrift | Roboto | Segoe UI, sonst die Systemschrift des Geräts | San Francisco auf Apple-Geräten, sonst die Systemschrift |
| Icons | Material Symbols | Fluent System Icons | Material Symbols Rounded |
| Ecken | groß, wandeln sich beim Drücken | 4 Pixel für Bedienelemente, 8 für Flächen | Kapseln für Bedienelemente, weiche Flächen bis 26 Pixel, Dialoge 34 |
| Knöpfe | 40 bis 56 Pixel hoch | 32 bis 40 Pixel hoch | 40 bis 56 Pixel hoch, Kapselform |
| Felder | Beschriftung im Rahmen | Beschriftung darüber, betonte Unterkante | Beschriftung darüber, runder Rahmen |
| Bewegung | Federkurven | kurz und ruhig, 100 bis 300 ms | federnd, beim Drücken leicht kleiner |
| Neutrale Flächen | aus den Kontofarben | Grautöne von Fluent | Apples Systemgrau, dazu ein Hauch der Kontofarben |

Die Kontofarben gelten in allen. Auch die Formen Kategorie (Stern), Service (Quadrat) und Serviceumgebung (Kreis) bleiben unterscheidbar.

## Liquid Glass

- Glas liegt nur auf der Ebene für Navigation und Bedienung: Seitenleiste, Portal-Navigation, Menüs, Dialoge, großes Suchfeld. Inhalte bleiben deckend. So gibt Apple es in den Human Interface Guidelines vor.
- Dialoge und Menüs sind stärker getönt (90 %), damit Text darin lesbar bleibt.
- Bei „Transparenz reduzieren“ wird Glas deckend, bei „Kontrast erhöhen“ zusätzlich mit klarer Kante.
- Grautöne stehen in der dunkleren Fassung für mehr Kontrast. Apples normales Grau erreicht 4,5:1 nicht.

## Technik

- `prototyp/designsystem-logik.js`: Vererbung, neutrale Farben, Stufen für Ecken und Schrift. Getestet in `tests/designsystem.test.js`.
- `prototyp/designsystem.js`: Komponenten sind einmal für Material 3 geschrieben. Die Stylesheets für Fluent und Liquid Glass entstehen daraus zur Laufzeit, ergänzt um `FLUENT` und `GLAS` für alles, was dort anders aufgebaut ist.
- `prototyp/fluent-icons.js`: Zuordnung vom Material-Symbols-Namen zum Fluent-Icon. Fehlt ein Icon, erscheint das Material Symbol.
- Werte stammen aus `@fluentui/tokens`, Icons aus `@fluentui/svg-icons`, beide von Microsoft unter MIT-Lizenz.

## Regeln

1. Neue Icons immer über `ico('name')` und gleich mit Eintrag in `fluent-icons.js`.
2. Neue Komponenten in allen drei Designsystemen prüfen, hell, dunkel und bei 320 Pixel.
3. Abweichungen nur in `FLUENT` und `GLAS`, nie in den Komponenten.
4. Weitere Designsysteme gibt es nicht.

## Grenzen

- Echte Lichtbrechung wie auf Apple-Geräten gibt es im Browser nicht einheitlich. Der Prototyp nutzt Unschärfe, Sättigung und Lichtkanten.
- Apples Icons (SF Symbols) und die Schrift San Francisco darf SerMaTo im Web nicht mitliefern. Die Schrift kommt auf Apple-Geräten vom System, die Icons ersetzt Material Symbols Rounded.
- Der Prototyp bildet Fluent 2 mit Microsofts Werten und Icons nach. Microsofts fertige Komponenten (Fluent UI React) sind nicht eingebaut. Ob das Produkt sie nutzt, gehört zur Architekturentscheidung.
- Segoe UI darf nicht mitgeliefert werden. Sie erscheint nur auf Geräten, auf denen sie installiert ist, also vor allem unter Windows.
