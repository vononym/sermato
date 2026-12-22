/* Logik für Fokus und Vertretungen. Keine Oberfläche, kein Speicher.
   Vertretung: {id, von: Name, key, an: {p: Name} | {t: Team-ID}, ab: 'JJJJ-MM-TT', bis: '' | 'JJJJ-MM-TT'}
   key: gen = persönlich zugewiesene Genehmigungen, r:<Rolle>:<Konto>, t:<Team>, ka:<Konto>, kd:<Konto> */
(function (root) {
  const aktiv = (v, heute, erl) => v.ab <= heute && (!v.bis || v.bis >= heute) && !!(v.an.p ? erl.p : erl.t);
  const status = (v, heute, erl) => v.bis && v.bis < heute ? 'vorbei' : !(v.an.p ? erl.p : erl.t) ? 'ruht' : v.ab > heute ? 'geplant' : 'aktiv';
  /* ich: {n, t: [Teams]}. Niemand vertritt sich selbst, eine Vertretung wird nicht weitergereicht. */
  const trifft = (v, ich) => v.von !== ich.n && (v.an.p ? v.an.p === ich.n : ich.t.includes(v.an.t));
  const fuer = (l, ich, heute, erl) => l.filter(v => aktiv(v, heute, erl) && trifft(v, ich));
  const vertritt = (l, ich, heute, erl, von, keys) => fuer(l, ich, heute, erl).find(v => v.von === von && keys.includes(v.key)) || null;
  function fehler(v, erl) {
    const e = []; if (!v.an?.p && !v.an?.t) e.push('Wähle, wer vertritt.'); else if (v.an.p && !erl.p) e.push('Vertretungen durch Personen sind ausgeschaltet.'); else if (v.an.t && !erl.t) e.push('Vertretungen durch Teams sind ausgeschaltet.');
    if (v.an?.p === v.von) e.push('Niemand kann sich selbst vertreten.'); if (v.an?.t && v.key === 't:' + v.an.t) e.push('Ein Team kann sich nicht selbst vertreten.'); if (!v.ab) e.push('Wähle, ab wann die Vertretung gilt.'); if (v.bis && v.ab && v.bis < v.ab) e.push('Das Ende liegt vor dem Anfang.'); return e;
  }
  /* Fokus. Eintrag: {zu: ich|team|vertr, due: Zeitpunkt oder null, tag: 'JJJJ-MM-TT' der Fälligkeit oder ''} */
  const spaet = (x, jetzt, heute) => x.due ? x.due < jetzt : !!x.tag && x.tag < heute;
  const plus = (tag, n) => { const d = new Date(tag + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const abschnitt = (x, jetzt, heute) => spaet(x, jetzt, heute) ? 'spaet' : !x.tag ? 'ohne' : x.tag <= heute ? 'heute' : x.tag <= plus(heute, 7) ? 'woche' : 'dann';
  const sortiert = l => [...l].sort((a, b) => (a.tag || '9').localeCompare(b.tag || '9') || (a.due || 0) - (b.due || 0) || a.titel.localeCompare(b.titel, 'de'));
  const zeige = (l, zu, nurSpaet, jetzt, heute) => sortiert(l.filter(x => (!zu || x.zu === zu) && (!nurSpaet || spaet(x, jetzt, heute))));
  const api = { aktiv, status, trifft, fuer, vertritt, fehler, spaet, abschnitt, zeige, plus };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FokusLogik = api;
})(typeof self !== 'undefined' ? self : this);
