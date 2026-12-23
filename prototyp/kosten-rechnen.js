/* Rechenlogik für Servicekosten. Keine Oberfläche, kein Speicher: läuft im Browser und später unverändert auf dem Server.
   Alle Beträge sind Jahresbeträge in der Währung des Modells, gerundet auf 4 Nachkommastellen. Unbekannt ist null, nie 0. */
(function (root) {
  const FREQ = { woche: 52, monat: 12, quartal: 4, halbjahr: 2, jahr: 1 };
  const PERIODEN = { monat: 12, quartal: 4, jahr: 1, verbrauch: 1 };
  const EINMALIG = ['afa', 'einmal'];
  const SICHERHEIT = ['unbekannt', 'geschaetzt', 'berechnet', 'vertrag', 'ist'];
  const leer = x => x === null || x === undefined || x === '' || Number.isNaN(x);
  const rund = (x, n = 4) => {
    if (!Number.isFinite(x)) throw new Error('Keine gültige Zahl');
    if (Math.abs(x) < 1e-6) return 0;
    if (Math.abs(x) >= 1e15) throw new Error('Betrag zu groß');
    return Math.sign(x) * Number(Math.round(Number(Math.abs(x) + 'e' + n)) + 'e-' + n);
  };
  const summe = l => rund(l.reduce((a, b) => a + b, 0));

  /* Eine Kostenposition. m = Berechnungsart: menge, verbrauch, stunden, fte, afa, einmal */
  function position(i) {
    const al = leer(i.al) ? 100 : +i.al, braucht = [['p', i.p]];
    if (i.m !== 'afa' && i.m !== 'einmal') braucht.push(['q', i.q]);
    if (i.m === 'afa') braucht.push(['life', i.life]);
    const zahlen = { p: i.p, q: i.q, res: i.res, life: i.life, dur: i.dur, lo: i.lo, hi: i.hi };
    for (const k in zahlen) if (!leer(zahlen[k]) && !(+zahlen[k] >= 0)) return { fehler: 'negativ', feld: k };
    if (!(al >= 0 && al <= 100)) return { fehler: 'anteil', feld: 'al' };
    if (!leer(i.lo) && !leer(i.hi) && +i.lo > +i.hi) return { fehler: 'spanne', feld: 'hi' };
    if (braucht.some(([, v]) => leer(v))) return { fehlt: true };
    const p = +i.p, q = leer(i.q) ? 1 : +i.q, a = al / 100;
    let jahr, einmalig = 0;
    if (i.m === 'fte') jahr = q * p * a;
    else if (i.m === 'afa') {
      const res = leer(i.res) ? 0 : +i.res;
      if (!(+i.life > 0)) return { fehler: 'nutzungsdauer', feld: 'life' };
      if (res > p) return { fehler: 'restwert', feld: 'res' };
      einmalig = q * p * a; jahr = (p - res) * q * a / +i.life;
    } else if (i.m === 'einmal') {
      einmalig = q * p * a;
      if (!leer(i.dur) && !(+i.dur > 0)) return { fehler: 'verteilung', feld: 'dur' };
      jahr = leer(i.dur) ? 0 : einmalig / (+i.dur / 12); // ohne Verteilung nur Ausgabe, keine Jahreskosten
    } else {
      if (!FREQ[i.f]) return { fehler: 'haeufigkeit', feld: 'f' };
      jahr = q * p * FREQ[i.f] * a;
    }
    return { jahr: rund(jahr), monat: rund(jahr / 12), einmalig: rund(einmalig) };
  }

  /* Eine Umlage aus einer gemeinsamen Quelle oder einem unterstützenden Service. sc = Jahreskosten der Quelle */
  function umlage(u) {
    let pct;
    if (!leer(u.ov)) {
      if (!String(u.grund || '').trim()) return { fehler: 'grund', feld: 'grund' };
      pct = +u.ov;
    } else if (u.meth === 'prozent') { if (leer(u.pct)) return { fehlt: true }; pct = +u.pct; }
    else if (u.meth === 'gleich') { if (leer(u.gesamt)) return { fehlt: true }; if (!(+u.gesamt >= 1)) return { fehler: 'basis', feld: 'gesamt' }; pct = 100 / +u.gesamt; }
    else if (u.meth === 'betrag') {
      if (leer(u.betrag) || leer(u.sc)) return { fehlt: true };
      if (!(+u.betrag >= 0)) return { fehler: 'negativ', feld: 'betrag' };
      if (+u.betrag > +u.sc) return { fehler: 'quelle', feld: 'betrag' };
      return { pct: +u.sc ? rund(+u.betrag / +u.sc * 100) : 0, jahr: rund(+u.betrag), monat: rund(+u.betrag / 12) };
    } else {
      if (leer(u.eigen) || leer(u.gesamt)) return { fehlt: true };
      if (!(+u.gesamt > 0) || !(+u.eigen >= 0)) return { fehler: 'basis', feld: 'gesamt' };
      pct = +u.eigen / +u.gesamt * 100;
    }
    if (!(pct >= 0 && pct <= 100)) return { fehler: 'anteil', feld: 'pct' };
    if (leer(u.sc)) return { fehlt: true, pct: rund(pct) };
    if (!(+u.sc >= 0)) return { fehler: 'negativ', feld: 'sc' };
    return { pct: rund(pct), jahr: rund(+u.sc * pct / 100), monat: rund(+u.sc * pct / 1200) };
  }

  /* Ganzes Modell */
  function modell(m) {
    const zeilen = [
      ...m.items.map(i => ({ art: 'position', id: i.id, name: i.name, kat: i.kat, r: position(i), einmal: EINMALIG.includes(i.m), attr: i.attr, beh: i.beh, fixp: i.fixp, conf: i.conf, sup: i.sup, quelle: i.usvc || '', beleg: !!(i.beleg || i.vertrag || i.erp), lo: i.lo, hi: i.hi, bis: i.bis })),
      ...m.alloc.map(u => ({ art: 'umlage', id: u.id, name: u.name, kat: 'unterstuetzend', r: umlage(u), einmal: false, attr: 'indirekt', beh: u.beh || 'fix', fixp: 50, conf: u.conf || 'berechnet', sup: '', quelle: u.svc || u.name, beleg: !!(u.mid || u.beleg), bis: u.bis }))];
    const ok = zeilen.filter(z => z.r.jahr !== undefined), offen = zeilen.filter(z => z.r.jahr === undefined), s = f => summe(ok.map(f));
    const fixAnteil = z => z.beh === 'fix' ? 1 : z.beh === 'variabel' ? 0 : (leer(z.fixp) ? 50 : +z.fixp) / 100;
    const jahr = s(z => z.r.jahr), fix = s(z => z.r.jahr * fixAnteil(z)), per = PERIODEN[m.freq] || 12;
    const r = { zeilen, offen, jahr, monat: rund(jahr / 12), laufend: s(z => z.einmal ? 0 : z.r.jahr), einmaligVerteilt: s(z => z.einmal ? z.r.jahr : 0), einmalig: s(z => z.r.einmalig || 0),
      direkt: s(z => z.attr === 'direkt' ? z.r.jahr : 0), indirekt: s(z => z.attr === 'direkt' ? 0 : z.r.jahr), fix, variabel: rund(jahr - fix),
      von: s(z => leer(z.lo) ? z.r.jahr : +z.lo), bis: s(z => leer(z.hi) ? z.r.jahr : +z.hi), fehler: [] };
    const zuschlag = leer(m.cont) ? 0 : +m.cont;
    if (!(zuschlag >= 0)) r.fehler.push('zuschlag'); else r.risiko = rund(jahr * zuschlag / 100);
    if (leer(m.vol)) r.fehler.push('mengeFehlt'); else if (!(+m.vol > 0)) r.fehler.push('menge');
    else r.jeEinheit = rund(jahr / per / +m.vol);
    if (r.jeEinheit !== undefined && m.pm && m.pm !== 'ohne') {
      const pp = leer(m.pp) ? 0 : +m.pp, basis = r.jeEinheit + (m.cinc && r.risiko ? r.risiko / per / +m.vol : 0);
      if (!(pp >= 0)) r.fehler.push('preis'); else if (m.pm === 'marge' && pp >= 100) r.fehler.push('marge');
      else r.preis = rund(m.pm === 'marge' ? basis / (1 - pp / 100) : basis * (1 + pp / 100));
    }
    r.sicher = Object.fromEntries(SICHERHEIT.map(c => [c, s(z => z.conf === c ? z.r.jahr : 0)]));
    r.sicherheit = jahr ? rund((r.sicher.vertrag + r.sicher.ist) / jahr * 100, 1) : null;
    r.datenPct = zeilen.length ? rund(ok.length / zeilen.length * 100, 1) : null;
    r.belegPct = zeilen.length ? rund(zeilen.filter(z => z.beleg).length / zeilen.length * 100, 1) : null;
    return r;
  }

  /* Fixe Kosten bleiben fix, variable folgen der Menge */
  function beiMenge(m, menge) {
    const r = modell(m); if (!(+m.vol > 0) || !(menge > 0)) return null;
    const jahr = rund(r.fix + r.variabel * menge / +m.vol);
    return { jahr, jeEinheit: rund(jahr / (PERIODEN[m.freq] || 12) / menge) };
  }

  /* Ermittlung: „Ja“ ist erst geklärt, wenn eine Position oder Umlage dazu existiert */
  function ermittlung(m, fragen) {
    const st = {}; let geklaert = 0, offen = 0, na = 0, unbeantwortet = 0;
    for (const f of fragen) {
      const a = m.q[f.id]?.a, hat = m.items.some(i => i.frage === f.id) || m.alloc.some(u => u.frage === f.id);
      const x = !a ? 'unbeantwortet' : a === 'na' ? 'na' : a === 'unbekannt' ? 'offen' : a === 'ja' && !hat ? 'positionFehlt' : 'geklaert';
      st[f.id] = x; if (x === 'geklaert') geklaert++; else if (x === 'na') na++; else if (x === 'unbeantwortet') unbeantwortet++; else offen++;
    }
    const relevant = fragen.length - na;
    return { st, geklaert, offen, na, unbeantwortet, relevant, pct: relevant ? rund(geklaert / relevant * 100, 0) : 100 };
  }

  const linie = m => [m.svc, m.ang || '', m.bst || '', m.scn || ''].join('|');
  const topf = u => u.svc ? 'svc:' + u.svc : 'pool:' + String(u.name).trim().toLowerCase();
  /* Wie viel einer Quelle ist über alle Services hinweg schon verteilt? */
  function toepfe(alle, m) {
    const andere = alle.filter(x => x.id !== m.id && x.st === 'freigegeben' && linie(x) !== linie(m) && x.fy === m.fy), out = {};
    for (const u of m.alloc) {
      const k = topf(u), gleich = [...m.alloc, ...andere.flatMap(x => x.alloc)].filter(x => topf(x) === k).map(umlage), pct = summe(gleich.map(r => r.pct || 0));
      out[u.id] = { pct, zuviel: pct > 100.0001 };
    }
    return out;
  }
  /* Würde von -> nach einen Kreis schließen? */
  function kreis(alle, von, nach) {
    if (von === nach) return true;
    const aktiv = alle.filter(x => ['entwurf', 'pruefung', 'freigegeben'].includes(x.st)), besucht = new Set(), liste = [nach];
    while (liste.length) { const s = liste.pop(); if (s === von) return true; if (besucht.has(s)) continue; besucht.add(s); aktiv.filter(x => x.svc === s).forEach(x => x.alloc.forEach(u => u.svc && liste.push(u.svc))); }
    return false;
  }

  function vergleich(a, b) {
    const out = [], ra = modell(a), rb = modell(b), neu = (bereich, name, feld, alt, wert) => out.push({ bereich, name, feld, alt, neu: wert });
    for (const k of ['cons', 'unit', 'freq', 'vol', 'from', 'to', 'cont', 'pm', 'pp', 'cinc', 'price', 'ass', 'scn', 'fy']) if (String(a[k] ?? '') !== String(b[k] ?? '')) neu('annahme', '', k, a[k], b[k]);
    for (const [ber, l] of [['position', 'items'], ['umlage', 'alloc']]) {
      const key = x => x.ur || x.id, B = new Map(b[l].map(x => [key(x), x])), A = new Map(a[l].map(x => [key(x), x])), wert = (r, x) => r.zeilen.find(z => z.id === x.id)?.r.jahr;
      for (const [k, x] of A) { const y = B.get(k); if (!y) neu(ber, x.name, 'entfernt', wert(ra, x), null); else if (wert(ra, x) !== wert(rb, y)) neu(ber, y.name, 'jahr', wert(ra, x), wert(rb, y)); else if (JSON.stringify({ ...x, id: 0, ur: 0 }) !== JSON.stringify({ ...y, id: 0, ur: 0 })) neu(ber, y.name, 'angaben', null, null); }
      for (const [k, y] of B) if (!A.has(k)) neu(ber, y.name, 'neu', null, wert(rb, y));
    }
    for (const k of ['jahr', 'einmalig', 'jeEinheit', 'preis']) if (ra[k] !== rb[k]) neu('ergebnis', '', k, ra[k], rb[k]);
    return out;
  }

  /* Hinweise zur Datenqualität. ctx: heute (JJJJ-MM-TT), freigabe(svcId) liefert das freigegebene Modell oder null */
  function hinweise(m, fragen, ctx) {
    const r = modell(m), e = ermittlung(m, fragen), h = [], add = (code, x) => h.push({ code, x });
    for (const kat of [...new Set(fragen.map(f => f.kat))]) if (fragen.filter(f => f.kat === kat).every(f => e.st[f.id] === 'unbeantwortet')) add('nichtUntersucht', kat);
    if (r.fehler.includes('mengeFehlt') || r.fehler.includes('menge')) add('mengeFehlt');
    r.zeilen.filter(z => z.r.fehler).forEach(z => add('fehler', { name: z.name, fehler: z.r.fehler }));
    r.zeilen.filter(z => z.r.fehlt && !(z.art === 'umlage')).forEach(z => add('betragFehlt', z.name));
    for (const u of m.alloc) {
      if (u.svc) { const f = ctx.freigabe(u.svc); if (!f) add('keinModell', u.name); else if (f.id !== u.mid) add('neuereVersion', u.name); if (m.items.some(i => i.usvc === u.svc)) add('doppelt', u.name); }
      else if (umlage(u).fehlt) add('quelleFehlt', u.name);
    }
    const t = toepfe(ctx.alle || [], m); m.alloc.forEach(u => t[u.id].zuviel && add('topf', { name: u.name, pct: t[u.id].pct }));
    m.items.filter(i => i.kat === 'lizenzen' && i.conf === 'geschaetzt').length && add('lizenzGeschaetzt');
    [...m.items, ...m.alloc].filter(i => i.bis && i.bis < ctx.heute).forEach(i => add('abgelaufen', i.name));
    if (m.to && m.to < ctx.heute) add('modellAbgelaufen');
    if (m.next && m.next < ctx.heute) add('pruefungFaellig');
    if (e.offen) add('offen', e.offen);
    return h;
  }
  /* Fehler, die eine Freigabe verhindern */
  function sperren(m, alle) {
    const r = modell(m), s = [];
    if (!m.from || !m.to || m.from > m.to) s.push('zeitraum');
    if (!r.zeilen.some(z => z.r.jahr !== undefined)) s.push('leer');
    if (r.zeilen.some(z => z.r.fehler) || r.fehler.some(f => f !== 'mengeFehlt')) s.push('fehler');
    if (r.fehler.includes('mengeFehlt')) s.push('menge');
    if (Object.values(toepfe(alle, m)).some(t => t.zuviel)) s.push('topf');
    return s;
  }

  /* Zahlen lesen: 1.234,56 und 1234.56 */
  function zahl(t) {
    if (typeof t === 'number') return t; t = String(t ?? '').trim().replace(/\s|€|%/g, ''); if (!t) return null;
    if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
  }
  const csvFeld = x => { if (typeof x === 'string' && x.includes('\u2063') && root.RichtextLogik) x = root.RichtextLogik.text(x); x = typeof x === 'number' ? String(x).replace('.', ',') : String(x ?? ''); if (/^[=+@-]/.test(x) && Number.isNaN(zahl(x))) x = "'" + x; return '"' + x.replace(/"/g, '""') + '"'; };
  const csv = zeilen => zeilen.map(z => z.map(csvFeld).join(';')).join('\r\n');
  function csvLesen(text) {
    text = text.replace(/^\uFEFF/, ''); const kopf = text.split(/\r?\n/)[0], tr = (kopf.match(/;/g) || []).length >= (kopf.match(/,/g) || []).length ? ';' : ',';
    const out = []; let z = [], f = '', q = false;
    for (let i = 0; i < text.length; i++) { const c = text[i]; if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === tr) { z.push(f); f = ''; } else if (c === '\n') { z.push(f.replace(/\r$/, '')); out.push(z); z = []; f = ''; } else f += c; }
    if (f || z.length) { z.push(f.replace(/\r$/, '')); out.push(z); }
    return out.filter(x => x.some(y => y.trim()));
  }

  const api = { FREQ, PERIODEN, EINMALIG, SICHERHEIT, leer, rund, position, umlage, modell, beiMenge, ermittlung, toepfe, kreis, vergleich, hinweise, sperren, zahl, csv, csvLesen, linie };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KostenRechnen = api;
})(typeof self !== 'undefined' ? self : this);
