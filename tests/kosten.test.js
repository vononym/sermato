// Aufruf: node --test tests/*.test.js
const test = require('node:test'), assert = require('node:assert/strict'), K = require('../prototyp/kosten-rechnen.js');
const pos = x => ({ id: Math.random().toString(36), name: 'P', kat: 'x', m: 'menge', q: 1, p: 0, f: 'monat', attr: 'direkt', beh: 'fix', conf: 'berechnet', ...x });
const mod = x => ({ id: 'm1', svc: 'A', st: 'entwurf', fy: '2027', freq: 'monat', vol: 500, items: [], alloc: [], q: {}, from: '2027-01-01', to: '2027-12-31', ...x });
const demo = () => mod({ cont: 5, pm: 'marge', pp: 15, items: [
  pos({ m: 'stunden', q: 80, p: 75 }), pos({ q: 500, p: 12, beh: 'variabel' }), pos({ p: 2500 }), pos({ p: 4000 }), pos({ p: 1500 }), pos({ p: 1000, attr: 'indirekt' }),
  pos({ m: 'einmal', p: 24000, dur: 36, f: '' })], alloc: [{ id: 'u', name: 'Service Desk', meth: 'tickets', sc: 96000, eigen: 250, gesamt: 1000 }] });

test('Beispiel Digital Workplace aus der Spezifikation', () => {
  const r = K.modell(demo());
  assert.equal(r.laufend, 276000); assert.equal(r.laufend / 12, 23000);
  assert.equal(r.einmalig, 24000); assert.equal(r.einmaligVerteilt, 8000);
  assert.equal(r.jahr, 284000); assert.equal(r.monat, 23666.6667);
  assert.equal(r.jeEinheit, 47.3333); assert.equal(r.risiko, 14200);
  assert.equal(K.rund(r.preis, 2), 55.69);
  assert.equal(r.direkt + r.indirekt, r.jahr); assert.equal(r.fix + r.variabel, r.jahr);
});
test('Berechnungsarten', () => {
  assert.equal(K.position(pos({ q: 10, p: 5, f: 'quartal', al: 50 })).jahr, 100);
  assert.equal(K.position(pos({ m: 'fte', q: 0.5, p: 90000 })).jahr, 45000);
  assert.equal(K.position(pos({ m: 'verbrauch', q: 1000, p: 0.03, f: 'monat' })).jahr, 360);
  assert.deepEqual(K.position(pos({ m: 'afa', p: 10000, res: 1000, life: 3 })), { jahr: 3000, monat: 250, einmalig: 10000 });
});
test('Einmalige Ausgabe zählt nie doppelt', () => {
  const r = K.modell(mod({ items: [pos({ m: 'afa', p: 10000, res: 0, life: 5 }), pos({ m: 'einmal', p: 600, dur: null })] }));
  assert.equal(r.jahr, 2000); assert.equal(r.einmalig, 10600); assert.equal(r.laufend, 0);
});
test('Unbekannt ist nicht null Euro', () => {
  const r = K.modell(mod({ items: [pos({ p: 100 }), pos({ p: null, conf: 'unbekannt' })] }));
  assert.equal(r.jahr, 1200); assert.equal(r.offen.length, 1); assert.equal(r.datenPct, 50);
});
test('Ungültige Eingaben', () => {
  assert.equal(K.position(pos({ p: -1 })).fehler, 'negativ'); assert.equal(K.position(pos({ p: 1, al: 120 })).fehler, 'anteil');
  assert.equal(K.position(pos({ m: 'afa', p: 100, life: 0 })).fehler, 'nutzungsdauer'); assert.equal(K.position(pos({ m: 'afa', p: 100, res: 200, life: 2 })).fehler, 'restwert');
  assert.ok(K.modell(mod({ vol: 0 })).fehler.includes('menge')); assert.equal(K.modell(mod({ vol: 0 })).jeEinheit, undefined);
  assert.ok(K.modell(mod({ vol: -5 })).fehler.includes('menge')); assert.ok(K.modell(mod({ vol: null })).fehler.includes('mengeFehlt'));
  assert.ok(K.modell(mod({ pm: 'marge', pp: 100 })).fehler.includes('marge'));
});
test('Aufschlag und Marge sind verschieden', () => {
  const i = [pos({ p: 50000 })];
  assert.equal(K.modell(mod({ items: i, pm: 'aufschlag', pp: 20 })).preis, 120); assert.equal(K.modell(mod({ items: i, pm: 'marge', pp: 20 })).preis, 125);
  assert.equal(K.modell(mod({ items: i, pm: 'aufschlag', pp: 0, cont: 10, cinc: 1 })).preis, 110);
});
test('Rundung', () => { assert.equal(K.rund(1.005, 2), 1.01); assert.equal(K.rund(-1.005, 2), -1.01); assert.equal(K.modell(mod({ items: [pos({ p: 0.1 }), pos({ p: 0.2 })] })).monat, 0.3); });
test('Menge ändert nur variable Kosten', () => {
  const m = mod({ vol: 100, items: [pos({ p: 1000 }), pos({ q: 100, p: 10, beh: 'variabel' })] });
  assert.equal(K.beiMenge(m, 100).jeEinheit, 20); assert.equal(K.beiMenge(m, 200).jeEinheit, 15); assert.equal(K.beiMenge(m, 200).jahr, 36000); assert.equal(K.beiMenge(m, 0), null);
});
test('Umlagen', () => {
  assert.equal(K.umlage({ meth: 'prozent', pct: 10, sc: 1000 }).jahr, 100); assert.equal(K.umlage({ meth: 'gleich', gesamt: 4, sc: 1000 }).jahr, 250);
  assert.equal(K.umlage({ meth: 'nutzer', eigen: 1, gesamt: 3, sc: 900 }).jahr, 300); assert.equal(K.umlage({ meth: 'betrag', betrag: 2000, sc: 1000 }).fehler, 'quelle');
  assert.equal(K.umlage({ meth: 'nutzer', eigen: 1, gesamt: 0, sc: 900 }).fehler, 'basis');
  assert.equal(K.umlage({ meth: 'prozent', pct: 10, ov: 20, sc: 1000 }).fehler, 'grund'); assert.equal(K.umlage({ meth: 'prozent', pct: 10, ov: 20, grund: 'Abstimmung', sc: 1000 }).jahr, 200);
  assert.equal(K.umlage({ meth: 'prozent', pct: 10, sc: null }).fehlt, true);
});
test('Quelle nicht zu mehr als 100 % verteilen', () => {
  const u = p => ({ id: 'u' + p, name: 'Rechenzentrum', meth: 'prozent', pct: p, sc: 1000 }), b = mod({ id: 'm2', svc: 'B', st: 'freigegeben', alloc: [u(70)] });
  const a = mod({ alloc: [u(40)] }); assert.equal(K.toepfe([a, b], a).u40.zuviel, true); assert.ok(K.sperren(a, [a, b]).includes('topf'));
  const alt = mod({ id: 'm0', st: 'freigegeben', alloc: [u(90)] }), c = mod({ alloc: [u(30)] }); assert.equal(K.toepfe([alt, b, c], c).u30.zuviel, false, 'eigene Vorversion zählt nicht mit');
});
test('Kreise zwischen Services', () => {
  const l = [mod({ id: '1', svc: 'A', alloc: [{ svc: 'B' }] }), mod({ id: '2', svc: 'B', alloc: [{ svc: 'C' }] })];
  assert.equal(K.kreis(l, 'C', 'A'), true); assert.equal(K.kreis(l, 'A', 'C'), false); assert.equal(K.kreis(l, 'A', 'A'), true);
});
test('Fortschritt der Ermittlung', () => {
  const f = ['a', 'b', 'c', 'd', 'e'].map(id => ({ id, kat: 'x' }));
  const e = K.ermittlung(mod({ q: { a: { a: 'ja' }, b: { a: 'nein' }, c: { a: 'unbekannt' }, d: { a: 'na' } } }), f);
  assert.deepEqual([e.geklaert, e.offen, e.na, e.unbeantwortet, e.pct], [1, 2, 1, 1, 25]);
  assert.equal(K.ermittlung(mod({ q: { a: { a: 'ja' } }, items: [pos({ frage: 'a' })] }), f).st.a, 'geklaert');
});
test('Versionen vergleichen', () => {
  const a = demo(); a.items.forEach((i, n) => i.id = 'i' + n); const b = structuredClone(a); b.items.forEach(i => { i.ur = i.id; i.id = 'n' + i.id; }); b.items[2].p = 3000; b.items.splice(4, 1); b.items.push(pos({ name: 'Neu', p: 10 })); b.vol = 600;
  const d = K.vergleich(a, b).map(x => x.bereich + ':' + x.feld);
  for (const x of ['position:jahr', 'position:entfernt', 'position:neu', 'annahme:vol', 'ergebnis:jahr', 'ergebnis:jeEinheit']) assert.ok(d.includes(x), x);
  assert.deepEqual(K.vergleich(a, structuredClone(a)), []);
});
test('Hinweise', () => {
  const f = [{ id: 'a', kat: 'personal' }], h = K.hinweise(mod({ vol: null, items: [pos({ kat: 'lizenzen', p: 1, conf: 'geschaetzt', bis: '2020-01-01' })], alloc: [{ id: 'u', svc: 'B', name: 'B', meth: 'prozent', pct: 5, sc: null }] }), f, { heute: '2026-12-22', freigabe: () => null, alle: [] }).map(x => x.code);
  for (const c of ['nichtUntersucht', 'mengeFehlt', 'keinModell', 'lizenzGeschaetzt', 'abgelaufen']) assert.ok(h.includes(c), c);
});
test('CSV und Zahlen', () => {
  assert.equal(K.zahl('1.234,56'), 1234.56); assert.equal(K.zahl('1234.56'), 1234.56); assert.equal(K.zahl('1.234'), 1234); assert.equal(K.zahl(''), null); assert.ok(Number.isNaN(K.zahl('abc')));
  const t = K.csv([['Name', 'Betrag'], ['A; "B"\nC', 1.5], ['=1+1', -2]]); assert.deepEqual(K.csvLesen(t), [['Name', 'Betrag'], ['A; "B"\nC', '1,5'], ["'=1+1", '-2']]); assert.deepEqual(K.csvLesen('a,b\n1,2'), [['a', 'b'], ['1', '2']]);
});
