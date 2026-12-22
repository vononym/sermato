# Texte und Anhänge

## Offenes Textformat

Artikel, Learning Nuggets und Pulse nutzen denselben Editor. Gespeichert werden Bausteine, jeder entspricht genau einem Element von **GitHub Flavored Markdown**, einer Obermenge von CommonMark. Das lesen Teams, Confluence, SharePoint, GitHub und die meisten Werkzeuge. Export als Markdown, HTML und JSON, Import aus Markdown. Umwandlung in beide Richtungen: `inhalt-format.js`, abgesichert in `tests/format.test.js`.

## Anhänge

Jedes Objekt kann Dateien tragen: auf Objektseiten als Abschnitt, in Listen über die Büroklammer. In Tickets ist ein Anhang öffentlich oder intern, interne sehen nur Personen aus Teams, die am Ticket arbeiten dürfen. Hinzufügen und Löschen stehen im Audittrail. Neue Objektarten bekommen einen Eintrag in `O` in `anhang.js`.

Im Prototyp liegen Dateien nur im eigenen Browser. Noch offen: Virenprüfung, Größenregeln je Konto, Ablage in Deutschland.
