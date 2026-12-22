/* Logik für Nachrichten im Ticket. Keine Oberfläche, kein Speicher.
   Eintrag: {w, n, x, at, m: 1 = Nachricht, sonst Ereignis, int: 1 = intern}. ich: {team: darf am Ticket arbeiten, zugang: darf das Ticket sehen, portal} */
(function (root) {
  const sichtbar = (l, ich) => !l.int || !!ich.team && !ich.portal;
  const darfSchreiben = (int, ich) => int ? !!ich.team && !ich.portal : !!ich.zugang;
  /* f: alle | offen | intern */
  const zeige = (log, ich, f, ereignisse) => log.filter(l => sichtbar(l, ich) && (l.m || ereignisse) && (f === 'offen' ? !l.int : f === 'intern' ? !!l.int : true));
  const neu = (log, ich, name, seit) => log.filter(l => l.m && l.n !== name && l.at > (seit || 0) && sichtbar(l, ich)).length;
  const EREIGNIS = /^(Erledigt|Wieder offen|Genehmigt|Abgelehnt|Weitergeleitet|Service angelegt)\b|ist jetzt dabei:| übernimmt$|: wieder für alle offen$/;
  const alt = l => l.m === undefined && !EREIGNIS.test(l.x) ? { ...l, m: 1, n: l.w.split(',')[0] } : l;
  const api = { sichtbar, darfSchreiben, zeige, neu, alt };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.NachrichtenLogik = api;
})(typeof self !== 'undefined' ? self : this);
