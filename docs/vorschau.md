# Vorschau für Objekte

- Jeder Name eines Objekts ist anklickbar und öffnet ein Fenster mit den wichtigsten Angaben. Neben Auswahlfeldern steht dafür ein eigener Knopf.
- „Vollständig öffnen“ zeigt den Datensatz in einem neuen Fenster. Objekte ohne eigene Seite nutzen `#objekt-<art>-<id>`.
- `prototyp/vorschau.js` findet Namen von selbst. Neue Objektarten bekommen dort einen Eintrag mit Titel, Angaben und voller Seite. Was die Person nicht sehen darf, wird nicht verlinkt.
- Nicht verlinkt werden Knöpfe, Überschriften der eigenen Seite, Eingaben und formatierte Texte von Menschen.
- Mehrere Fenster gleichen sich über den Speicher des Browsers ab. Auf dem Server übernimmt das die Datenbank.
