/* Logik für Servicequalität: Kennzahlen, Serviceziele, Messwerte, Bewertungen, Versionen, Feedback, Datenschutz. Keine Oberfläche, kein Speicher. Regeln: docs/servicequalitaet.md
   Angebot S.ang {id, svc, name, kunde?}. Version S.angv {id, ang, nr, st, ab, bis, inc, fn, vor, ein, hrs, sup, preis, verr, mess, ziele: [], gew: {ziel: %}}.
   SLA S.sla {id, ref, svc, b, o, vh: [{v: Version, ab, wie}], abd: [{k, w}], kunde, von, bis, vw, on}. Es trägt nie eigene Ziele.
   Kennzahl S.kzl, Messwert S.mw {id, k, at, w, n, svc, b, ctx, org, q, dq, basis, c, sla, art, pt}. Bewertung S.szb = festgeschriebene Ergebnisse. */
(function (root) {
  const K = root.KalenderLogik || (typeof require === 'function' ? require('./kalender-logik.js') : null), TAG = 864e5;
  const DIM = { nutzen: 'Nutzen', sicher: 'Leistungssicherheit', nach: 'Nachhaltigkeit', erleb: 'Nutzungserlebnis' };
  const AGG = { mittel: 'Durchschnitt', gew: 'Gewichteter Durchschnitt', median: 'Median', summe: 'Summe', min: 'Minimum', max: 'Maximum', pct: 'Perzentil', anteil: 'Prozentualer Anteil', anzahl: 'Ereignisanzahl', quote: 'Verhältnis zweier Messgrößen', nps: 'Net Promoter Score' };
  const PER = { vorgang: 'Pro Interaktion', tag: 'Täglich', woche: 'Wöchentlich', monat: 'Monatlich', quartal: 'Quartalsweise', jahr: 'Jährlich', r30: 'Letzte 30 Tage', r90: 'Letzte 90 Tage' };
  const RI = { ge: 'Größer oder gleich', le: 'Kleiner oder gleich', in: 'Innerhalb eines Bereichs' }, ZART = { bind: 'Verbindliches Serviceziel', intern: 'Internes operatives Ziel', beob: 'Beobachtete Kennzahl' };
  const ST = { ok: 'Erfüllt', warn: 'Gefährdet', nein: 'Nicht erfüllt', unzu: 'Nicht ausreichend bewertbar', offen: 'Noch nicht bewertet', na: 'Nicht anwendbar' };
  const DQ = ['ungeprueft', 'niedrig', 'mittel', 'hoch'], DQN = { ungeprueft: 'Ungeprüft', niedrig: 'Niedrig', mittel: 'Mittel', hoch: 'Hoch' }, VST = { entw: 'Entwurf', pruef: 'In Prüfung', frei: 'Freigegeben', aktiv: 'Aktiv', abgel: 'Abgelöst', arch: 'Archiviert' };
  const leer = x => x === null || x === undefined || x === '' || typeof x === 'number' && !Number.isFinite(x), rund = (x, n = 4) => Math.round((x + Number.EPSILON) * 10 ** n) / 10 ** n, uniq = l => [...new Set(l)];

  /* ---- Typ der Vereinbarung. Nur die Leistungsvereinbarung macht einen Service für Konsumenten sichtbar. ---- */
  const TYP = { out: ['Leistungsvereinbarung', 'Outbound SLA', 'Leistung gegenüber einem Kunden'], in: ['Bezugsvereinbarung', 'Inbound SLA', 'Leistungsbezug von einem externen Anbieter'], sup: ['Unterstützungsvereinbarung', 'Supporting SLA', 'Leistungsbezug von einem internen Serviceanbieter'] };
  /* extern: Ist der Serviceanbieter des Service eine externe Organisation? eigen: Serviceumgebungen dieses Service */
  function typFehler(typ, abd, { extern, eigen = [] }) { if (!TYP[typ]) return 'Wähle den Typ der Vereinbarung.'; const bst = abd.filter(z => z.k === 'bst'); if (typ === 'out') return abd.length ? '' : 'Wähle, für wen die Vereinbarung gilt.'; if (typ === 'in' && !extern) return 'Eine Bezugsvereinbarung braucht einen externen Serviceanbieter. Der Anbieter dieses Service ist intern.'; if (typ === 'sup' && extern) return 'Eine Unterstützungsvereinbarung braucht einen internen Serviceanbieter. Der Anbieter dieses Service ist extern.'; if (!bst.length || bst.length < abd.length) return 'Wähle die Serviceumgebungen, die diese Leistung beziehen.'; if (bst.some(z => eigen.includes(z.w))) return 'Ein Service kann seine Leistung nicht von sich selbst beziehen.'; return ''; }

  /* ---- Abdeckung ---- */
  const ABK = { alle: 'Alle Mitarbeitenden', org: 'Organisation', ort: 'Standort', acc: 'Abteilung (Konto)', grp: 'Personengruppe', team: 'Team', rolle: 'Zugriffsrolle', bst: 'Konsumierende Serviceumgebung', person: 'Einzelne Person' }, RANG = Object.fromEntries(Object.keys(ABK).map((k, i) => [k, i + 1]));
  /* Momentaufnahme: Wo gehörte die Person zum Messzeitpunkt hin? Spätere Wechsel ändern alte Messwerte nicht. */
  const kontext = (S, u) => { const org = []; let fremd = 0, o = (S.org || []).find(x => x.id === u.org) || (S.org || []).find(x => x.wurzel); while (o && !org.includes(o.id)) { org.push(o.id); if (o.kunde) fremd = 1; o = S.org.find(x => x.id === o.up); } return { u: u.id, ...(fremd ? { fremd } : {}), org, g: u.g || '', a: u.a || '', ort: u.ort || '', t: [...(u.t || [])], zr: ['m', ...(u.a || u.t?.length ? ['e'] : []), ...(u.ga || u.ka ? ['a'] : [])] }; };
  const passt = (z, c) => z.k === 'alle' ? !c.fremd : z.k === 'org' ? (c.org || []).includes(z.w) : z.k === 'ort' ? !!z.w && c.ort === z.w : z.k === 'acc' ? !!z.w && c.a === z.w : z.k === 'grp' ? !!z.w && c.g === z.w : z.k === 'team' ? (c.t || []).includes(z.w) : z.k === 'rolle' ? (c.zr || []).includes(z.w) : z.k === 'bst' ? !!z.w && c.bst === z.w : z.k === 'person' ? !!z.w && c.u === z.w : false;
  const deckt = (l, c) => Math.max(0, ...(l.abd || []).filter(z => passt(z, c)).map(z => RANG[z.k]));
  const gilt = (l, at) => (l.on || !!l.bis) && (l.von ?? l.at ?? 0) <= at && (!l.bis || at < l.bis);
  /* Die engste Abdeckung zählt. So entsteht aus einer Person und einer Serviceumgebung immer höchstens ein SLA. */
  function slaFuer(S, c, f = {}) { const at = f.at ?? Date.now(), l = S.sla.filter(l => (!f.svc || l.svc === f.svc) && (!f.b || l.b === f.b) && gilt(l, at)).map(l => ({ l, r: deckt(l, c) })).filter(x => x.r).sort((a, b) => b.r - a.r || (b.l.at || 0) - (a.l.at || 0) || (a.l.id < b.l.id ? -1 : 1)), m = {}; l.forEach(x => { m[x.l.b] ??= x.l; }); return Object.values(m); }

  /* ---- Zuordnung eines Messwerts zu SLAs, mit Begründung ---- */
  function zuordnung(S, m) {
    if (m.sla) { const l = S.sla.find(x => x.id === m.sla); return l && l.svc === m.svc ? { sla: [l.id], weg: 'Der Vorgang lief unter diesem SLA.', auch: [] } : { sla: [], weg: 'Das SLA gibt es nicht mehr.', auch: [] }; }
    if (m.ctx) { const alle = S.sla.filter(l => l.svc === m.svc && (!m.b || l.b === m.b) && gilt(l, m.at) && deckt(l, m.ctx)); if (!alle.length) return { sla: [], weg: 'Zum Messzeitpunkt deckte kein SLA diese Person oder Gruppe ab.', auch: [] };
      const best = slaFuer(S, m.ctx, { svc: m.svc, b: m.b, at: m.at }).sort((a, b) => deckt(b, m.ctx) - deckt(a, m.ctx) || (a.id < b.id ? -1 : 1))[0], auch = alle.filter(l => l !== best); return { sla: [best.id, ...auch.filter(l => l.mehrf).map(l => l.id)], weg: auch.length ? 'Mehrere SLAs passen. Gezählt wird das mit der engsten Abdeckung' + (auch.some(l => l.mehrf) ? ' und jedes, das ausdrücklich mitzählt.' : '.') : 'Die Abdeckung passt zum Messzeitpunkt.', auch: auch.map(l => l.id) }; }
    if (!m.b) return { sla: [], weg: 'Technischer Messwert ohne Serviceumgebung.', auch: [] };
    return { sla: S.sla.filter(l => l.svc === m.svc && l.b === m.b && gilt(l, m.at) && (!m.betr || (l.abd || []).some(z => z.k === 'alle' || m.betr.some(x => x.k === z.k && x.w === z.w)))).map(l => l.id), weg: 'Technischer Messwert der Serviceumgebung. Er gilt für jedes SLA, das sie nutzt.', auch: [] };
  }

  /* ---- Versionen ---- */
  const versId = (l, at) => { const h = (l.vh || []).filter(x => x.ab <= at).sort((a, b) => a.ab - b.ab); return (h[h.length - 1] || (l.vh || [])[0])?.v; };
  const version = (S, l, at = Date.now()) => S.angv.find(v => v.id === versId(l, at));
  const aktive = (S, ang) => S.angv.find(v => v.ang === ang && v.st === 'aktiv') || S.angv.filter(v => v.ang === ang).sort((a, b) => b.nr - a.nr)[0];
  /* Angebot mit den Angaben einer Version. Die Zusagen für Anfragen (Tage) und Störungen (Stunden) kommen aus den Servicezielen, nirgends sonst stehen sie. */
  function angebot(S, ang, vid) { const o = S.ang.find(x => x.id === ang); if (!o) return o; const v = (vid && S.angv?.find(x => x.id === vid)) || (S.angv && aktive(S, ang)); if (!v) return o; const z = f => v.ziele.find(x => x.fest === f)?.ziel; return { ...o, v: v.id, nr: v.nr, inc: v.inc || '', hrs: v.hrs, rd: z('rd') ?? o.rd, ih: z('ih') ?? o.ih }; }
  const ziele = (S, l, at = Date.now()) => version(S, l, at)?.ziele || [];
  /* Eine aktive Version ist unveränderlich. Wer etwas ändern will, legt eine neue an. */
  const aenderbar = v => ['entw', 'pruef'].includes(v.st);
  function neueVersion(S, ang, id, wer, at) { const a = aktive(S, ang), nr = Math.max(0, ...S.angv.filter(v => v.ang === ang).map(v => v.nr)) + 1, v = { ...JSON.parse(JSON.stringify(a || { ziele: [], gew: {} })), id, ang, nr, st: 'entw', ab: 0, bis: 0, von: wer, am: at, grund: '', hist: [] }; S.angv.push(v); return v; }
  /* modus: neu = nur neue SLAs, alle = bestehende ab einem Zeitpunkt, wahl = ausgewählte nach Zustimmung */
  function aktiviere(S, v, { modus = 'neu', ab, sla = [], zust = {}, at }) {
    if (v.st !== 'frei') return { fehler: 'Erst freigeben, dann aktivieren.' }; if (modus === 'wahl' && !sla.length) return { fehler: 'Wähle mindestens ein SLA.' }; if (modus === 'wahl' && sla.some(i => !zust[i])) return { fehler: 'Trag für jedes gewählte SLA ein, wer zugestimmt hat.' }; if (modus === 'alle' && !(ab >= at)) return { fehler: 'Der Zeitpunkt der Umstellung darf nicht in der Vergangenheit liegen.' };
    const alt = S.angv.find(x => x.ang === v.ang && x.st === 'aktiv'); if (alt) { alt.st = 'abgel'; alt.bis = at; } v.st = 'aktiv'; v.ab = at; const um = [];
    for (const l of S.sla.filter(l => l.o === v.ang && l.on)) if (modus === 'alle' || modus === 'wahl' && sla.includes(l.id)) { (l.vh ??= []).push({ v: v.id, ab: modus === 'alle' ? ab : Math.max(ab || at, at), wie: modus, ...(zust[l.id] ? { zust: zust[l.id] } : {}) }); um.push(l.id); }
    return { um, alt: alt?.id };
  }
  function zielFehler(z, k) {
    const f = []; if (!k) f.push('Wähle eine Kennzahl.'); if (!String(z.name || '').trim()) f.push('Gib dem Serviceziel einen Namen.'); if (z.art === 'beob') return f;
    if (z.richt === 'in') { if (leer(z.ziel) || leer(z.zielb)) f.push('Gib Untergrenze und Obergrenze an.'); else if (+z.ziel >= +z.zielb) f.push('Die Untergrenze muss kleiner als die Obergrenze sein.'); } else if (leer(z.ziel)) f.push('Gib einen Zielwert an.');
    if (k && !leer(k.min) && !leer(k.max)) for (const x of [z.ziel, z.zielb]) if (!leer(x) && (+x < k.min || +x > k.max)) f.push(`Der Zielwert muss zwischen ${k.min} und ${k.max} liegen.`);
    if (!leer(z.ziel) && !leer(z.warn) && (z.richt === 'ge' && +z.warn < +z.ziel || z.richt === 'le' && +z.warn > +z.ziel)) f.push('Die Warnschwelle muss auf der guten Seite des Zielwerts liegen.');
    if (!leer(z.ziel) && !leer(z.krit) && (z.richt === 'ge' && +z.krit > +z.ziel || z.richt === 'le' && +z.krit < +z.ziel)) f.push('Die kritische Schwelle muss schlechter als der Zielwert sein.');
    if (!(+z.min >= 1)) f.push('Die Mindestanzahl muss mindestens 1 sein.'); if (z.ab && z.bis && z.bis <= z.ab) f.push('„Gültig bis“ muss nach „Gültig ab“ liegen.'); return uniq(f);
  }

  /* ---- Zeiträume ---- */
  function zeitraum(p, at, tz = 'Europe/Berlin') {
    const t = K.lok(at, tz).tag, ts = d => K.zuTs(d, '00:00', tz), z = n => String(n).padStart(2, '0'); let [y, m] = t.split('-').map(Number), a, b;
    if (p === 'r30' || p === 'r90') { const n = p === 'r30' ? 30 : 90; return { p, id: p + ':' + t, von: at - n * TAG, bis: at }; } if (p === 'tag') { a = t; b = K.plusTag(t, 1); } else if (p === 'woche') { a = K.montag(t); b = K.plusTag(a, 7); } else if (p === 'jahr') { a = `${y}-01-01`; b = `${y + 1}-01-01`; } else { const n = p === 'quartal' ? 3 : 1, s = Math.floor((m - 1) / n) * n + 1, e = s + n; a = `${y}-${z(s)}-01`; b = e > 12 ? `${y + 1}-${z(e - 12)}-01` : `${y}-${z(e)}-01`; }
    return { p, id: p + ':' + a, tag: a, von: ts(a), bis: ts(b) };
  }
  const vorher = (z, tz) => z.p === 'r30' || z.p === 'r90' ? zeitraum(z.p, z.von, tz) : zeitraum(z.p, z.von - 1, tz), reihe = (p, at, n, tz) => { const r = [zeitraum(p, at, tz)]; while (r.length < n) r.unshift(vorher(r[0], tz)); return r; };

  /* ---- Rechnen ---- */
  const schluessel = m => m.key || [m.k, m.at, m.q, m.c || '', m.b || '', m.ctx?.u || m.gr || '', (m.ctx?.org || []).join(), m.fb || '', m.art || '', m.pt || ''].join('|');
  const eindeutig = l => { const s = new Set(); return l.filter(m => { const k = schluessel(m); if (s.has(k)) return false; s.add(k); return true; }); };
  /* n am Messwert = wie viele Einzelwerte er schon zusammenfasst. Durchschnitte werden immer damit gewichtet. Was sich aus Zusammenfassungen nicht richtig rechnen lässt, ergibt keinen Wert. */
  function aggregiere(l, { agg = 'mittel', pos = 4, pct = 90 } = {}) {
    const g = l.filter(m => !leer(m.w) || agg === 'quote' && !leer(m.nen) || agg === 'anteil' && !leer(m.posn)), n = g.reduce((s, m) => s + (m.n || 1), 0); if (!g.length) return { w: null, n: 0, anz: 0 };
    const zus = g.some(m => (m.n || 1) > 1), x = g.map(m => +m.w), aus = w => ({ w: leer(w) ? null : rund(w), n, anz: g.length }), nicht = { w: null, n, anz: g.length, hin: 'Aus bereits zusammengefassten Werten lässt sich das nicht richtig berechnen.' };
    if (agg === 'mittel') return aus(g.reduce((s, m) => s + m.w * (m.n || 1), 0) / n); if (agg === 'gew') { const s = g.reduce((s, m) => s + (m.gew ?? m.n ?? 1), 0); return s ? aus(g.reduce((t, m) => t + m.w * (m.gew ?? m.n ?? 1), 0) / s) : nicht; }
    if (agg === 'summe') return aus(x.reduce((a, b) => a + b, 0)); if (agg === 'min') return aus(Math.min(...x)); if (agg === 'max') return aus(Math.max(...x)); if (agg === 'anzahl') return aus(n);
    if (agg === 'quote') { const z = g.reduce((s, m) => s + (m.zae ?? (m.w ? 1 : 0)), 0), d = g.reduce((s, m) => s + (m.nen ?? 1), 0); return { ...(d ? aus(z / d * 100) : nicht), n: d }; }
    if (agg === 'anteil') return g.some(m => (m.n || 1) > 1 && leer(m.posn)) ? nicht : aus(g.reduce((s, m) => s + (m.posn ?? (m.w >= pos ? 1 : 0)), 0) / n * 100);
    if (zus) return nicht; if (agg === 'nps') return aus((x.filter(v => v >= 9).length - x.filter(v => v <= 6).length) / x.length * 100);
    const s = [...x].sort((a, b) => a - b); if (agg === 'median') { const h = s.length / 2; return aus(s.length % 2 ? s[Math.floor(h)] : (s[h - 1] + s[h]) / 2); } if (agg === 'pct') return aus(s[Math.max(0, Math.ceil(pct / 100 * s.length) - 1)]); return nicht;
  }
  const trifftZiel = (z, w) => z.richt === 'le' ? w <= +z.ziel : z.richt === 'in' ? w >= +z.ziel && w <= +z.zielb : w >= +z.ziel;
  const inZeit = (S, z, v, m, tz) => { if (!z.nurSz || m.vb) return true; const s = K.servicezeit(z.nurSz === 'sup' ? v.sup || v.hrs : v.hrs); return !s || K.inServicezeit(s, m.at, m.at + 6e4, tz) > 0; };
  /* Welche Messwerte zählen für dieses Ziel in diesem SLA? mit = vorbereitete Liste */
  function werteFuer(S, l, z, zr, { tz, mw = S.mw, zu = m => zuordnung(S, m) } = {}) { const v = version(S, l, zr.von), dq = DQ.indexOf(z.dq || 'ungeprueft'); let alt = 0, schl = 0; const r = eindeutig(mw.filter(m => m.k === (z.bas || z.k) && m.svc === l.svc && !m.weg && m.at >= zr.von && m.at < zr.bis && (!z.q || m.q === z.q))).filter(m => gilt(l, m.at) && zu(m).sla.includes(l.id)).filter(m => { if ((z.aus || []).some(a => m.at >= a.von && m.at < a.bis)) { alt++; return false; } if (DQ.indexOf(m.dq || 'ungeprueft') < dq) { schl++; return false; } return inZeit(S, z, v || {}, m, tz); }); return { l: r, ausn: alt, schl }; }
  /* Bewertung eines Serviceziels für ein SLA und einen Zeitraum. Fehlende Werte sind nie 0 und nie negativ. */
  function bewerte(S, l, z, zr, { jetzt = Date.now(), tz, mw, zu } = {}) {
    const v = version(S, l, zr.von) || version(S, l, jetzt), lauf = zr.bis > jetzt || zr.p === 'r30' || zr.p === 'r90', x = werteFuer(S, l, z, zr, { tz, mw, zu }), a = aggregiere(x.l, z), dq = x.l.length ? DQ[Math.min(...x.l.map(m => DQ.indexOf(m.dq || 'ungeprueft')))] : '';
    const r = { sla: l.id, ziel: z.id, k: z.k, ang: l.o, ver: v?.id, b: l.b, von: zr.von, bis: zr.bis, zr: zr.id, wert: a.w, soll: z.art === 'beob' ? null : +z.ziel, sollb: z.zielb ?? null, richt: z.richt, art: z.art, n: a.n, anz: a.anz, min: +z.min || 1, dq, agg: z.agg, vorl: lauf, at: jetzt, refs: x.l.map(m => m.id).filter(Boolean) }, aus = (st, ...g) => ({ ...r, st, grund: g.filter(Boolean) });
    const rest = x.schl ? `${x.schl} Messwerte zählen nicht, ihre Datenqualität ist zu niedrig.` : '', ausn = x.ausn ? `${x.ausn} Messwerte liegen in einer vereinbarten Ausnahme.` : '';
    if (z.ab && zr.bis <= z.ab || z.bis && zr.von >= z.bis) return aus('na', 'Das Serviceziel galt in diesem Zeitraum nicht.'); if ((l.von ?? l.at ?? 0) >= zr.bis || l.bis && l.bis <= zr.von) return aus('na', 'Das SLA galt in diesem Zeitraum nicht.'); if (z.art === 'beob') return aus('na', 'Nur beobachtet, ohne vereinbarten Zielwert.');
    if (!a.anz) return lauf ? aus('offen', 'Es gibt noch keine Messwerte.', rest, ausn) : aus('unzu', 'Im Zeitraum fehlen Messwerte. Fehlende Werte zählen nicht als 0.', rest, ausn); if (leer(a.w)) return aus('unzu', a.hin, rest, ausn); if (a.n < r.min) return aus('unzu', `Zu wenige Messwerte: ${a.n} von mindestens ${r.min}.`, rest, ausn);
    if (!trifftZiel(z, a.w)) return aus('nein', !leer(z.krit) && (z.richt === 'le' ? a.w >= +z.krit : a.w <= +z.krit) ? 'Die kritische Schwelle ist erreicht.' : 'Der Zielwert ist nicht erreicht.', rest, ausn); if (!leer(z.warn) && (z.richt === 'le' ? a.w > +z.warn : a.w < +z.warn)) return aus('warn', 'Der Zielwert ist erreicht, die Warnschwelle ist aber überschritten.', rest, ausn); return aus('ok', 'Der Zielwert ist erreicht.', rest, ausn);
  }
  const verletzt = b => b.art === 'bind' && b.st === 'nein';
  /* Festschreiben beendeter Zeiträume. Ein festgeschriebenes Ergebnis wird nie überschrieben, spätere Messwerte ergeben eine Neubewertung. */
  function schreibeFest(S, zr, o) { const neu = [], j = o.jetzt; for (const l of S.sla) for (const z of ziele(S, l, zr.von)) { if (z.art === 'beob' || (z.per || 'monat') !== zr.p || zr.bis > j) continue; const da = S.szb.filter(b => b.sla === l.id && b.ziel === z.id && b.zr === zr.id).pop(), b = bewerte(S, l, z, zr, o); if (b.st === 'na' || da && (da.wert === b.wert && da.n === b.n && da.st === b.st)) continue; if (!da && !b.anz && !o.auchLeer) continue; const x = { ...b, id: `B-${S.szb.length + 1}`, ...(da ? { ers: da.id } : {}) }; S.szb.push(x); neu.push(x); } return neu; }

  /* ---- Gesamtbewertung des Nutzungserlebnisses, 0 bis 100 ---- */
  const norm = (k, z, w) => !leer(k?.min) && !leer(k?.max) ? Math.max(0, Math.min(100, (z.richt === 'le' ? k.max - w : w - k.min) / (k.max - k.min) * 100)) : z.richt === 'le' ? (w <= 0 ? 100 : Math.min(100, z.ziel / w * 100)) : Math.min(100, Math.max(0, w / z.ziel * 100));
  function gesamt(kz, zl, bew, gew) { const t = zl.filter(z => +gew?.[z.id] > 0).map(z => { const b = bew.find(x => x.ziel === z.id), da = b && !leer(b.wert) && b.st !== 'unzu'; return { z, b, g: +gew[z.id], p: da ? rund(norm(kz.find(k => k.id === z.k), z, b.wert), 1) : null }; }), da = t.filter(x => x.p !== null), g = da.reduce((s, x) => s + x.g, 0), alle = t.reduce((s, x) => s + x.g, 0), verl = bew.filter(verletzt); return { wert: g ? rund(da.reduce((s, x) => s + x.p * x.g, 0) / g, 1) : null, teile: t, fehlt: t.filter(x => x.p === null), anteil: alle ? rund(g / alle * 100, 0) : 0, verletzt: verl, ok: !verl.length }; }
  /* Technik gut, Erlebnis schlecht: die Lücke, die sonst niemand sieht */
  function luecke(zl, bew) { const f = d => bew.filter(b => zl.find(z => z.id === b.ziel)?.dim === d && ['ok', 'warn', 'nein'].includes(b.st)), t = f('sicher'), e = f('erleb'), q = l => l.length ? l.filter(b => b.st !== 'nein').length / l.length : null; const a = q(t), b = q(e); return { technik: a, erlebnis: b, da: a !== null && b !== null && a === 1 && b < 1 }; }

  /* ---- Datenschutz ---- */
  /* Kleine Gruppen bleiben verborgen, auch wenn sich ihre Zahl aus Gesamt minus Rest ergäbe. */
  const zeigbar = (n, ges, min = 5) => n >= min && (leer(ges) || ges === n || ges - n >= min);
  /* wer: {ga, acc: Kontoadmin von, rollen: {svc: [Rollen]}, org: verantwortet Organisationen}. Ergebnis: voll = auch Freitexte, zahl = nur Zusammenfassungen, '' = nichts */
  const einsicht = (wer, s, org) => wer.rollen?.[s.id]?.some(r => ['owner', 'know', 'problem'].includes(r)) || wer.acc && wer.acc === s.acc ? 'voll' : wer.ga || wer.rollen?.[s.id]?.length || org && (wer.org || []).includes(org) ? 'zahl' : '';
  const abgelaufen = (l, tage, jetzt) => l.filter(x => x.at < jetzt - tage * TAG);

  /* ---- Feedback und Umfragen ---- */
  const negativ = (f, w) => leer(w) ? false : f.typ === 'smile' ? w <= 1 : ['stern', 'zahl'].includes(f.typ) ? f.kehr ? w >= f.max - (f.max - f.min) * .4 : w <= f.min + (f.max - f.min) * .4 : false;
  const hash = t => { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; return (Math.imul(h, 2246822519) >>> 0) / 4294967296; };
  /* Wer bekommt die Umfrage? Reihenfolge der Gründe ist die Reihenfolge der Prüfung. */
  function einladen(S, um, runde, pers, { jetzt, sperre = 14 }) { const ja = [], nein = {}; const N = (g, u) => { (nein[g] ??= []).push(u.id); }; for (const u of pers) { const e = S.umein.filter(x => x.u === u.id); if (e.some(x => x.umf === um.id && x.runde === runde)) N('Schon eingeladen', u); else if (hash(um.id + runde + u.id) * 100 >= (um.stich ?? 100)) N('Nicht in der Stichprobe', u); else if (e.some(x => x.at > jetzt - sperre * TAG)) N('Kürzlich befragt', u); else ja.push(u.id); } return { ja, nein }; }
  const teilnahme = (ein, gut) => ({ ein, gut, quote: ein ? rund(gut / ein * 100, 1) : null });
  /* Aussagekraft einer Kennzahl in Worten, mit Gründen */
  function aussage({ n, min, quote, dq, alter, frisch = 45 }) { const g = []; if (!n) return { st: 'keine', g: ['Keine Messwerte'] }; if (n < min) g.push(`Nur ${n} von mindestens ${min} Messwerten`); if (!leer(quote) && quote < 20) g.push(`Teilnahmequote nur ${rund(quote, 0)} %`); if (['ungeprueft', 'niedrig'].includes(dq)) g.push('Datenqualität ' + DQN[dq].toLowerCase()); if (alter > frisch) g.push(`Letzter Messwert ${Math.round(alter)} Tage alt`); return { st: n < min ? 'gering' : g.length ? 'mittel' : 'hoch', g }; }

  /* ---- Discovery: wenige aussagekräftige Kennzahlen statt vieler ---- */
  const WICHTIG = { einfach: ['ces', 'nutzbar'], schnell: ['tempo'], zuverl: ['zuverl'], hilft: ['nutzen'], reden: ['komm'], zeit: ['prod'], klappt: ['erfolg'] };
  function vorschlagen(a, kzl, hoechst = 4) { const p = {}, w = {}, P = (f, n, g) => { p[f] = (p[f] || 0) + n; (w[f] ??= []).push(g); }; P('csat', 2, 'Die Zufriedenheit gibt immer einen ersten Eindruck.'); for (const x of a.wichtig || []) (WICHTIG[x] || []).forEach((f, i) => P(f, 3 - i, 'Diese Eigenschaft ist euch besonders wichtig.')); const h = a.hind || [];
    if (h.includes('langsam')) { P('tempo', 2, 'Ihr kennt das Hindernis „Langsame Systeme“.'); P('start', a.technik?.length ? 2 : 0, 'Startzeiten lassen sich technisch beobachten.'); } if (h.includes('stoer')) { P('zuverl', 2, 'Ihr kennt das Hindernis „Wiederkehrende Störungen“.'); P('prod', 2, 'Störungen kosten Arbeitszeit.'); } if (h.includes('rechte') || h.includes('manuell')) P('prod', 2, 'Umwege kosten Arbeitszeit.'); if (h.includes('komplex')) P('ces', 2, 'Ihr kennt das Hindernis „Komplexe Flows“.'); if (h.includes('doku')) P('nutzbar', 2, 'Ihr kennt das Hindernis „Fehlende Dokumentation“.');
    if ((a.kontakt || []).some(x => ['support', 'status'].includes(x))) P('komm', 2, 'Es gibt regelmäßig Kontakt zum Serviceanbieter.'); if ((a.technik || []).includes('erfolg')) P('erfolg', 2, 'Erfolgreiche Vorgänge lassen sich technisch zählen.'); const da = f => kzl.find(k => k.fam === f && k.st === 'aktiv');
    return Object.entries(p).filter(([f, n]) => n > 0 && da(f)).filter(([f]) => da(f).typ !== 'subj' || (a.fragen ?? 1)).sort((x, y) => y[1] - x[1]).slice(0, hoechst).map(([f, n]) => ({ k: da(f), punkte: n, g: uniq(w[f]) })); }

  /* ---- Verbesserung, Wirtschaftlichkeit, FlowIQ ---- */
  function wirkung({ richt, vor, nach, minN = 1 }) { if (leer(vor?.w) || leer(nach?.w)) return { st: 'offen', t: 'Noch nicht messbar' }; if (vor.n < minN || nach.n < minN) return { st: 'offen', t: 'Zu wenige Messwerte für einen Vergleich' }; const d = rund(nach.w - vor.w), gut = richt === 'le' ? d < 0 : d > 0; return { st: d === 0 ? 'gleich' : gut ? 'besser' : 'schlechter', d, t: d === 0 ? 'Unverändert' : gut ? 'Verbessert' : 'Verschlechtert' }; }
  /* Drei Zeiträume in Folge schlechter oder ein Einbruch von mindestens 10 % */
  function sinkt(w, richt) { const l = w.filter(x => !leer(x)); if (l.length < 2) return false; const s = (a, b) => richt === 'le' ? b > a : b < a, [a, b] = l.slice(-2), e = l.slice(-3); return e.length === 3 && s(e[0], e[1]) && s(e[1], e[2]) || s(a, b) && a !== 0 && Math.abs(b - a) / Math.abs(a) >= .1; }
  const verlust = (kons, min, satz) => ({ std: rund(kons * min / 60, 1), geld: leer(satz) ? null : rund(kons * min / 60 * satz, 2) });
  const MERK = { teams: ['Teamwechsel', c => c.ev.filter(e => ['weiter', 'dazu', 'zuw'].includes(e.t) && e.v !== undefined || e.t === 'weiter').length], rueck: ['Rückfragen', c => c.ev.filter(e => e.t === 'rueck').length], schleife: ['Schleifen und Nacharbeit', c => c.ev.filter(e => ['zurueck', 'auf'].includes(e.t)).length], warten: ['Verspätung', c => c.late ? 1 : 0], schritte: ['Mehr als drei Schritte', c => c.ev.filter(e => e.t === 'fertig').length > 3 ? 1 : 0] };
  /* Vergleicht Bewertungen mit und ohne Merkmal. Ein Unterschied ist ein Hinweis, nie ein Beweis für eine Ursache. */
  function zusammenhang(faelle, bew, min = 5) { const w = {}; bew.forEach(m => { if (m.c && !leer(m.w)) w[m.c] = m.w; }); const l = faelle.filter(c => c.id in w), mi = x => rund(x.reduce((s, c) => s + w[c.id], 0) / x.length, 2); return Object.entries(MERK).map(([k, [name, f]]) => { const mit = l.filter(c => f(c) > 0), ohne = l.filter(c => !f(c)); return mit.length < min || ohne.length < min ? { k, name, mit: mit.length, ohne: ohne.length, d: null } : { k, name, mit: mit.length, ohne: ohne.length, wm: mi(mit), wo: mi(ohne), d: rund(mi(mit) - mi(ohne), 2) }; }); }

  const api = { TYP, typFehler, DIM, AGG, PER, RI, ZART, ST, DQ, DQN, VST, ABK, leer, rund, kontext, passt, deckt, gilt, slaFuer, zuordnung, versId, version, aktive, angebot, ziele, aenderbar, neueVersion, aktiviere, zielFehler, zeitraum, vorher, reihe, eindeutig, aggregiere, trifftZiel, werteFuer, bewerte, verletzt, schreibeFest, norm, gesamt, luecke, zeigbar, einsicht, abgelaufen, negativ, hash, einladen, teilnahme, aussage, vorschlagen, wirkung, sinkt, verlust, MERK, zusammenhang };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QualitaetLogik = api;
})(typeof self !== 'undefined' ? self : this);
