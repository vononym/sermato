const test = require('node:test'), assert = require('node:assert/strict'), F = require('../prototyp/formular-logik.js'), P = require('../prototyp/portal-suche.js');
const L = [{ id: 'ort', t: 'auswahl', l: 'Arbeitsort', opt: ['Büro', 'Mobil'], req: 1 }, { id: 'handy', t: 'jn', l: 'Diensthandy', bed: { f: 'ort', op: 'ist', w: 'Mobil' } }, { id: 'modell', t: 'text', l: 'Modell', req: 1, bed: { f: 'handy', op: 'ist', w: 'Ja' } }, { id: 'ab', t: 'datum', l: 'Ab wann' }, { id: 'n', t: 'zahl', l: 'Anzahl' }, { id: 'zub', t: 'mehrfach', l: 'Zubehör', opt: ['Monitor', 'Headset'] }, { id: 'pn', t: 'text', l: 'Personalnummer', vt: 1 }];
const ids = w => F.sichtbar(L, w).map(f => f.id);
test('Bedingungen wirken auch über mehrere Stufen', () => {
  assert.ok(!ids({}).includes('handy')); assert.ok(ids({ ort: 'Mobil', handy: 'Ja' }).includes('modell')); assert.ok(!ids({ ort: 'Büro', handy: 'Ja' }).includes('modell'), 'alter Wert eines versteckten Felds zählt nicht');
});
test('Bedingung: nicht, ausgefüllt, Mehrfachauswahl', () => {
  const g = (op, w, v) => F.sichtbar([{ id: 'a', t: 'mehrfach' }, { id: 'b', bed: { f: 'a', op, w } }], { a: v }).length === 2;
  assert.ok(g('ist', 'x', ['x', 'y'])); assert.ok(g('nicht', 'x', ['y'])); assert.ok(!g('nicht', 'x', [])); assert.ok(g('gefuellt', '', ['y'])); assert.ok(!g('gefuellt', '', []));
});
test('Pflicht nur für sichtbare Felder', () => { assert.deepEqual(Object.keys(F.pruefen(L, {})), ['ort']); assert.deepEqual(F.pruefen(L, { ort: 'Büro' }), {}); assert.deepEqual(Object.keys(F.pruefen(L, { ort: 'Mobil', handy: 'Ja' })), ['modell']); });
test('Werte werden geprüft', () => { assert.deepEqual(Object.keys(F.pruefen(L, { ort: 'Mond', ab: '2026-02-30', n: 'viele', zub: ['Monitor', 'Yacht'] })), ['ort', 'ab', 'n', 'zub']); assert.deepEqual(F.pruefen(L, { ort: 'Büro', ab: '2026-02-28', n: '1.200,5' }), {}); });
test('KI-Werte werden gesäubert', () => { assert.deepEqual(F.saeubern(L, { ort: 'mobil', handy: true, zub: ['headset', 'Yacht'], ab: 'morgen', n: 'x', pn: '4711', fremd: 1 }), { ort: 'Mobil', handy: 'Ja', zub: ['Headset'] }); assert.deepEqual(F.saeubern(L, null), {}); });
test('Ticket behält den Stand des Formulars', () => { const f = { id: 'f', name: 'A', ver: 2, felder: structuredClone(L) }, a = F.abzug(f, { ort: 'Büro', handy: 'Ja', zub: ['Monitor'] }); f.felder[0].l = 'Neu'; assert.deepEqual(a.felder.map(x => [x.l, x.v]), [['Arbeitsort', 'Büro'], ['Zubehör', ['Monitor']]]); assert.equal(a.ver, 2); });
test('Formular muss vollständig sein', () => {
  assert.deepEqual(F.formFehler({ name: 'A', felder: L }), []); assert.equal(F.formFehler({ name: '', felder: [] }).length, 2);
  assert.ok(F.formFehler({ name: 'A', felder: [L[1], L[0]] })[0].includes('weiter oben')); assert.ok(F.formFehler({ name: 'A', felder: [{ id: 'x', t: 'auswahl', l: 'X', opt: ['a'] }] })[0].includes('zwei'));
});
test('Formular der Vorlage nur bei passender Auswahl', () => { assert.ok(F.gilt({ form: 'f' }, { b: '1' })); assert.ok(!F.gilt({ form: '' }, {})); assert.ok(!F.gilt({ form: 'f', bb: '2' }, { b: '1' })); assert.ok(F.gilt({ form: 'f', bb: '1', bg: 'VIPs' }, { b: '1', g: 'VIPs' })); });
test('KI darf nur Vorlagen des gewählten Service nennen', () => { const l = [{ id: 'a', vorlagen: [{ id: 'v1' }] }, { id: 'b', vorlagen: [{ id: 'v2' }] }]; assert.equal(P.pruefen({ sla: 'a', vorlage: 'v2' }, 'x', l, []).vorlage, null); assert.equal(P.pruefen({ sla: 'a', vorlage: 'v1', werte: { q: 1 } }, 'x', l, []).vorlage, 'v1'); });
