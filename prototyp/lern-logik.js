/* Learning Nuggets: Zuweisung, Fortschritt, Wissensüberprüfung, Abschluss. Keine Oberfläche.
   Teil 1 sind reine Regeln. Teil 2 (dienst) bildet den Server nach: Nur er kennt die richtigen Antworten und nur er schließt ab.
   Speicher: lr Zuweisungsregeln, lz einzelne Zuweisungen, la Abschlüsse (nur anhängen), lv Prüfungsversuche (ohne Antworten), wk Einstellungen */
(function (root) {
  const W = typeof module !== 'undefined' && module.exports ? require('./wissen-logik.js') : root.WissenLogik;
  const FRAGEN = 3, tage = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5), plus = (d, n) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };

  /* ---- Zielgruppen ---- p: {id, a, g, ort, t:[], zr:[Zugriffsrollen], sr:[Servicerollen], svc:[], bst:[], ang:[]} */
  const FELD = { person: 'id', gruppe: 'g', konto: 'a', ort: 'ort', geb: 'geb', org: 'org', team: 't', rolle: 'zr', srolle: 'sr', svc: 'svc', bst: 'bst', ang: 'ang' };
  const trifft = (p, z) => z.k === 'alle' || !!z.w && !!FELD[z.k] && [].concat(p[FELD[z.k]] ?? []).includes(z.w);
  /* Einmalige Regeln gelten nur für die Personen, die beim Anlegen dazugehörten */
  const giltFuer = (r, p, heute) => !!r.an && r.ab <= heute && (r.dyn ? r.ziele.some(z => trifft(p, z)) : r.fest.includes(p.id));
  const frist = (r, heute) => r.frist.k === 'tage' ? plus(heute, r.frist.w) : r.frist.k === 'datum' ? r.frist.w >= heute ? r.frist.w : plus(heute, 14) : '';
  /* Wer darf wem zuweisen? h: {ga, ka, a, km} für die handelnde Person, km = Knowledge Manager des Service. info(z) liefert {a: Konto, svc: Service} des Ziels */
  const darfZiel = (h, z, svc, info) => { if (h.ga) return true; const i = info(z); return !!(h.ka && h.a && i.a === h.a && ['person', 'team', 'konto', 'svc', 'bst', 'ang'].includes(z.k)) || !!(h.km && ['svc', 'bst', 'ang'].includes(z.k) && i.svc === svc); };
  function regelFehler(r) {
    const e = []; if (!r.n) e.push('Wähle ein Learning Nugget.'); if (!r.ziele.length || r.ziele.some(z => z.k !== 'alle' && !z.w)) e.push('Wähle, wem du es zuweist.'); if (r.frist.k === 'tage' && !(Number.isInteger(r.frist.w) && r.frist.w >= 1 && r.frist.w <= 365)) e.push('Die Frist liegt zwischen 1 und 365 Tagen.'); if (r.frist.k === 'datum' && !r.frist.w) e.push('Wähle das Datum der Frist.');
    if (!(Number.isInteger(r.wdh) && r.wdh >= 0 && r.wdh <= 60)) e.push('Die Wiederholung liegt zwischen 0 und 60 Monaten.'); if (!(Number.isInteger(r.esk) && r.esk >= 0 && r.esk <= 90)) e.push('Die Eskalation liegt zwischen 0 und 90 Tagen.'); if (r.erin.vor.some(x => !(Number.isInteger(x) && x >= 1 && x <= 90))) e.push('Erinnerungen liegen zwischen 1 und 90 Tagen vor der Frist.'); return e;
  }

  /* ---- Status ---- */
  const gueltig = (l, heute, minv) => (!l.bis || l.bis >= heute) && l.ver >= (minv || 1), offen = z => !z.fertig && !z.weg, spaet = (z, heute) => offen(z) && !!z.frist && z.frist < heute;
  const abOk = (x, fort, vmin) => !!fort.abs[x.id] && belegt(x, fort, vmin);
  /* Videos und Folien eines Abschnitts sind weit genug angesehen */
  const belegt = (x, fort, vmin) => x.bl.every(b => b.k === 'video' && b.d ? (fort.vid[b.id] || 0) >= vmin : b.k !== 'folien' || (fort.fol[b.id] || 0) >= b.f.length);
  const fortschritt = (i, fort, vmin) => { const l = W.abschnitte(i.bl), n = l.filter(x => abOk(x, fort, vmin)).length; return { n, von: l.length, fertig: l.length > 0 && n === l.length, pct: l.length ? Math.round(n / (l.length + 1) * 100) : 0 }; };
  function stand(z, i, la, heute, minv, vmin) {
    if (z.weg) return 'weg'; if (z.fertig) { const l = la.find(x => x.id === z.fertig); return l && gueltig(l, heute, minv) ? 'fertig' : 'abgel'; }
    if (i && fortschritt(i, z.fort, vmin).fertig) return z.nein ? 'nein' : 'pruef'; return z.start ? 'arbeit' : z.ges ? 'neu' : 'zu';
  }
  /* Welche Erinnerung ist heute dran? */
  function erinnerung(z, r, heute) { if (!offen(z) || !r) return ''; const e = r.erin, n = z.frist ? tage(heute, z.frist) : null; if (n !== null && n < 0) return e.nach ? 'nach' : ''; if (n === 0) return e.tag ? 'tag' : ''; if (n !== null && e.vor.some(x => n <= x)) return 'vor'; return e.zu && z.am === heute ? 'zu' : ''; }
  /* Quote über die aktuell relevanten Pflichtzuweisungen: je Person und Nugget zählt nur die neueste */
  const aktuelle = lz => { const m = new Map(); lz.forEach(z => { if (z.pfl && !z.weg) m.set(z.u + '|' + z.n, z); }); return [...m.values()]; };
  function kennzahl(lz, ok, heute) { const l = aktuelle(lz), f = l.filter(ok).length, o = l.length - f; return { zug: l.length, fertig: f, offen: o, spaet: l.filter(z => !ok(z) && (z.fertig || spaet(z, heute))).length, quote: l.length ? Math.round(f / l.length * 100) : null }; }

  /* ---- Wissensüberprüfung ---- Frage: {id, typ: ein|mehr|wf, x, opt:[{id, x}], ok:[ids], erk, hin, ref, st: entwurf|frei} */
  const mische = (l, rnd) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const frei = i => (i.ng?.fragen || []).filter(f => f.st === 'frei');
  function ziehen(i, rnd) { const f = frei(i), g = f.length > FRAGEN ? mische(f, rnd).slice(0, FRAGEN) : f, l = i.ng.mf ? mische(g, rnd) : f.filter(x => g.includes(x)); return l.map(x => ({ id: x.id, opt: (i.ng.ma && x.typ !== 'wf' ? mische(x.opt, rnd) : x.opt).map(o => o.id) })); }
  /* Was die Oberfläche bekommt: weder Lösung noch Erklärung oder Hinweis */
  const sicht = (i, zug) => zug.map(z => { const f = i.ng.fragen.find(x => x.id === z.id); return { id: f.id, typ: f.typ, x: f.x, opt: z.opt.map(o => ({ id: o, x: f.opt.find(y => y.id === o).x })) }; });
  const richtig = (f, a) => { const s = new Set([].concat(a || [])); return s.size === f.ok.length && f.ok.every(x => s.has(x)); };
  function frageFehler(f) { const e = [], o = f.opt.map(x => x.x.trim()); if (!f.x.trim()) e.push('Schreib die Frage auf.'); if (o.length < 2 || o.some(x => !x)) e.push('Jede Frage braucht mindestens zwei ausgefüllte Antworten.'); if (new Set(o.map(x => x.toLowerCase())).size < o.length) e.push('Zwei Antworten sind gleich.'); if (!f.ok.length) e.push('Markiere die richtige Antwort.'); if (f.typ !== 'mehr' && f.ok.length > 1) e.push('Hier darf nur eine Antwort richtig sein.'); return e; }
  function nuggetFehler(i) { const e = [], g = i.ng || {}; if (!String(g.ziel || '').trim()) e.push('Schreib das Lernziel auf.'); for (const f of g.fragen || []) if (f.st === 'frei') { const x = frageFehler(f)[0]; if (x) e.push(`Frage „${f.x.trim() || 'ohne Text'}“: ${x}`); } const n = frei(i).length; if (n < FRAGEN) e.push(`Ein Learning Nugget braucht mindestens drei freigegebene Fragen. Es fehlen noch ${FRAGEN - n}.`); if (!(g.vmin >= 1 && g.vmin <= 100)) e.push('Der Mindestanteil bei Videos liegt zwischen 1 und 100 Prozent.'); return e; }
  /* Hat sich so viel geändert, dass alle es noch einmal machen sollten? */
  function wesentlich(a, b) { const q = i => JSON.stringify(frei(i).map(f => [f.x, f.opt.map(o => o.x), f.ok])), w = i => new Set(W.volltext(i).toLowerCase().split(/\s+/)); if (q(a) !== q(b)) return true; const x = w(a), y = w(b), g = [...x].filter(t => y.has(t)).length; return g / Math.max(1, x.size, y.size) < .8; }

  /* ==== Teil 2: Server-Nachbildung ====
     d: {S, heute, jetzt, id, rnd, personen: () => [p], nugget: id => {id, svc, ver, minv, i, aktiv}|null, darf: (u, n) => bool, ev: (art, z, extra) => void} */
  function dienst(d) {
    const S = d.S, Z = id => S().lz.find(z => z.id === id), offene = (u, n) => S().lz.find(z => z.u === u && z.n === n && offen(z)), leer = () => ({ abs: {}, vid: {}, fol: {} });
    const abschluss = (u, n) => { const g = d.nugget(n), l = S().la.filter(x => x.u === u && x.n === n).at(-1); return l && gueltig(l, d.heute(), g?.minv) ? l : null; };
    /* Gleicht Regeln und Personen ab: neue Mitglieder, Wiederholungen, aufgehobene Zuweisungen. Mehrfaches Ausführen ändert nichts. */
    function abgleich() {
      const h = d.heute(), ps = d.personen(); let n = 0;
      for (const id of new Set([...S().lr.map(r => r.n), ...S().lz.filter(z => offen(z) && z.pfl).map(z => z.n)])) { const g = d.nugget(id), regeln = g?.aktiv ? S().lr.filter(r => r.n === id) : []; for (const p of ps) {
        const r = regeln.find(r => giltFuer(r, p, h)), z = offene(p.id, id);
        if (!r) { if (z?.pfl) { z.weg = h; n++; d.ev('auf', z); } continue; }
        if (z?.pfl) { if (!regeln.some(x => x.id === z.r && giltFuer(x, p, h))) z.r = r.id; continue; } if (abschluss(p.id, id)) continue;
        if (z) { Object.assign(z, { pfl: 1, r: r.id, am: h, frist: frist(r, h) }); n++; d.ev('zu', z); continue; }
        const x = { id: d.id('lz'), u: p.id, n: id, r: r.id, pfl: 1, am: h, frist: frist(r, h), ver: g.ver, fort: leer() }; S().lz.push(x); n++; d.ev('zu', x);
      } } return n;
    }
    const eigen = (u, id) => { const z = Z(id); return z && z.u === u && offen(z) ? z : null; }, vmin = i => i.ng?.vmin || 90;
    /* Öffnen beginnt die Lerneinheit, erledigt aber nichts. Ohne Pflicht entsteht eine freiwillige Zuweisung. */
    function oeffne(u, n) { const g = d.nugget(n), h = d.heute(); let z = offene(u, n); if (!g?.aktiv || !z && !d.darf(u, n)) return null; if (!z) S().lz.push(z = { id: d.id('lz'), u, n, r: '', pfl: 0, am: h, frist: '', ver: g.ver, fort: leer() }); z.ges = 1; z.start ||= d.jetzt(); z.ver = g.ver; return z; }
    const video = (u, id, b, pct) => { const z = eigen(u, id); if (z) z.fort.vid[b] = Math.max(z.fort.vid[b] || 0, Math.min(100, Math.floor(pct))); }, folie = (u, id, b, k) => { const z = eigen(u, id); if (z) z.fort.fol[b] = Math.max(z.fort.fol[b] || 0, k); };
    function abschnitt(u, id, ab) { const z = eigen(u, id), g = z && d.nugget(z.n), x = g && W.abschnitte(g.i.bl).find(y => y.id === ab); if (!x || !belegt(x, z.fort, vmin(g.i))) return false; z.fort.abs[ab] = 1; return true; }
    /* Fragen gibt es erst, wenn der Inhalt bearbeitet ist */
    function pruefung(u, id) { const z = eigen(u, id), g = z && d.nugget(z.n); if (!g?.aktiv || !fortschritt(g.i, z.fort, vmin(g.i)).fertig || frei(g.i).length < FRAGEN) return null; if (!z.lauf || z.lauf.ver !== g.ver) z.lauf = { ver: g.ver, f: ziehen(g.i, d.rnd) }; return sicht(g.i, z.lauf.f); }
    /* Wertet aus und schließt nur bei drei richtigen Antworten ab. antw: {frage: [antworten]} */
    function abgeben(u, id, antw) {
      const z = eigen(u, id), g = z && d.nugget(z.n), h = d.heute(); if (!z?.lauf || !g?.aktiv || z.lauf.ver !== g.ver || !fortschritt(g.i, z.fort, vmin(g.i)).fertig) return null;
      const fs = z.lauf.f.map(x => g.i.ng.fragen.find(f => f.id === x.id)), ok = fs.map(f => richtig(f, antw?.[f.id])), k = S().wk, gut = fs.length === FRAGEN && ok.every(Boolean); delete z.lauf; S().lv.push({ id: d.id('lv'), u, n: z.n, am: d.jetzt(), ok: gut ? 1 : 0 });
      if (!gut) { z.nein = 1; return { gut: false, n: ok.filter(Boolean).length, falsch: fs.filter((_, i) => !ok[i]).map(f => ({ x: f.x, ...(k.hin && f.hin ? { hin: f.hin } : {}), ...(k.erk && f.erk ? { erk: f.erk } : {}), ...(k.ref && f.ref ? { ref: f.ref } : {}) })) }; }
      const r = S().lr.find(x => x.id === z.r), m = r ? r.wdh : g.i.ng.gilt || 0, bis = m ? W.plusMonate(h, m) : '', l = { id: d.id('la'), u, n: z.n, ver: g.ver, zu: z.am, am: h, erg: `${FRAGEN} von ${FRAGEN}`, bis, next: bis && r ? plus(bis, 1) : '', pfl: z.pfl }; S().la.push(l); z.fertig = l.id; delete z.nein; d.ev('ok', z, l); return { gut: true, l, erk: fs.filter(f => f.erk).map(f => ({ x: f.x, erk: f.erk })) };
    }
    /* wahl: gilt = Abschlüsse und Fortschritt bleiben, ohne = nur wer noch nicht fertig ist beginnt neu, alle = alle noch einmal. Alte Abschlüsse bleiben unverändert stehen. */
    function neueVersion(n, ver, wahl) { for (const z of S().lz) if (z.n === n && offen(z)) { delete z.lauf; z.ver = ver; if (wahl !== 'gilt') { z.fort = leer(); delete z.start; delete z.nein; } } return wahl === 'alle' ? ver : null; }
    /* Löscht Nachweise nach der Aufbewahrungsfrist. Gültige Abschlüsse und offene Zuweisungen bleiben. */
    function aufraeumen() { const m = S().wk.aufb, h = d.heute(); if (!m) return 0; const alt = t => W.plusMonate(t, m) < h, weg = new Set(S().la.filter(l => alt(l.bis || l.am) && !abschlussIst(l)).map(l => l.id)), n = S().la.length; S().la = S().la.filter(l => !weg.has(l.id)); S().lz = S().lz.filter(z => offen(z) || !(z.fertig ? weg.has(z.fertig) : alt(z.weg))); S().lv = S().lv.filter(v => !alt(new Date(v.am).toISOString().slice(0, 10))); return n - S().la.length; }
    const abschlussIst = l => abschluss(l.u, l.n)?.id === l.id;
    return { abgleich, offene, abschluss, oeffne, video, folie, abschnitt, pruefung, abgeben, neueVersion, aufraeumen };
  }
  const api = { FRAGEN, tage, plus, trifft, giltFuer, frist, darfZiel, regelFehler, gueltig, offen, spaet, belegt, fortschritt, stand, erinnerung, aktuelle, kennzahl, frei, ziehen, sicht, richtig, frageFehler, nuggetFehler, wesentlich, dienst };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LernLogik = api;
})(typeof self !== 'undefined' ? self : this);
