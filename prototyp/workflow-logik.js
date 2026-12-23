/* Logik für Flows: Auswahl, Aufbau der Schritte aus Bedingungen und Abhängigkeiten, Prüfung. Keine Oberfläche, kein Speicher.
   Schritt: {id, name, art: aufgabe|genehmigung|automat, wer, nach:[ids], bed:{f, op, w}|null}. „nach“ zeigt nur auf Schritte weiter oben, so entstehen keine Kreise. */
(function (root) {
  const leer = v => v === undefined || v === null || (Array.isArray(v) ? !v.length : String(v).trim() === ''), gleich = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
  const passt = (v, b) => { const ist = Array.isArray(v) ? v.some(x => gleich(x, b.w)) : !leer(v) && gleich(v, b.w); return b.op === 'gefuellt' ? !leer(v) : b.op === 'nicht' ? !ist : ist; };
  /* Baut die Schritte eines Vorgangs. Entfallene Schritte werden übersprungen, wer auf sie gewartet hat, wartet auf deren Vorgänger. */
  function aufbau(schritte, werte, aufloesen) {
    const da = schritte.filter(s => !s.bed || passt(werte?.[s.bed.f], s.bed)), idx = new Map(da.map((s, i) => [s.id, i])), alle = new Map(schritte.map(s => [s.id, s]));
    const vor = id => idx.has(id) ? [idx.get(id)] : (alle.get(id)?.nach || []).flatMap(vor);
    const dir = da.map(s => [...new Set(s.nach.flatMap(vor))]), ahnen = i => dir[i].flatMap(x => [x, ...ahnen(x)]);
    /* Wer ohnehin schon weiter oben in der Kette steht, wird nicht doppelt genannt */
    return da.map((s, i) => { const v = dir[i].filter(x => !dir[i].some(y => y !== x && ahnen(y).includes(x))).sort((a, b) => a - b), [n, ...nx] = v.reverse(); return { t: s.name, ...(s.art === 'genehmigung' ? { g: 1 } : {}), ...(s.art === 'automat' ? { au: JSON.parse(JSON.stringify(s.au)) } : {}), ...aufloesen(s.wer), n: n ?? null, ...(nx.length ? { nx } : {}) }; });
  }
  const vorgaenger = p => [...(p.n === null || p.n === undefined ? [] : [p.n]), ...(p.nx || [])];
  const wartet = (teile, p) => p.ok ? null : vorgaenger(p).map(i => teile[i]).find(x => !x.ok) || null;
  /* ziel: {svc:[], vor:[]}, leer heißt alle. ctx: {obj, ev, svc, vor, acc} */
  const trifft = (w, c) => !!w.an && w.obj === c.obj && w.ev === c.ev && (w.acc === 'co' || w.acc === c.acc) && (!w.ziel.vor.length || w.ziel.vor.includes(c.vor)) && (!w.ziel.svc.length || w.ziel.vor.length > 0 || w.ziel.svc.includes(c.svc));
  const rang = w => (w.ziel.vor.length ? 4 : w.ziel.svc.length ? 2 : 0) + (w.acc === 'co' ? 0 : 1);
  /* Ein Ticket hat genau einen Ablauf: der speziellste gewinnt */
  const wahl = (l, c) => l.filter(w => trifft(w, c)).sort((a, b) => rang(b) - rang(a))[0] || null;
  const konflikt = (w, l) => { const eng = x => rang(x) + '|' + x.acc, ueber = (a, b) => !a.length && !b.length || a.some(x => b.includes(x)); return l.find(x => x.id !== w.id && x.an && w.an && x.obj === w.obj && x.ev === w.ev && eng(x) === eng(w) && (w.ziel.vor.length ? ueber(w.ziel.vor, x.ziel.vor) : ueber(w.ziel.svc, x.ziel.svc))) || null; };
  function fehler(w) {
    const e = [], oben = new Set(), namen = new Set(); if (!String(w.name || '').trim()) e.push('Gib dem Flow einen Namen.'); if (!w.schritte.length) e.push('Füge mindestens einen Schritt hinzu.');
    if (w.schritte.length && w.schritte.every(s => s.bed)) e.push('Mindestens ein Schritt muss ohne Bedingung sein, sonst kann der Vorgang leer sein.');
    for (const s of w.schritte) { const n = String(s.name || '').trim(); if (!n) e.push('Ein Schritt hat noch keinen Namen.'); else if (namen.has(n.toLowerCase())) e.push(`„${n}“ gibt es doppelt.`); namen.add(n.toLowerCase()); if (!s.wer) e.push(`„${n}“: Wähle, wer zuständig ist.`); if (s.nach.some(x => !oben.has(x))) e.push(`„${n}“ kann nur nach Schritten beginnen, die weiter oben stehen.`); if (s.bed && (!s.bed.f || s.bed.op !== 'gefuellt' && leer(s.bed.w))) e.push(`„${n}“: Die Bedingung ist unvollständig.`); oben.add(s.id); }
    return [...new Set(e)];
  }
  const api = { aufbau, vorgaenger, wartet, trifft, wahl, konflikt, fehler, passt };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WorkflowLogik = api;
})(typeof self !== 'undefined' ? self : this);
