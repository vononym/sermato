/* Logik für Knowledge-Artikel: Geltungsbereich, Auswahl im Portal, Redaktions-Flow. Keine Oberfläche, kein Speicher.
   Inhalt i: {titel, kurz, worte, art, spr, ziel, bl:[Bausteine], min, ic, bst:[], ci:[], bez:[], fx:{}, gab, gbis, rev, ng}. Leere bst und ci heißt: gilt für den ganzen Service.
   Baustein: {id, k, t, ...}. k: h Überschrift, t Text, l Liste, c Checkliste, s Schritte, tab Tabelle, bild, video, datei, link, code, info, warn, toc, art, folien */
(function (root) {
  const PS = typeof module !== 'undefined' && module.exports ? require('./portal-suche.js') : root.PortalSuche;
  const eng = i => i.bst.length > 0 || i.ci.length > 0;
  /* Passt der Artikel zur Auswahl aus Service, Serviceumgebung und (falls bekannt) CI? */
  const gilt = (a, w) => a.svc === w.svc && (!eng(a.i) || a.i.bst.includes(w.b) || !!w.ci && a.i.ci.includes(w.ci));
  /* Darf die Person den Artikel im Portal sehen? deckung: [{svc, b}] mit gültigem SLA, cis: [{id, bst:[]}] */
  const sichtbar = (a, deckung, cis) => { const b = new Set(deckung.filter(d => d.svc === a.svc).map(d => d.b)); return b.size > 0 && (!eng(a.i) || a.i.bst.some(x => b.has(x)) || a.i.ci.some(c => cis.find(x => x.id === c)?.bst.some(x => b.has(x)))); };
  const zeilen = t => String(t || '').split('\n').map(x => x.trim()).filter(Boolean), blank = t => String(t || '').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/\*\*|`/g, '').replace(/(^|\s)\*(\S[^*]*)\*/g, '$1$2');
  const bText = b => b.k === 'tab' ? (b.z || []).flat().join(' ') : b.k === 'folien' ? (b.f || []).map(f => `${f.h} ${f.t}`).join(' ') : blank(b.t);
  const volltext = i => [i.titel, i.kurz, i.worte, i.ng?.ziel, ...Object.values(i.fx || {}), ...(i.bl || []).map(bText)].filter(Boolean).join(' ');
  /* Ein Abschnitt beginnt mit jeder Überschrift. Seine Kennung ist die des ersten Bausteins, damit Lernfortschritt Änderungen übersteht. */
  const abschnitte = bl => { const l = []; for (const b of bl || []) { if (b.k === 'toc') continue; if (b.k === 'h' || !l.length) l.push({ id: b.id, name: b.k === 'h' ? b.t : '', bl: [] }); if (b.k !== 'h') l.at(-1).bl.push(b); } return l; };
  const leerB = b => b.k === 'toc' ? false : ['bild', 'video', 'datei'].includes(b.k) ? !b.d : b.k === 'link' ? !b.u : b.k === 'art' ? !b.a : b.k === 'tab' ? !(b.z || []).flat().some(x => String(x).trim()) : b.k === 'folien' ? !(b.f || []).some(f => f.h.trim() || f.t.trim()) : !String(b.t || '').trim();
  /* Lebenszyklus: entwurf → pruef → frei → live → ueber (Überprüfung erforderlich) → arch */
  const zeitOk = (i, h) => (!i.gab || i.gab <= h) && (!i.gbis || i.gbis >= h), aktiv = (a, h) => !!a.live && !a.aus && zeitOk(a.live.i, h);
  const entwurfStand = e => e.st === 'entwurf' ? 'entwurf' : e.st === 'bereit' ? 'frei' : 'pruef', status = (a, h) => a.aus ? 'arch' : a.live ? a.live.next && a.live.next <= h || a.live.i.gbis && a.live.i.gbis < h ? 'ueber' : 'live' : a.ent ? entwurfStand(a.ent) : 'arch';
  /* Für wen: '' = alle, die den Service nutzen, ex = nur Experten, g:<Gruppe> = eine Personengruppe */
  const zielOk = (i, p) => !i.ziel || (i.ziel === 'ex' ? !!p.ex : i.ziel === 'g:' + p.g);
  /* Volltextsuche mit Rangfolge: Nummer, Titel, Schlagwörter, Kurzbeschreibung, Inhalt. zeile: {nr, i} */
  function suche(text, l) {
    const t = String(text || '').trim(), q = [...new Set(PS.worte(t).filter(w => w.length > 1 && !PS.STOPP.has(w)))]; if (!t) return []; const nr = l.filter(x => x.nr && x.nr.toLowerCase() === t.toLowerCase()); if (nr.length) return nr; if (!q.length) return [];
    const best = (w, ws) => Math.max(0, ...ws.map(x => PS.trifft(w, x)));
    return l.map(x => { const f = [[PS.worte(x.i.titel), 4], [PS.worte(x.i.worte), 3], [PS.worte(x.i.kurz), 2], [PS.worte(volltext(x.i)), 1]], w = q.map(y => Math.max(...f.map(([ws, g]) => g * best(y, ws)))); return { x, n: w.filter(Boolean).length, w: w.reduce((a, b) => a + b, 0) }; }).filter(y => y.n >= Math.max(1, Math.ceil(q.length * .5))).sort((a, b) => b.n - a.n || b.w - a.w).map(y => y.x);
  }
  /* Abweichende Redaktions-Flows nach Wissensart, Servicekategorie und Zielgruppe. Der genaueste gewinnt, sonst gilt der Standard. */
  function flowFuer(w, c) { const n = r => (r.art ? 4 : 0) + (r.kat ? 2 : 0) + (r.ziel ? 1 : 0), r = (w.regeln || []).filter(r => n(r) && (!r.art || r.art === c.art) && (!r.kat || c.kats.includes(r.kat)) && (!r.ziel || (r.ziel === 'ex' ? c.ziel === 'ex' : c.ziel !== 'ex'))).sort((a, b) => n(b) - n(a))[0]; return r ? { ...w, schritte: r.schritte, sprung: r.sprung, regel: r.id } : w; }
  const treffer = (a, text) => { const q = PS.worte(text), w = PS.worte(`${a.i.titel} ${a.i.worte}`); return [...new Set(q)].reduce((s, x) => s + Math.max(0, ...w.map(y => PS.trifft(x, y))), 0); };
  /* Bester Artikel: am CI vor an der Serviceumgebung vor am Service, bei Gleichstand der mit mehr Worttreffern */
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
    if (p.schritte.some(s => !WER.includes(s.wer))) e.push('Wähle bei jedem Schritt, wer prüft.'); for (const x of p.regeln || []) if (!x.art && !x.kat && !x.ziel) e.push('Leg bei jeder Abweichung fest, wofür sie gilt.'); if (!(Number.isInteger(p.monate) && p.monate >= 0 && p.monate <= 60)) e.push('Das Prüfintervall liegt zwischen 0 und 60 Monaten.'); return e;
  }
  function inhaltFehler(i) { const e = [], ohne = (i.bl || []).filter(b => b.k === 'bild' && b.d && !String(b.alt || '').trim()); if (!String(i.titel || '').trim()) e.push('Gib dem Artikel einen Titel.'); if (!(i.bl || []).some(b => !['h', 'toc'].includes(b.k) && !leerB(b))) e.push('Der Artikel hat noch keinen Inhalt.'); if (ohne.length) e.push('Beschreibe jedes Bild kurz, damit auch blinde Menschen den Artikel nutzen können.'); if (i.gab && i.gbis && i.gbis < i.gab) e.push('„Gültig bis“ liegt vor „Gültig ab“.'); if (!(i.min >= 1 && i.min <= 120)) e.push('Die Dauer liegt zwischen 1 und 120 Minuten.'); return e; }
  function plusMonate(tag, n) { const [j, m, t] = tag.split('-').map(Number), z = new Date(Date.UTC(j, m - 1 + n, 1)), l = new Date(Date.UTC(z.getUTCFullYear(), z.getUTCMonth() + 1, 0)).getUTCDate(); z.setUTCDate(Math.min(t, l)); return z.toISOString().slice(0, 10); }
  const api = { zeilen, blank, volltext, abschnitte, leerB, zeitOk, aktiv, status, entwurfStand, zielOk, suche, flowFuer, gilt, sichtbar, beste, ciAusText, weiter, darfPruefen, darfLive, prozessFehler, inhaltFehler, plusMonate, WER };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WissenLogik = api;
})(typeof self !== 'undefined' ? self : this);
