/* Kanäle: Portal, Microsoft Teams, Slack, Google Chat. Keine Oberfläche, kein Speicher. Regeln: docs/kanaele.md
   cfg = S.co.kan: {teams: {an, inhalt: 'voll' | 'kurz'}, …}. Person: u.kan = bevorzugter Kanal, u.anl = {msg, stand, fertig} */
(function (root) {
  const KAN = { portal: ['Portal', 'home'], teams: ['Microsoft Teams', 'forum'], slack: ['Slack', 'tag'], gchat: ['Google Chat', 'chat'] }, CHAT = ['teams', 'slack', 'gchat'], ANL = { msg: 'Neue Nachrichten', stand: 'Neuer Stand', fertig: 'Erledigt oder abgelehnt' };
  const verbunden = (cfg, k) => k === 'portal' || CHAT.includes(k) && !!cfg?.[k]?.an, kanaele = cfg => CHAT.filter(k => verbunden(cfg, k));
  /* Ist der gewählte Kanal nicht verbunden, gilt das Portal. Die Wahl bleibt gespeichert. */
  const wahl = (u, cfg) => verbunden(cfg, u?.kan) ? u.kan : 'portal', will = (u, a) => (u?.anl?.[a] ?? 1) === 1;
  /* Ereignis im Audittrail → Anlass. Interne Nachrichten (msgi) gehören nie dazu. */
  const ANLASS = { msg: 'msg', start: 'stand', fertig: 'stand', weiter: 'stand', auf: 'stand', neu: 'stand', ende: 'fertig' }, anlass = t => Object.prototype.hasOwnProperty.call(ANLASS, t) ? ANLASS[t] : '';
  /* Wen betrifft es? Wer nur mitbetroffen ist, bekommt keine Nachrichten. Niemand wird über das eigene Tun informiert. */
  const empfaenger = (r, a, wer) => [...new Set([r.by, ...(a === 'msg' ? [] : r.auch || [])])].filter(n => n && n !== wer);
  /* Geschützte Konten: im Chat nur Nummer und Link */
  const kurz = (cfg, k, geschuetzt) => !!geschuetzt || cfg?.[k]?.inhalt !== 'voll';
  /* Was im Chat geschrieben wurde: Hilfe, Stand, Ergänzung zu einem Ticket oder ein neues Anliegen */
  const befehl = text => { const t = String(text || '').trim(), n = t.toLowerCase().replace(/[.!?]+$/, ''); if (!t) return { k: 'leer' }; if (t === '?' || /^(hilfe|help|aide)$/.test(n)) return { k: 'hilfe' }; if (/^(stand|status|tickets|meine tickets|my tickets|mes tickets)$/.test(n)) return { k: 'stand' }; const m = /^(?:#|ticket\s+#?)(\d{1,9})(?![\d])\s*[:,–-]?\s*([\s\S]*)$/i.exec(t); return m ? { k: 'ticket', id: +m[1], x: m[2].trim() } : { k: 'neu', x: t }; };
  const api = { KAN, CHAT, ANL, verbunden, kanaele, wahl, will, anlass, empfaenger, kurz, befehl };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KanalLogik = api;
})(typeof self !== 'undefined' ? self : this);
