/* Auswirkung einer Störung. Keine Oberfläche, kein Speicher. Regeln: docs/aenderungen.md
   Zwei Fragen stecken darin: Ist der Service beeinträchtigt oder nicht verfügbar, und trifft es einen oder einige Benutzer? */
(function (root) {
  const ST = { niedrig: ['Niedrig', 'Service für einen Benutzer beeinträchtigt'], medium: ['Medium', 'Service nicht verfügbar für einen Benutzer'], hoch: ['Hoch', 'Service für einige Benutzer beeinträchtigt'], top: ['Top', 'Service nicht verfügbar für einige Benutzer'] }, STD = 'niedrig', RANG = Object.keys(ST);
  const HOCH = { niedrig: 'hoch', medium: 'top' }, gueltig = k => RANG.includes(k), offen = r => r.parts.some(p => !p.ok);
  /* Alle offenen Störungen derselben Serviceumgebung. Ab zweien trifft es einige Benutzer, jede wird für sich hochgestuft. Ergebnis: [{r, alt, neu, weil}] */
  function hochstufen(req, r) { if (!r.bad || !offen(r)) return []; const l = req.filter(x => x.bad && x.b === r.b && offen(x)); if (l.length < 2) return []; const andere = x => l.filter(y => y !== x).sort((a, b) => b.at - a.at || b.id - a.id)[0]; return l.filter(x => HOCH[x.ausw || STD]).map(x => ({ r: x, alt: x.ausw || STD, neu: HOCH[x.ausw || STD], n: l.length, weil: (x === r ? andere(x) : r).id })); }
  const api = { ST, STD, RANG, gueltig, hochstufen, text: k => ST[k].join(' - ') };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.AuswirkungLogik = api;
})(typeof self !== 'undefined' ? self : this);
