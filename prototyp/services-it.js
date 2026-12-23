/* Beispielservices der IT, übernommen aus einer Serviceliste (Name, Beschreibung, Kategorie). „Drucken“ und „E-Mail“ gab es im Katalog schon und fehlen deshalb hier.
   Zeile: Kennung, Name, Beschreibung, Kategorie, Icon, Tage für Anfragen, Schritt, Name der Serviceumgebung (leer: nur intern, ohne SLA) */
self.ITServices = S => {
  if (S.itsvc || !S.acc.some(a => a.id === 'it') || !S.teams.some(t => t.id === 't-it')) return; S.itsvc = 1;
  const K = [['m365', 'Microsoft 365', 'biz'], ['inf3', 'Arbeitsplatz und Netzwerk', 'inf'], ['inf4', 'Infrastruktur-Services', 'inf'], ['zug', 'Zugang und Identität', '', 'fingerprint']].filter(k => !S.kats.some(x => x.id === k[0]) && (!k[2] || S.kats.some(x => x.id === k[2])));
  K.forEach(([id, name, up, ic]) => S.kats.push({ id, name, up, ic })); const da = id => S.kats.some(k => k.id === id) ? id : S.kats[0].id, U = n => S.usr.some(u => u.n === n) ? n : '', own = S.acc.find(a => a.id === 'it').lead;
  if (S.org && !S.org.some(o => o.id === 'o-ms')) S.org.push({ id: 'o-ms', name: 'Microsoft', up: '', acc: 'it', web: 'https://www.microsoft.com/', d: {} });
  [
    ['pc', 'Mein Computer', 'Alles rund um deinen Arbeitsplatzrechner: Desktop oder Laptop mit Monitor, Tastatur und Maus, dazu Betriebssystem und lokale Programme wie Office, Outlook, Adobe, Virenschutz und Browser.', 'inf2', 'desktop_windows', 5, 'Arbeitsplatz prüfen und einrichten', 'Mein Computer Zentrale'],
    ['net', 'Netzwerkzugang', 'Zugang zum lokalen Netzwerk per Kabel und WLAN für die Geräte im Unternehmen.', 'inf3', 'wifi', 2, 'Netzwerkzugang einrichten', 'Netzwerkzugang Zentrale'],
    ['vpn', 'VPN', 'Sicherer Zugang zum Firmennetz von außen, unterwegs, mobil oder im Homeoffice.', 'inf3', 'vpn_key', 1, 'VPN-Zugang einrichten', 'VPN Produktiv'],
    ['fil', 'Gemeinsame Ordner', 'Dateien auf Netzlaufwerken ablegen und gemeinsam nutzen, sicher und mit passenden Rechten.', 'inf3', 'folder_shared', 1, 'Ordner und Rechte einrichten', 'Gemeinsame Ordner Produktiv'],
    ['tms', 'Microsoft Teams', 'Hilfe zu Microsoft Teams: Chat, Videobesprechungen und gemeinsames Arbeiten an Dateien.', 'm365', 'groups', 1, 'Anliegen zu Teams bearbeiten', 'Microsoft Teams Produktiv'],
    ['mso', 'Microsoft 365, weitere Produkte', 'Hilfe zu Word, Excel, PowerPoint, OneNote und den anderen Anwendungen aus Microsoft 365.', 'm365', 'apps', 2, 'Anliegen zu Microsoft 365 bearbeiten', 'Microsoft 365 Produktiv'],
    ['spo', 'Microsoft SharePoint', 'Hilfe zu SharePoint, der Plattform für gemeinsame Dokumente und Informationen.', 'm365', 'share', 2, 'Anliegen zu SharePoint bearbeiten', 'Microsoft SharePoint Produktiv'],
    ['tel', 'Telefonie', 'Festnetz mit Telefonanlage, Anrufbeantworter und schnurlosen DECT-Geräten.', 'inf3', 'call', 3, 'Telefon einrichten', 'Telefonie Zentrale'],
    ['mob', 'Mein Mobiltelefon', 'Hilfe und Wartung für Firmenhandys, auch zu SIM-Karten und Roaming.', 'inf2', 'smartphone', 3, 'Mobiltelefon einrichten', 'Mein Mobiltelefon Produktiv'],
    ['tab', 'Mein Tablet', 'Hilfe und Wartung für Firmentablets, im Büro und unterwegs.', 'inf2', 'tablet_mac', 3, 'Tablet einrichten', 'Mein Tablet Produktiv'],
    ['kto', 'Benutzerkonto', 'Passwort zurücksetzen, Namen ändern oder Einstellungen deines Benutzerkontos anpassen.', 'zug', 'manage_accounts', 1, 'Benutzerkonto anpassen', 'Benutzerkonto Produktiv'],
    ['jml', 'Eintritt, Wechsel und Austritt', 'Alle IT-Aufgaben, wenn jemand ins Unternehmen kommt, Abteilung oder Rolle wechselt oder geht.', 'zug', 'transfer_within_a_station', 5, 'Zugänge und Geräte anpassen', 'Eintritt, Wechsel und Austritt Zentrale'],
    ['avt', 'Medientechnik in Besprechungsräumen', 'Hilfe zu Projektoren, Monitoren und weiterer Technik in Besprechungsräumen.', 'inf3', 'videocam', 1, 'Medientechnik prüfen', 'Medientechnik Zentrale'],
    ['ausl', 'Arbeiten im Ausland', 'Unterstützung für alle, die außerhalb ihres Landes arbeiten: Möglichkeiten, Organisation und nötige Ausstattung.', 'inf3', 'travel_explore', 5, 'Arbeiten im Ausland vorbereiten', 'Arbeiten im Ausland Produktiv'],
    ['plus', 'Zusätzliche IT-Unterstützung', 'Mehr Hilfe durch das IT-Team, wenn ein Projekt oder eine Aufgabe sie braucht.', 'inf3', 'support_agent', 5, 'Unterstützung einplanen', 'Zusätzliche IT-Unterstützung Zentrale'],
    ['xur', 'Service Management, Xurrent Support', 'Informationen zum Self-Service-Portal auf der Xurrent-Plattform. Melde Probleme oder schlage Verbesserungen vor.', 'inf3', 'help_center', 2, 'Anliegen zu Xurrent bearbeiten', 'Xurrent Produktiv'],
    ['ent', 'Sichere Entsorgung von IT-Geräten', 'Alte IT-Geräte sicher entsorgen. Alle Daten werden vorher nach Sicherheitsvorgaben gelöscht.', 'inf4', 'delete_sweep', 10, 'Daten löschen und Gerät entsorgen', 'Sichere Entsorgung Zentrale'],
    ['isv', 'Infrastruktur', 'Grundlage der anderen Services: Server, Datenbanken, Speicher, Rechenzentrum oder Cloud, dazu Datensicherung und Wiederherstellung.', 'inf4', 'dns', 5, 'Infrastruktur anpassen', ''],
    ['nsv', 'Netzwerkbetrieb', 'Betrieb der Netzwerke an allen Standorten, damit Kommunikation und Datenübertragung zuverlässig laufen.', 'inf4', 'hub', 5, 'Netzwerk anpassen', ''],
    ['msp', 'Microsoft Support', 'Hilfe direkt von Microsoft zu allen Microsoft-Produkten.', 'm365', 'contact_support', 3, 'Fall bei Microsoft eröffnen', 'Microsoft Support Produktiv', 'o-ms'],
    ['int', 'Internetzugang', 'Hilfe, wenn Webseiten, Online-Anwendungen oder andere Angebote im Internet nicht erreichbar sind.', 'inf3', 'language', 1, 'Internetzugang prüfen', 'Internetzugang Zentrale']
  ].forEach(([k, name, d, kat, ic, days, schritt, bst, prov]) => {
    const id = 'it' + k; S.svc.push({ id, name, acc: 'it', ic, kat: da(kat), d, days, parts: [['it', schritt, null]], prov: prov || (S.org?.some(o => o.id === 'o1') ? 'o1' : undefined), r: { owner: own, support: 't-it', first: 'sd', problem: U('David Wolf'), change: U('Mona Keller'), release: U('David Wolf'), know: [U('Mona Keller') || own] } });
    S.bst.push({ id: id + 'b1', svc: id, name: bst || name + ' Produktiv' }); S.ang.push({ id: id + 'o1', svc: id, name: 'Standard ' + name, inc: '', hrs: 'Mo bis Fr, 8 bis 17 Uhr', rd: days, ih: 24 });
    if (bst) S.sla.push({ id: id + 'l1', svc: id, b: id + 'b1', o: id + 'o1', who: S.grp[0], name: `Standard ${bst} für alle Mitarbeitenden`, at: Date.now() - 30 * 864e5, on: 1 });
  });
  /* Drei Vereinbarungen, die Leistungen beziehen: zwei intern, eine von einem externen Anbieter */
  const da2 = b => S.bst.some(x => x.id === b), B = l => l.filter(da2).map(w => ({ k: 'bst', w }));
  [['sup', 'isv', 'Infrastruktur für E-Mail, Ordner und SAP', ['s3b1', 'itfilb1', 's10b1']], ['sup', 'nsv', 'Netzwerkbetrieb für VPN, Netzwerk- und Internetzugang', ['itvpnb1', 'itnetb1', 'itintb1']], ['in', 'msp', 'Microsoft Support für Teams, SharePoint und Microsoft 365', ['ittmsb1', 'itspob1', 'itmsob1']]].forEach(([typ, k, name, b]) => { const abd = B(b); if (abd.length) S.sla.push({ id: `it${k}x1`, typ, svc: 'it' + k, b: `it${k}b1`, o: `it${k}o1`, vh: [{ v: `it${k}o1v1`, ab: 0, wie: 'erst' }], abd, name, von: Date.now() - 30 * 864e5, bis: 0, at: Date.now() - 30 * 864e5, on: 1 }); });
};
