/* Logik für Objektansichten: Suche, Filter, Sortierung, Gruppen, Sichtbarkeit gespeicherter Ansichten. Keine Oberfläche, kein Speicher.
   Zeile: {titel, sub, w: {spalte: Text oder [Texte]}, s: {spalte: Sortierwert}}. Ansicht: {id, typ, name, von, teil, form, q, filt, sort, ab, gr} */
(function (root) {
  const FORM = ['tabelle', 'liste', 'gross', 'klein'], liste = v => [].concat(v ?? '').filter(x => x !== ''), text = v => liste(v).join(', ');
  const passt = (z, a) => { const q = String(a.q || '').trim().toLowerCase(); return (!q || q.split(/\s+/).every(x => [z.titel, z.sub, z.such || '', ...Object.values(z.w).map(text)].join(' ').toLowerCase().includes(x))) && Object.entries(a.filt || {}).every(([k, v]) => v === '' || v === undefined || (v === '–' ? !liste(z.w[k]).length : v === '§' ? liste(z.w[k]).length > 0 : liste(z.w[k]).includes(v))); };
  const wert = (z, k) => k === 'titel' ? z.titel : z.s?.[k] ?? text(z.w[k]);
  const vergleich = (x, y) => { const lx = x === '' || x === null || x === undefined, ly = y === '' || y === null || y === undefined; return lx || ly ? lx - ly : typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'de', { numeric: true }); };
  /* Leere Werte stehen immer hinten, auch absteigend */
  function anwenden(l, a) { const f = l.filter(z => passt(z, a)); if (!a.sort) return f; const leer = z => { const v = wert(z, a.sort); return v === '' || v === null || v === undefined; }; return f.map((z, i) => [z, i]).sort(([x, i], [y, j]) => leer(x) - leer(y) || (a.ab ? -1 : 1) * vergleich(wert(x, a.sort), wert(y, a.sort)) || i - j).map(([z]) => z); }
  const gruppen = (l, k) => { if (!k) return [['', l]]; const m = new Map(); l.forEach(z => { const g = text(z.w[k]) || 'Ohne Angabe'; m.has(g) ? m.get(g).push(z) : m.set(g, [z]); }); return [...m]; };
  const auswahl = (l, k) => { const s = new Set(l.flatMap(z => liste(z.w[k]))), r = [...s].sort((a, b) => a.localeCompare(b, 'de', { numeric: true })); return l.some(z => !liste(z.w[k]).length) ? [...r, '–'] : r; };
  const anzahl = a => Object.values(a.filt || {}).filter(v => v !== '' && v !== undefined).length;
  /* teil: '' = nur ich, t:<Team>, a:<Konto>, co = Organisation. ich: {n, t:[], a} */
  const sichtbar = (v, ich) => v.von === ich.n || v.teil === 'co' || v.teil[0] === 't' && ich.t.includes(v.teil.slice(2)) || v.teil[0] === 'a' && !!ich.a && ich.a === v.teil.slice(2);
  const darfTeilen = (teil, ich) => teil === '' || !!ich.ga || teil[0] === 't' && ich.t.includes(teil.slice(2)) || teil[0] === 'a' && teil.slice(2) === ich.a && !!ich.ex;
  const api = { FORM, text, passt, anwenden, gruppen, auswahl, anzahl, sichtbar, darfTeilen };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.AnsichtenLogik = api;
})(typeof self !== 'undefined' ? self : this);
