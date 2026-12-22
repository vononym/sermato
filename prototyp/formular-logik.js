/* Logik für Formular-Erweiterungen: Sichtbarkeit nach Bedingungen, Pflichtfelder, Prüfung. Keine Oberfläche, kein Speicher.
   Feld: {id, t, l, h, req, vt, opt:[], bed:{f, op, w}}. Bedingungen dürfen nur auf Felder weiter oben zeigen, so entstehen keine Kreise. */
(function (root) {
  const TYPEN = ['text', 'lang', 'zahl', 'datum', 'auswahl', 'mehrfach', 'jn', 'person', 'team'], OPS = ['ist', 'nicht', 'gefuellt'];
  const leer = v => v === undefined || v === null || (Array.isArray(v) ? !v.length : String(v).trim() === '');
  const passt = (v, b) => { const ist = Array.isArray(v) ? v.includes(b.w) : !leer(v) && String(v).trim().toLowerCase() === String(b.w).trim().toLowerCase(); return b.op === 'gefuellt' ? !leer(v) : b.op === 'nicht' ? !leer(v) && !ist : ist; };
  /* Ein Feld ist nur sichtbar, wenn auch das Feld sichtbar ist, von dem es abhängt */
  function sichtbar(felder, werte) {
    const an = new Set(); for (const f of felder) if (!f.bed || (an.has(f.bed.f) && passt(werte[f.bed.f], f.bed))) an.add(f.id); return felder.filter(f => an.has(f.id));
  }
  const datumOk = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;
  const zahl = t => { t = String(t).trim().replace(/\s/g, ''); if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.'); return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN; };
  /* Listen aus dem System: {person: [Namen], team: [Namen]}, eine einfache Liste meint Personen */
  const listen = l => Array.isArray(l) ? { person: l } : l || {};
  function pruefen(felder, werte, personen) {
    const fehler = {}, L = listen(personen);
    for (const f of sichtbar(felder, werte)) {
      const v = werte[f.id];
      if (leer(v)) { if (f.req) fehler[f.id] = 'Bitte ausfüllen.'; continue; }
      if (f.t === 'zahl' && Number.isNaN(zahl(v))) fehler[f.id] = 'Bitte eine Zahl eingeben.';
      if (f.t === 'datum' && !datumOk(v)) fehler[f.id] = 'Bitte ein gültiges Datum eingeben.';
      if (f.t === 'auswahl' && !f.opt.includes(v) || f.t === 'mehrfach' && !(Array.isArray(v) && v.every(x => f.opt.includes(x))) || f.t === 'jn' && !['Ja', 'Nein'].includes(v) || ['person', 'team'].includes(f.t) && L[f.t] && !L[f.t].includes(v)) fehler[f.id] = 'Bitte einen Wert aus der Liste wählen.';
    }
    return fehler;
  }
  /* Vorschläge der KI: nur bekannte Felder, nur gültige Werte, nie vertrauliche Felder */
  function saeubern(felder, roh, personen) {
    const w = {}; if (!roh || typeof roh !== 'object' || Array.isArray(roh)) return w; const finde = (l, x) => l.find(o => o.toLowerCase() === String(x).trim().toLowerCase());
    const L = listen(personen);
    for (const f of felder) {
      let v = roh[f.id]; if (f.vt || leer(v)) continue;
      if (f.t === 'auswahl') v = finde(f.opt, v); else if (f.t === 'mehrfach') v = [...new Set((Array.isArray(v) ? v : [v]).map(x => finde(f.opt, x)).filter(Boolean))]; else if (f.t === 'jn') v = v === true ? 'Ja' : v === false ? 'Nein' : finde(['Ja', 'Nein'], v); else if (['person', 'team'].includes(f.t)) v = finde(L[f.t] || [], v); else if (f.t === 'datum') v = datumOk(String(v)) ? String(v) : ''; else if (f.t === 'zahl') v = Number.isNaN(zahl(v)) ? '' : String(v); else v = typeof v === 'string' ? v.slice(0, 600) : typeof v === 'number' ? String(v) : '';
      if (!leer(v)) w[f.id] = v;
    }
    return w;
  }
  /* Fester Stand im Ticket: spätere Änderungen am Formular ändern alte Tickets nicht */
  const abzug = (form, werte) => ({ id: form.id, name: form.name, ver: form.ver, felder: sichtbar(form.felder, werte).filter(f => !leer(werte[f.id])).map(f => ({ id: f.id, l: f.l, t: f.t, vt: f.vt ? 1 : 0, v: Array.isArray(werte[f.id]) ? [...werte[f.id]] : werte[f.id] })) });
  /* Darf das Formular so gespeichert werden? */
  function formFehler(form) {
    const e = [], oben = new Map(), namen = new Set(); if (!String(form.name || '').trim()) e.push('Gib dem Formular einen Namen.'); if (!form.felder.length) e.push('Füge mindestens ein Feld hinzu.');
    for (const f of form.felder) {
      const n = String(f.l || '').trim(); if (!n) e.push('Ein Feld hat noch keine Beschriftung.'); else if (namen.has(n.toLowerCase())) e.push(`„${n}“ gibt es doppelt.`); namen.add(n.toLowerCase());
      if (['auswahl', 'mehrfach'].includes(f.t) && new Set(f.opt).size < 2) e.push(`„${n}“ braucht mindestens zwei Auswahlmöglichkeiten.`);
      if (f.bed) { const p = oben.get(f.bed.f); if (!p) e.push(`„${n}“: Die Bedingung muss sich auf ein Feld weiter oben beziehen.`); else if (f.bed.op !== 'gefuellt' && (leer(f.bed.w) || ['auswahl', 'mehrfach'].includes(p.t) && !p.opt.includes(f.bed.w))) e.push(`„${n}“: Wähle, bei welchem Wert von „${p.l}“ das Feld erscheint.`); }
      oben.set(f.id, f);
    }
    return [...new Set(e)];
  }
  /* Erscheint das Formular der Vorlage bei dieser Auswahl? Der Service steht durch die Vorlage fest. */
  const gilt = (vorlage, ausw) => !!vorlage.form && (!vorlage.bb || vorlage.bb === ausw.b) && (!vorlage.bg || vorlage.bg === ausw.g);
  const api = { TYPEN, OPS, leer, sichtbar, pruefen, saeubern, abzug, formFehler, gilt, zahl };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FormularLogik = api;
})(typeof self !== 'undefined' ? self : this);
