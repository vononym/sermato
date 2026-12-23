# Audittrail und FlowIQ

Der Audittrail ist die Grundlage von SerMaTo, kein Zusatz. Jede Auswertung in FlowIQ wird daraus berechnet.

## Regeln

1. **Lückenlos:** Jede Änderung an Tickets, Schritten, Services, Konten und Rechten schreibt ein Ereignis, in derselben Datenbanktransaktion wie die Änderung selbst. Das gilt auch für automatische Vorgänge und Schnittstellen.
2. **Nur anhängen:** Ereignisse werden nie geändert oder überschrieben, auch nicht durch Admins. Korrekturen sind neue Ereignisse. Eine Prüfsummenkette macht Manipulation erkennbar.
3. **Genaue Zeiten:** Zeitstempel vergibt der Server in UTC mit Millisekunden.
4. **Zugriff:** Audittrail und FlowIQ sehen nur Admins des eigenen Mandanten. Der Globale Admin sieht alles, der Kontoadmin die Tickets, an denen sein Konto beteiligt ist, und die Verwaltungsereignisse seines Kontos. Auch Einsicht und Export werden protokolliert.

## Felder je Ereignis

| Feld | Inhalt |
| --- | --- |
| `ereignis_nr` | fortlaufend je Mandant |
| `zeitpunkt` | Serverzeit |
| `ticket` | Fall-ID für FlowIQ |
| `ticketart` | z. B. Serviceanfrage, Störung |
| `servicekategorie` | Kategorie des Services, z. B. Infrastruktur › Drucken |
| `service` | betroffener Service |
| `serviceumgebung`, `serviceangebot`, `sla` | aus dem SLA des Tickets |
| `ci` | betroffenes Configuration Item |
| `aktivitaet` | fester Wert aus der Liste unten |
| `schritt` | Name des Schritts |
| `bereich` | Konto, das handelt oder zuständig ist |
| `ausgeloest_von` | Person, System oder Schnittstelle |
| `wert_alt`, `wert_neu` | Änderung im Detail |

## Aktivitäten

Ticket angelegt, zugewiesen, abgeschlossen, wieder geöffnet. Schritt freigegeben, begonnen, erledigt, wieder geöffnet. Bereich dazugeholt, an anderen Bereich gegeben. Rückfrage gestellt, Antwort erhalten, Nachricht geschrieben. Ursache gefunden, Lösung bestätigt, Frist überschritten. Konto angelegt, Service angelegt, Kostensatz geändert. Rolle ergänzt, Rolle besetzt. Serviceumgebung angelegt, Serviceangebot angelegt, SLA veröffentlicht, SLA beendet. Servicekategorie angelegt, umbenannt, gelöscht, geändert. Person angelegt, Zugriffsrechte geändert. Konto-Design geändert, Icon geändert. Zuordnung im Portal übernommen (KI-Vorschlag oder Schnellsuche), weitere Person betroffen, Bewertung abgegeben, selbst gelöst. Formular und Anfragevorlage: angelegt, geändert, gelöscht. Formular ausgefüllt (ohne die eingegebenen Werte). Kostenmodell, Position, Umlage und Ermittlung: angelegt, geändert, gelöscht, eingereicht, freigegeben, zurückgewiesen, archiviert, exportiert.

„Freigegeben“ und „begonnen“ sind getrennt, damit Wartezeit und Bearbeitungszeit unterscheidbar sind.

Dazu kommen Ereignisse für Knowledge-Artikel, CIs, Redaktions-Flow, Flows, Genehmigungen und Vorgänge, siehe `wissen.md` und `flows.md`. Eine abgelehnte Genehmigung zählt in FlowIQ als Abweichung, Vorgänge zählen dort noch nicht mit.

Handelt jemand in Vertretung, steht in `ausgeloest_von` auch der Name der vertretenen Person, siehe `fokus.md`.

## FlowIQ, das Process-Mining-Modul

- Flow-Grafik je Ticketart, Servicekategorie und Service, Beschriftung der Verbinder umschaltbar zwischen Anzahl, Prozent, Dauer und Kosten, mit einstellbarem Detailgrad
- Varianten, Durchlaufzeit (Median), Pünktlichkeit, Umwege, Warte- und Bearbeitungszeit je Schritt
- Kosten = Bearbeitungszeit (ohne Warten auf Antworten) × aktiver Anteil × Stundensatz des Bereichs. Sätze pflegt der Globale Admin, der Kontoadmin nur den eigenen, Änderungen stehen im Audittrail. Später sollten gebuchte Zeiten den geschätzten Anteil ersetzen.
- Weg von der Auswertung bis zum einzelnen Ereignis
- Export als CSV für andere Process-Mining-Werkzeuge

## Datenschutz

Auswertungen zeigen Bereiche, keine einzelnen Personen. Vor dem Echtbetrieb zu klären: Aufbewahrungsfristen, Pseudonymisierung und Löschung personenbezogener Daten trotz unveränderlichem Protokoll sowie die Mitbestimmung des Betriebsrats beim Kunden.

## Stand im Prototyp

Das Dashboard rechnet mit einer erzeugten Beispielhistorie und den Eingaben im Prototyp. Noch nicht enthalten: Speicherung auf einem Server, Prüfsummenkette, echte Rechteprüfung, Protokollierung von Einsicht und Export.

## Weitere Ereignisse

Learning Nuggets, Wissenslücken, Pulse, Anhänge, Produkte, Stammdaten, Zuordnung von Personen zu Organisationen, Problems und Changes, Resilience (`rz…`), Change-Kalender (`kf…`, `kz…`, `kaus…`). Ereignisse aus Resilience sieht im Audittrail nur, wer dort eine Rolle hat. `kfende` trägt in `kd` die Zahlen für FlowIQ: geplante und tatsächliche Dauer, Unterbrechung, Ergebnis, parallele Changes, Sperrzeit, Genehmigung.

## Ereignisse seit der Servicequalität

Status geändert, Ticket gruppiert und aus der Gruppe gelöst, Automatisierung ausgelöst, beantwortet, fehlgeschlagen und von Hand abgeschlossen, Icon einer Organisation, Profilbild und LinkedIn-Profil geändert, dazu die Ereignisse zu Kennzahlen, Angebotsversionen, SLAs, Umfragen, Verbesserungen, Serviceüberprüfungen, Advanced Security und Federation. Inhalte von Aufrufen, Antworten, Freitexten und internen Nachrichten stehen nie darin.
