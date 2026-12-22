/* Rechtswerte für Resilience: Schwellen, Fristen, Meldefelder, Registertabellen, Vertragsprüfung und Anforderungen. Reine Daten mit Quelle und Fassung.
   Niemand ändert sie in der Oberfläche. Eine neue Fassung bekommt einen neuen Eintrag mit „ab“, alte Bewertungen behalten ihre Fassung.
   Beschreibungen sind eigene Kurzfassungen, maßgeblich ist immer der Gesetzestext. Stand der Prüfung: STAND. */
(function (root) {
  const STAND = '2026-12-22', EU = 'https://eur-lex.europa.eu/eli/', Q = { dora: ['Verordnung (EU) 2022/2554', EU + 'reg/2022/2554/oj'], rm: ['Delegierte Verordnung (EU) 2024/1774', EU + 'reg_del/2024/1774/oj'], kl: ['Delegierte Verordnung (EU) 2024/1772', EU + 'reg_del/2024/1772/oj'], fr: ['Delegierte Verordnung (EU) 2025/301', EU + 'reg_del/2025/301/oj'], mv: ['Durchführungsverordnung (EU) 2025/302', EU + 'reg_impl/2025/302/oj'], ir: ['Durchführungsverordnung (EU) 2024/2956, berichtigt am 19.09.2025', EU + 'reg_impl/2024/2956/oj'], dl: ['Delegierte Verordnung (EU) 2024/1773', EU + 'reg_del/2024/1773/oj'], ub: ['Delegierte Verordnung (EU) 2025/532', EU + 'reg_del/2025/532/oj'], tp: ['Delegierte Verordnung (EU) 2025/1190', EU + 'reg_del/2025/1190/oj'] };
  /* Art. 9 Del. VO 2024/1772 und Art. 5 Del. VO 2025/301 */
  const REGEL = [{ id: 'dora-1', ab: '2025-01-17', kundenPct: 10, kundenN: 100000, gegenPct: 30, transPct: 10, dauerH: 24, ausfallH: 2, laender: 2, kosten: 100000, kriterien: 2, wiederN: 2, wiederMon: 6, erstH: 4, kenntH: 24, zwischenH: 72, abschlussMon: 1, mittag: 12 }];
  const regel = tag => [...REGEL].reverse().find(r => r.ab <= tag) || REGEL[0];
  /* Art des Finanzunternehmens. ohne = keine Verschiebung an Wochenenden und Feiertagen für Erst- und Zwischenmeldung (Art. 5 Abs. 5 Del. VO 2025/301) */
  const UART = { kredit: ['Kreditinstitut', 1], zahlung: ['Zahlungsinstitut', 0], konto: ['Kontoinformationsdienstleister', 0], egeld: ['E-Geld-Institut', 0], wp: ['Wertpapierfirma', 0], krypto: ['Anbieter von Kryptowerte-Dienstleistungen', 0], token: ['Emittent wertreferenzierter Token', 0], csd: ['Zentralverwahrer', 0], ccp: ['Zentrale Gegenpartei', 1], platz: ['Betreiber eines Handelsplatzes', 1], tr: ['Transaktionsregister', 0], aifm: ['Verwalter alternativer Investmentfonds', 0], kvg: ['Verwaltungsgesellschaft', 0], daten: ['Datenbereitstellungsdienst', 0], vers: ['Versicherungs- oder Rückversicherungsunternehmen', 0], verm: ['Versicherungsvermittler', 0], ebav: ['Einrichtung der betrieblichen Altersversorgung', 0], rating: ['Ratingagentur', 0], bench: ['Administrator kritischer Referenzwerte', 0], crowd: ['Schwarmfinanzierungsdienstleister', 0], verb: ['Verbriefungsregister', 0], kein: ['Kein Finanzunternehmen', 0] };
  const IKT = { S01: 'IKT-Projektmanagement', S02: 'IKT-Entwicklung', S03: 'IKT-Helpdesk und First-Level-Support', S04: 'IKT-Sicherheitsmanagement', S05: 'Bereitstellung von Daten', S06: 'Datenanalyse', S07: 'IKT-Einrichtungen und Hosting, ohne Cloud', S08: 'Rechenleistung, ohne Cloud', S09: 'Datenspeicherung, ohne Cloud', S10: 'Telekommunikation', S11: 'Netzinfrastruktur', S12: 'Hardware und Geräte', S13: 'Softwarelizenzen, ohne SaaS', S14: 'IKT-Betrieb und Wartung', S15: 'IKT-Beratung', S16: 'IKT-Risikomanagement', S17: 'Cloud: IaaS', S18: 'Cloud: PaaS', S19: 'Cloud: SaaS' };
  const LAND = { AT: 'Österreich', BE: 'Belgien', BG: 'Bulgarien', CY: 'Zypern', CZ: 'Tschechien', DE: 'Deutschland', DK: 'Dänemark', EE: 'Estland', ES: 'Spanien', FI: 'Finnland', FR: 'Frankreich', GR: 'Griechenland', HR: 'Kroatien', HU: 'Ungarn', IE: 'Irland', IT: 'Italien', LT: 'Litauen', LU: 'Luxemburg', LV: 'Lettland', MT: 'Malta', NL: 'Niederlande', PL: 'Polen', PT: 'Portugal', RO: 'Rumänien', SE: 'Schweden', SI: 'Slowenien', SK: 'Slowakei', CH: 'Schweiz', GB: 'Vereinigtes Königreich', IN: 'Indien', LI: 'Liechtenstein', NO: 'Norwegen', IS: 'Island', US: 'Vereinigte Staaten' }, EUL = new Set('AT BE BG CY CZ DE DK EE ES FI FR GR HR HU IE IT LT LU LV MT NL PL PT RO SE SI SK'.split(' ')), CUR = ['EUR', 'CHF', 'USD', 'GBP', 'DKK', 'NOK', 'SEK', 'PLN', 'CZK', 'HUF', 'RON', 'BGN'];
  /* Art. 30 Abs. 2 gilt für alle IKT-Verträge, Abs. 3 zusätzlich bei kritischen oder wichtigen Funktionen */
  const VERTRAG = [['2a', 'Leistung vollständig beschrieben, Unterbeauftragung geregelt'], ['2b', 'Orte der Leistung, Verarbeitung und Speicherung genannt, Änderungen werden vorab gemeldet'], ['2c', 'Schutz der Daten: Verfügbarkeit, Authentizität, Integrität, Vertraulichkeit'], ['2d', 'Zugang, Wiederherstellung und Rückgabe der Daten bei Ende oder Insolvenz'], ['2e', 'Service Levels beschrieben'], ['2f', 'Unterstützung bei IKT-Vorfällen, Kosten vorab geregelt'], ['2g', 'Zusammenarbeit mit den Aufsichtsbehörden'], ['2h', 'Kündigungsrechte und Mindestfristen'], ['2i', 'Teilnahme an Sensibilisierung und Schulungen geregelt'], ['3a', 'Service Levels mit messbaren Zielen und Folgen bei Abweichung', 1], ['3b', 'Meldefristen und Berichtspflichten des Dienstleisters', 1], ['3c', 'Notfallpläne und Sicherheitsmaßnahmen werden umgesetzt und getestet', 1], ['3d', 'Mitwirkung an bedrohungsorientierten Penetrationstests', 1], ['3e', 'Laufende Überwachung mit Zugangs-, Inspektions- und Auditrechten', 1], ['3f', 'Exit-Strategie mit angemessenem Übergangszeitraum', 1]];
  /* Meldefelder nach Anhang I der DVO 2025/302: [Nr., Feld, Erst, Zwischen, Abschluss], j Pflicht, b bedingt, n nein. Fünfter Wert: Quelle in SerMaTo */
  const MF = `1.1|Art der Einreichung|j|j|j|art
1.2|Name des meldenden Unternehmens|j|j|j|firma
1.3|Kennung des meldenden Unternehmens|j|j|j|lei
1.4|Art des betroffenen Finanzunternehmens|j|j|j|uart
1.5|Name des betroffenen Finanzunternehmens|b|b|b|firma
1.6|LEI des betroffenen Finanzunternehmens|b|b|b|lei
1.7|Name der ersten Kontaktperson|j|j|j|k1n
1.8|E-Mail der ersten Kontaktperson|j|j|j|k1m
1.9|Telefon der ersten Kontaktperson|j|j|j|k1t
1.10|Name der zweiten Kontaktperson|j|j|j|k2n
1.11|E-Mail der zweiten Kontaktperson|j|j|j|k2m
1.12|Telefon der zweiten Kontaktperson|j|j|j|k2t
1.13|Name der obersten Muttergesellschaft|b|b|b|mutter
1.14|LEI der obersten Muttergesellschaft|b|b|b|mutterlei
1.15|Berichtswährung|j|j|j|waehrung
2.1|Referenzcode des Vorfalls|j|j|j|code
2.2|Entdeckt am|j|j|j|tErk
2.3|Als schwerwiegend eingestuft am|j|j|j|tEin
2.4|Beschreibung des Vorfalls|j|j|j|besch
2.5|Auslösende Klassifizierungskriterien|j|j|j|krit
2.6|Betroffene Mitgliedstaaten|b|b|b|laender
2.7|Wie wurde der Vorfall entdeckt?|j|j|j|
2.8|Ursprung bei einem Dienstleister oder anderen Finanzunternehmen|b|b|b|dienst
2.9|Geschäftsfortführungsplan aktiviert?|j|j|j|plan
2.10|Weitere Informationen|b|b|b|
3.1|Referenzcode der Behörde|n|b|b|behcode
3.2|Aufgetreten am|n|j|j|tErst
3.3|Regulärer Betrieb wieder aufgenommen am|n|b|b|tWieder
3.4|Anzahl betroffener Kunden|n|j|j|kd
3.5|Anteil betroffener Kunden in Prozent|n|j|j|kdp
3.6|Anzahl betroffener finanzieller Gegenparteien|n|j|j|gp
3.7|Anteil betroffener Gegenparteien in Prozent|n|j|j|gpp
3.8|Auswirkung auf besonders relevante Kunden oder Gegenparteien|n|b|b|relk
3.9|Anzahl betroffener Transaktionen|n|b|b|tx
3.10|Anteil betroffener Transaktionen in Prozent|n|b|b|txp
3.11|Wert betroffener Transaktionen|n|b|b|tw
3.12|Zahlen tatsächlich oder geschätzt|n|j|j|schaetz
3.13|Reputationsauswirkung|n|b|b|rep
3.14|Erläuterung zur Reputationsauswirkung|n|b|b|
3.15|Dauer des Vorfalls|n|j|j|dauer
3.16|Ausfallzeit des Dienstes|n|b|b|ausfall
3.17|Dauer und Ausfallzeit tatsächlich oder geschätzt|n|b|b|
3.18|Art der Auswirkung in den Mitgliedstaaten|n|b|b|
3.19|Beschreibung der Auswirkung in anderen Mitgliedstaaten|n|b|b|
3.20|Schwelle Datenverluste|n|b|b|daten
3.21|Beschreibung der Datenverluste|n|b|b|
3.22|Kriterium Kritische Dienste betroffen|n|j|j|kritd
3.23|Art des Vorfalls|n|j|j|
3.24|Andere Vorfallarten|n|b|b|
3.25|Bedrohungen und eingesetzte Techniken|n|b|b|
3.26|Andere Techniken|n|b|b|
3.27|Betroffene Funktionsbereiche und Geschäftsprozesse|n|j|j|funk
3.28|Infrastrukturkomponenten betroffen?|n|j|j|infraj
3.29|Angaben zu betroffenen Infrastrukturkomponenten|n|b|b|infra
3.30|Auswirkung auf finanzielle Interessen der Kunden|n|j|j|
3.31|Meldung an andere Behörden|n|j|j|
3.32|Andere Behörden|n|b|b|
3.33|Sofortmaßnahmen ergriffen oder geplant?|n|j|j|sofortj
3.34|Beschreibung der Sofortmaßnahmen|n|b|b|sofort
3.35|Indikatoren für eine Kompromittierung|n|b|b|
4.1|Grundursache, grobe Einordnung|n|n|j|
4.2|Grundursache, genaue Einordnung|n|n|j|
4.3|Grundursache, weitere Einordnung|n|n|b|
4.4|Andere Arten der Grundursache|n|n|b|
4.5|Informationen zur Grundursache|n|n|j|urs
4.6|Zusammenfassung der Behebung|n|n|j|
4.7|Grundursache behoben am|n|n|j|tUrs
4.8|Vorfall gelöst am|n|n|j|tBeh
4.9|Grund für Abweichung vom geplanten Termin|n|n|j|
4.10|Risikobewertung für kritische Funktionen|n|n|b|
4.11|Informationen für Abwicklungsbehörden|n|n|b|
4.12|Schwelle Wirtschaftliche Auswirkung|n|n|j|wirt
4.13|Direkte und indirekte Kosten und Verluste, brutto|n|n|j|kosten
4.14|Finanzielle Rückflüsse|n|n|j|rueck
4.15|Wiederkehrende Vorfälle zusammengefasst?|n|n|b|wied
4.16|Zeitpunkte der wiederkehrenden Vorfälle|n|n|b|wiedz`.split('\n').map(z => z.split('|')).map(([nr, t, e, z, a, q]) => ({ nr, t, erst: e, zwi: z, absch: a, q }));
  /* Registertabellen: Spalte = [Code, Name, Typ, Pflicht]. Typ: t Text, lei, id Kennung, land, cur, d Datum, n ganze Zahl, g Betrag, f Funktionskennung, w:… Auswahl. Pflicht: j, o freiwillig, sonst Bedingung */
  const TAB = {
    'B_01.01': ['Unternehmen, das das Register führt', [['0010', 'LEI', 'lei', 'j'], ['0020', 'Name', 't', 'j'], ['0030', 'Land', 'land', 'j'], ['0040', 'Art des Unternehmens', 't', 'j'], ['0050', 'Zuständige Behörde', 't', 'j'], ['0060', 'Meldedatum', 'd', 'j']], ['0010']],
    'B_01.02': ['Unternehmen im Geltungsbereich', [['0010', 'LEI', 'lei', 'j'], ['0020', 'Name', 't', 'j'], ['0030', 'Land', 'land', 'j'], ['0040', 'Art des Unternehmens', 't', 'j'], ['0050', 'Stellung in der Gruppe', 't', 'j'], ['0060', 'LEI des direkten Mutterunternehmens', 'lei', 'j'], ['0070', 'Letzte Aktualisierung', 'd', 'j'], ['0080', 'Aufgenommen am', 'd', 'j'], ['0090', 'Gelöscht am', 'd', 'j'], ['0100', 'Währung', 'cur', 'j'], ['0110', 'Bilanzsumme', 'g', 'j']], ['0010']],
    'B_01.03': ['Zweigniederlassungen', [['0010', 'Kennung', 't', 'j'], ['0020', 'LEI des Hauptsitzes', 'lei', 'j'], ['0030', 'Name', 't', 'j'], ['0040', 'Land', 'land', 'j']], ['0010']],
    'B_02.01': ['Verträge, allgemein', [['0010', 'Vertragsreferenz', 't', 'j'], ['0020', 'Art des Vertrags', 't', 'j'], ['0030', 'Referenz des Rahmenvertrags', 't', 'j'], ['0040', 'Währung', 'cur', 'j'], ['0050', 'Jährliche Kosten', 'g', 'j']], ['0010']],
    'B_02.02': ['Verträge, Einzelheiten', [['0010', 'Vertragsreferenz', 't', 'j'], ['0020', 'LEI des nutzenden Unternehmens', 'lei', 'j'], ['0030', 'Kennung des Dienstleisters', 'id', 'j'], ['0040', 'Art der Kennung', 't', 'j'], ['0050', 'Funktionskennung', 'f', 'j'], ['0060', 'Art der IKT-Dienstleistung', 't', 'j'], ['0070', 'Beginn', 'd', 'j'], ['0080', 'Ende', 'd', 'j'], ['0090', 'Grund der Beendigung', 't', 'ende'], ['0100', 'Kündigungsfrist Unternehmen, Tage', 'n', 'cif'], ['0110', 'Kündigungsfrist Dienstleister, Tage', 'n', 'cif'], ['0120', 'Anwendbares Recht, Land', 'land', 'cif'], ['0130', 'Land der Leistung', 'land', 'cif'], ['0140', 'Datenspeicherung', 't', 'cif'], ['0150', 'Land der Speicherung', 'land', 'speicher'], ['0160', 'Land der Verarbeitung', 'land', 'o'], ['0170', 'Sensibilität der Daten', 't', 'cifspeicher'], ['0180', 'Grad der Abhängigkeit', 't', 'cif']], ['0010', '0020', '0030', '0050', '0060', '0130', '0150', '0160']],
    'B_02.03': ['Verträge innerhalb der Gruppe', [['0010', 'Vertragsreferenz', 't', 'j'], ['0020', 'Verknüpfte Vertragsreferenz', 't', 'j']], ['0010', '0020']],
    'B_03.01': ['Unterzeichnende Unternehmen', [['0010', 'Vertragsreferenz', 't', 'j'], ['0020', 'LEI des unterzeichnenden Unternehmens', 'lei', 'j']], ['0010', '0020']],
    'B_03.02': ['Unterzeichnende Dienstleister', [['0010', 'Vertragsreferenz', 't', 'j'], ['0020', 'Kennung des Dienstleisters', 'id', 'j'], ['0030', 'Art der Kennung', 't', 'j']], ['0010', '0020']],
    'B_03.03': ['Unterzeichnende Unternehmen für Dienste in der Gruppe', [['0010', 'Vertragsreferenz', 't', 'j'], ['0020', 'LEI des leistenden Unternehmens', 'lei', 'j']], ['0010', '0020']],
    'B_04.01': ['Nutzende Unternehmen', [['0010', 'Vertragsreferenz', 't', 'j'], ['0020', 'LEI des nutzenden Unternehmens', 'lei', 'j'], ['0030', 'Zweigniederlassung oder nicht', 't', 'j'], ['0040', 'Kennung der Zweigniederlassung', 't', 'o']], ['0010', '0020', '0040']],
    'B_05.01': ['IKT-Drittdienstleister', [['0010', 'Kennung', 'id', 'j'], ['0020', 'Art der Kennung', 't', 'j'], ['0030', 'Weitere Kennung', 't', 'o'], ['0040', 'Art der weiteren Kennung', 't', 'o'], ['0050', 'Name', 't', 'j'], ['0060', 'Name in lateinischer Schrift', 't', 'j'], ['0070', 'Art der Person', 't', 'j'], ['0080', 'Land des Hauptsitzes', 'land', 'j'], ['0090', 'Währung', 'cur', 'direkt'], ['0100', 'Jährliche Gesamtkosten', 'g', 'direkt'], ['0110', 'Kennung der obersten Muttergesellschaft', 't', 'j'], ['0120', 'Art dieser Kennung', 't', 'j']], ['0010']],
    'B_05.02': ['Lieferketten', [['0010', 'Vertragsreferenz', 't', 'j'], ['0020', 'Art der IKT-Dienstleistung', 't', 'j'], ['0030', 'Kennung des Dienstleisters', 'id', 'j'], ['0040', 'Art der Kennung', 't', 'j'], ['0050', 'Rang', 'n', 'j'], ['0060', 'Kennung des Auftraggebers in der Kette', 't', 'rang'], ['0070', 'Art dieser Kennung', 't', 'rang']], ['0010', '0020', '0030', '0050', '0060']],
    'B_06.01': ['Funktionen', [['0010', 'Funktionskennung', 'f', 'j'], ['0020', 'Lizenzierte Tätigkeit', 't', 'j'], ['0030', 'Name der Funktion', 't', 'j'], ['0040', 'LEI des Unternehmens', 'lei', 'j'], ['0050', 'Kritisch oder wichtig', 't', 'j'], ['0060', 'Begründung', 't', 'o'], ['0070', 'Letzte Bewertung', 'd', 'j'], ['0080', 'Wiederanlaufziel, Stunden', 'n', 'j'], ['0090', 'Wiederherstellungspunkt, Stunden', 'n', 'j'], ['0100', 'Auswirkung einer Einstellung', 't', 'j']], ['0010']],
    'B_07.01': ['Bewertung der IKT-Dienstleistungen', [['0010', 'Vertragsreferenz', 't', 'j'], ['0020', 'Kennung des Dienstleisters', 'id', 'j'], ['0030', 'Art der Kennung', 't', 'j'], ['0040', 'Art der IKT-Dienstleistung', 't', 'j'], ['0050', 'Ersetzbarkeit', 't', 'j'], ['0060', 'Grund eingeschränkter Ersetzbarkeit', 't', 'subst'], ['0070', 'Letztes Audit', 'd', 'j'], ['0080', 'Exit-Plan vorhanden', 't', 'j'], ['0090', 'Rückführung ins eigene Haus', 't', 'j'], ['0100', 'Auswirkung einer Einstellung', 't', 'j'], ['0110', 'Alternative Dienstleister ermittelt', 't', 'j'], ['0120', 'Alternative', 't', 'o']], ['0010', '0020', '0040']],
    'B_99.01': ['Eigene Begriffe', [['0010', 'Spaltencode', 't', 'j'], ['0020', 'Spaltenname', 't', 'j'], ['0030', 'Option', 't', 'j'], ['0040', 'Eigene Beschreibung', 't', 'j']], ['0010', '0030']]
  };
  /* Verweise zwischen Tabellen: [von Tabelle, Spalte, zu Tabelle, Spalte] */
  const REFS = [['B_02.02', '0010', 'B_02.01', '0010'], ['B_02.02', '0020', 'B_01.02', '0010'], ['B_02.02', '0030', 'B_05.01', '0010'], ['B_02.02', '0050', 'B_06.01', '0010'], ['B_02.03', '0010', 'B_02.01', '0010'], ['B_03.01', '0010', 'B_02.01', '0010'], ['B_03.02', '0010', 'B_02.01', '0010'], ['B_03.02', '0020', 'B_05.01', '0010'], ['B_04.01', '0010', 'B_02.01', '0010'], ['B_04.01', '0020', 'B_01.02', '0010'], ['B_05.02', '0010', 'B_02.01', '0010'], ['B_05.02', '0030', 'B_05.01', '0010'], ['B_05.02', '0060', 'B_05.01', '0010'], ['B_06.01', '0040', 'B_01.02', '0010'], ['B_07.01', '0010', 'B_02.01', '0010'], ['B_07.01', '0020', 'B_05.01', '0010']];
  /* Anforderungen DORA, Kurzfassungen. [id, Artikel, Titel, Beschreibung, nur ohne vereinfachten Rahmen, Gebiet] */
  const ANF = [['5-2', 'Art. 5 Abs. 2', 'Verantwortung der Geschäftsleitung', 'Die Geschäftsleitung legt den Rahmen für das IKT-Risikomanagement fest, genehmigt und überwacht ihn und trägt die Verantwortung.', 1, 'gov'], ['6-1', 'Art. 6 Abs. 1', 'Rahmen für das IKT-Risikomanagement', 'Es gibt einen soliden, umfassenden und dokumentierten Rahmen als Teil des Risikomanagements.', 1, 'gov'], ['6-5', 'Art. 6 Abs. 5', 'Rahmen regelmäßig überprüfen', 'Der Rahmen wird mindestens einmal im Jahr und nach schwerwiegenden Vorfällen überprüft. Für Kleinstunternehmen gilt ein regelmäßiger Abstand.', 1, 'gov'], ['8-1', 'Art. 8 Abs. 1', 'Funktionen und Assets erfassen', 'IKT-gestützte Geschäftsfunktionen, Rollen, Informations- und IKT-Assets und ihre Abhängigkeiten sind ermittelt, eingestuft und dokumentiert.', 1, 'fkt'], ['8-2', 'Art. 8 Abs. 2', 'IKT-Risiken laufend ermitteln', 'Quellen von IKT-Risiken, Bedrohungen und Schwachstellen werden fortlaufend ermittelt und bewertet.', 1, 'risk'], ['8-7', 'Art. 8 Abs. 7', 'Altsysteme jährlich bewerten', 'Für alle Altsysteme gibt es mindestens einmal im Jahr eine eigene IKT-Risikobewertung.', 1, 'risk'], ['9-4e', 'Art. 9 Abs. 4 Buchst. e', 'Kontrolliertes Änderungsmanagement', 'Änderungen an IKT-Systemen werden erfasst, getestet, bewertet, genehmigt, umgesetzt und überprüft.', 1, 'chg'], ['10-1', 'Art. 10 Abs. 1', 'Anomalien erkennen', 'Es gibt Mechanismen, um ungewöhnliche Aktivitäten und mögliche einzelne Ausfallpunkte früh zu erkennen.', 1, 'fkt'], ['11-1', 'Art. 11 Abs. 1', 'Geschäftsfortführung', 'Es gibt eine umfassende Leitlinie für die IKT-Geschäftsfortführung.', 1, 'plan'], ['11-5', 'Art. 11 Abs. 5', 'Geschäftsauswirkungsanalyse', 'Die Auswirkungen schwerwiegender Betriebsunterbrechungen sind mit einer Business Impact Analysis bewertet.', 1, 'plan'], ['11-6', 'Art. 11 Abs. 6', 'Pläne testen', 'Pläne für Fortführung und Wiederherstellung werden mindestens einmal im Jahr und nach wesentlichen Änderungen getestet.', 1, 'test'], ['12-1', 'Art. 12 Abs. 1', 'Datensicherung und Wiederherstellung', 'Verfahren für Datensicherung und Wiederherstellung sind festgelegt und dokumentiert.', 1, 'plan'], ['13-2', 'Art. 13 Abs. 2', 'Aus Vorfällen lernen', 'Nach schwerwiegenden Vorfällen gibt es eine Nachbetrachtung mit Ursachen und Verbesserungen.', 1, 'inc'], ['13-6', 'Art. 13 Abs. 6', 'Schulung und Sensibilisierung', 'Programme zur Sensibilisierung und Schulungen sind Pflichtbestandteil der Mitarbeiterschulung, auch für die Leitungsebene.', 1, 'lern'], ['14-1', 'Art. 14 Abs. 1', 'Krisenkommunikation', 'Es gibt Pläne für die Kommunikation bei schwerwiegenden Vorfällen oder Schwachstellen.', 1, 'plan'], ['16-1', 'Art. 16 Abs. 1', 'Vereinfachter Rahmen', 'Für bestimmte kleine Unternehmen gilt ein vereinfachter IKT-Risikomanagementrahmen anstelle der Artikel 5 bis 15.', 2, 'gov'], ['17-1', 'Art. 17 Abs. 1', 'Prozess für IKT-Vorfälle', 'IKT-Vorfälle werden erkannt, behandelt und gemeldet, alle Vorfälle und erheblichen Cyberbedrohungen werden erfasst.', 0, 'inc'], ['18-1', 'Art. 18 Abs. 1', 'Vorfälle klassifizieren', 'IKT-Vorfälle werden anhand der festgelegten Kriterien klassifiziert.', 0, 'inc'], ['19-4', 'Art. 19 Abs. 4', 'Schwerwiegende Vorfälle melden', 'Erstmeldung, Zwischenmeldung und Abschlussmeldung gehen fristgerecht an die zuständige Behörde.', 0, 'inc'], ['24-6', 'Art. 24 Abs. 6', 'Jährliche Tests', 'Systeme und Anwendungen für kritische oder wichtige Funktionen werden mindestens einmal im Jahr angemessen getestet. Gilt nicht für Kleinstunternehmen.', 3, 'test'], ['26-1', 'Art. 26 Abs. 1', 'Bedrohungsorientierte Penetrationstests', 'Dazu verpflichtete Unternehmen führen mindestens alle drei Jahre einen TLPT durch.', 4, 'test'], ['28-2', 'Art. 28 Abs. 2', 'Strategie für IKT-Drittparteienrisiko', 'Es gibt eine Strategie für das Risiko durch IKT-Drittdienstleister, die regelmäßig überprüft wird.', 3, 'dl'], ['28-3', 'Art. 28 Abs. 3', 'Informationsregister', 'Alle Verträge über IKT-Dienstleistungen stehen in einem aktuellen Informationsregister.', 0, 'reg'], ['28-8', 'Art. 28 Abs. 8', 'Exit-Strategien', 'Für IKT-Dienstleistungen zu kritischen oder wichtigen Funktionen gibt es Exit-Strategien.', 0, 'dl'], ['29-1', 'Art. 29 Abs. 1', 'Konzentrationsrisiko', 'Vor Vertragsschluss wird geprüft, ob ein IKT-Konzentrationsrisiko entsteht.', 0, 'dl'], ['30-2', 'Art. 30 Abs. 2', 'Vertragsinhalte, alle IKT-Verträge', 'Verträge enthalten die Mindestinhalte für alle IKT-Dienstleistungen.', 0, 'dl'], ['30-3', 'Art. 30 Abs. 3', 'Vertragsinhalte, kritische oder wichtige Funktionen', 'Verträge zu kritischen oder wichtigen Funktionen enthalten zusätzliche Mindestinhalte.', 0, 'dl']].map(([id, art, t, d, g, geb]) => ({ id: 'dora:' + id, rw: 'dora', art, t, d, g, geb, q: 'dora' }));
  const PROFILE = [['dora', 'DORA', 'Digitale operationale Resilienz im Finanzsektor'], ['nis2', 'NIS2', 'Cybersicherheit wesentlicher und wichtiger Einrichtungen'], ['iso27001', 'ISO 27001', 'Informationssicherheit'], ['iso22301', 'ISO 22301', 'Geschäftsfortführung'], ['bsi', 'BSI IT-Grundschutz', 'Grundschutz des BSI'], ['intern', 'Interne Richtlinien', 'Eigene Vorgaben der Organisation']];
  const api = { STAND, Q, REGEL, regel, UART, IKT, LAND, EUL, CUR, VERTRAG, MF, TAB, REFS, ANF, PROFILE, ENDLOS: '9999-12-31' };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ResilienzRecht = api;
})(typeof self !== 'undefined' ? self : this);
