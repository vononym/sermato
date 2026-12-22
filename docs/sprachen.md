# Sprachen

SerMaTo gibt es auf Deutsch, Englisch und Französisch. Die Organisation gibt eine Sprache vor, Konten können abweichen, jede Person wählt ihre eigene.

- Übersetzt werden Oberfläche und Inhalte. Neben einem übersetzten Inhalt zeigt ein Knopf das Original.
- Eingabefelder zeigen immer das Original.
- Reihenfolge: eigener Text des Admins, mitgelieferte Übersetzung (`prototyp/sprache-texte.js`), KI, sonst das Original.
- Die KI übersetzt nur, was Menschen eingetragen haben, und nur, wenn es angezeigt wird. Vertrauliche Formularfelder, Kostenpositionen und Wiedervorlagen gehen nie mit.
- **Begriffe** ersetzt der Globale Admin für alle Texte, in Einzahl und Mehrzahl. **Einzelne Texte** ändert der Globale Admin, der Kontoadmin die Inhalte seines Kontos. Texte aus Tickets stehen dort nie.
- Namen von Personen, Organisationen und CIs werden nicht übersetzt.

## Noch offen

- Benachrichtigungen und Exporte in der Sprache der Person
- KI-Übersetzung mit Hosting in Deutschland für das Produkt

## Aufbau neuer Texte

Zusammengesetzte Sätze bekommen ein Muster mit `{}` oder stehen in getrennten Elementen. Datum und Uhrzeit stehen in Elementen mit `data-nt`, sie sind schon in der Sprache der Person. In Grafiken und in Elementen mit `aria-hidden` erscheint kein Übersetzungsknopf.
