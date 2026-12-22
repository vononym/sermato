/* Logik für Knowledge-Artikel: Geltungsbereich, Auswahl im Portal, redaktioneller Prozess. Keine Oberfläche, kein Speicher.
   Inhalt i: {titel, kurz, worte, schritte:[], min, ic, bst:[], ci:[]}. Leere bst und ci heißt: gilt für den ganzen Service. */
(function (root) {
  const PS = typeof module !== 'undefined' && module.exports ? require('./portal-suche.js') : root.PortalSuche;
  const eng = i => i.bst.length > 0 || i.ci.length > 0;
  /* Passt der Artikel zur Auswahl aus Service, Bereitstellung und (falls bekannt) CI? */
  const gilt = (a, w) => a.svc === w.svc && (!eng(a.i) || a.i.bst.includes(w.b) || !!w.ci && a.i.ci.includes(w.ci));
  /* Darf die Person den Artikel im Portal sehen? deckung: [{svc, b}] mit gültigem SLA, cis: [{id, bst:[]}] */
  const sichtbar = (a, deckung, cis) => { const b = new Set(deckung.filter(d => d.svc === a.svc).map(d => d.b)); return b.size > 0 && (!eng(a.i) || a.i.bst.some(x => b.has(x)) || a.i.ci.some(c => cis.find(x => x.id === c)?.bst.some(x => b.has(x)))); };
  const treffer = (a, text) => { const q = PS.worte(text), w = PS.worte(`${a.i.titel} ${a.i.worte}`); return [...new Set(q)].reduce((s, x) => s + Math.max(0, ...w.map(y => PS.trifft(x, y))), 0); };
  /* Bester Artikel: am CI vor an der Bereitstellung vor am Service, bei Gleichstand der mit mehr Worttreffern */
  function beste(l, w, text, kiId) {
    const p = l.filter(a => gilt(a, w)).map(a => ({ a, t: treffer(a, text), s: w.ci && a.i.ci.includes(w.ci) ? 2 : a.i.bst.includes(w.b) ? 1 : 0 })).filter(x => x.t > 0 || x.s === 2 || x.a.id === kiId);
    return p.sort((x, y) => (y.s === 2) - (x.s === 2) || (y.a.id === kiId) - (x.a.id === kiId) || (y.t + y.s) - (x.t + x.s))[0]?.a || null;
  }
  /* Nennt der Text ein bestimmtes Gerät, z. B. „Etage 3“? Nur bei eindeutigem Treffer. */
  function ciAusText(text, cis) {
    const q = PS.worte(text), p = cis.map(c => { const n = PS.worte(c.name), o = PS.worte(c.ort || ''); return { id: c.id, n: Math.max(n.length && n.every(x => q.includes(x)) ? 2 : 0, o.length && o.every(x => q.includes(x)) ? 1 : 0) }; }).filter(x => x.n).sort((a, b) => b.n - a.n);
    return p.length && (p.length === 1 || p[0].n > p[1].n) ? p[0].id : null;
  }

  /* Redaktioneller Prozess: Entwurf → frei wählbare Prüfschritte → bereit → produktiv. Produktiv schaltet immer nur der Knowledge Manager. */
  const WER = ['experte', 'team', 'owner', 'km'];
  const weiter = (weg, st) => { const n = st === 'entwurf' ? 0 : weg.findIndex(s => s.id === st) + 1; return st !== 'entwurf' && n === 0 ? 'bereit' : weg[n]?.id || 'bereit'; };
  /* p: {km, owner, team, ex, autor} für die handelnde Person */
  const darfPruefen = (schritt, p) => !(schritt.vier && p.autor) && !!{ experte: p.ex, team: p.team, owner: p.owner, km: p.km }[schritt.wer];
  const darfLive = (st, p, sprung) => !!p.km && (st === 'bereit' || !!sprung);
  function prozessFehler(p) {
    const e = [], n = p.schritte.map(s => String(s.name || '').trim().toLowerCase());
    if (n.some(x => !x)) e.push('Jeder Prüfschritt braucht einen Namen.'); if (new Set(n).size < n.length) e.push('Zwei Prüfschritte heißen gleich.'); if (n.length > 6) e.push('Höchstens sechs Prüfschritte.');
    if (p.schritte.some(s => !WER.includes(s.wer))) e.push('Wähle bei jedem Schritt, wer prüft.'); if (!(Number.isInteger(p.monate) && p.monate >= 0 && p.monate <= 60)) e.push('Das Prüfintervall liegt zwischen 0 und 60 Monaten.'); return e;
  }
  function inhaltFehler(i) { const e = []; if (!String(i.titel || '').trim()) e.push('Gib dem Artikel einen Titel.'); if (!i.schritte.length) e.push('Beschreibe mindestens einen Schritt.'); if (!(i.min >= 1 && i.min <= 120)) e.push('Die Dauer liegt zwischen 1 und 120 Minuten.'); return e; }
  function plusMonate(tag, n) { const [j, m, t] = tag.split('-').map(Number), z = new Date(Date.UTC(j, m - 1 + n, 1)), l = new Date(Date.UTC(z.getUTCFullYear(), z.getUTCMonth() + 1, 0)).getUTCDate(); z.setUTCDate(Math.min(t, l)); return z.toISOString().slice(0, 10); }
  const api = { gilt, sichtbar, beste, ciAusText, weiter, darfPruefen, darfLive, prozessFehler, inhaltFehler, plusMonate, WER };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WissenLogik = api;
})(typeof self !== 'undefined' ? self : this);
