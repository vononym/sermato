/* Logik für Organisationen (Service Provider). Keine Oberfläche, kein Speicher.
   Organisation: {id, name, up: übergeordnete oder '', acc: 'co' = Organisationskonto oder Konto-ID, wurzel: 1 = das eigene Unternehmen, d: {konto: eigene Angaben}}. Personen verweisen mit usr.org auf genau eine Organisation. */
(function (root) {
  const RECHT = new Set('gmbh ag se kg kgaa ug ohg gbr mbh ev eg co cokg gmbhcokg inc ltd llc llp plc corp sa sas sarl srl spa bv nv oy ab as aps holding gruppe group und the'.split(' '));
  const kern = n => String(n).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/e\.\s?v\./g, ' ev ').replace(/&/g, ' und ').replace(/\./g, '').split(/[^a-z0-9]+/).filter(Boolean);
  const worte = n => { const w = kern(n), k = w.filter(x => !RECHT.has(x)); return k.length ? k : w; };
  const abstand = (a, b) => { let v = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const z = [i]; for (let j = 1; j <= b.length; j++) z[j] = Math.min(v[j] + 1, z[j - 1] + 1, v[j - 1] + (a[i - 1] !== b[j - 1])); v = z; } return v[b.length]; };
  /* 2 = gleich bis auf Schreibweise und Rechtsform, 1 = ähnlich, 0 = verschieden */
  function gleich(a, b) {
    const x = worte(a), y = worte(b), s = x.join(''), t = y.join(''); if (!s || !t) return 0; if (s === t) return 2;
    const [k, l] = x.length <= y.length ? [x, y] : [y, x]; if (k.join('').length >= 4 && k.every((w, i) => l[i] === w)) return 1; const n = Math.max(s.length, t.length); return n >= 5 && abstand(s, t) <= Math.max(1, Math.floor(n * .15)) ? 1 : 0;
  }
  const aehnlich = (name, l, ausser) => l.filter(o => o.id !== ausser).map(o => [o, gleich(name, o.name)]).filter(([, g]) => g).sort((a, b) => b[1] - a[1]).map(([o]) => o);
  /* Ohne übergeordnete Organisation immer extern. Sonst zählt, wo die Kette endet: beim eigenen Unternehmen intern, sonst extern. */
  const extern = (o, l) => { const seen = new Set(); while (o && !o.wurzel) { if (seen.has(o.id)) return true; seen.add(o.id); o = o.up && l.find(x => x.id === o.up); } return !o; };
  const sichtbar = (o, acc) => o.acc === 'co' || !!acc && o.acc === acc;
  const kreis = (id, up, l) => { const seen = new Set(); for (let o = l.find(x => x.id === up); o && !seen.has(o.id); o = l.find(x => x.id === o.up)) { if (o.id === id) return true; seen.add(o.id); } return false; };
  /* Dieselbe Firma in zwei Konten: wandert mit ihren übergeordneten Organisationen in das Organisationskonto. Die Angaben je Konto bleiben getrennt. */
  const heben = (o, l) => { const r = []; while (o && o.acc !== 'co') { o.acc = 'co'; r.push(o); o = l.find(x => x.id === o.up); } return r; };
  const api = { gleich, aehnlich, extern, sichtbar, kreis, heben };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.OrganisationenLogik = api;
})(typeof self !== 'undefined' ? self : this);
