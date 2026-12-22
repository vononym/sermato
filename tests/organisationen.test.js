const test = require('node:test'), assert = require('node:assert/strict'), O = require('../prototyp/organisationen-logik.js');
test('Gleiche Firma trotz Rechtsform und Schreibweise', () => { for (const [a, b] of [['Müller GmbH', 'Mueller AG'], ['Beispiel-Druck GmbH & Co. KG', 'beispiel druck'], ['Café Nord e.V.', 'Cafe Nord']]) assert.equal(O.gleich(a, b), 2, a); });
test('Ähnliche Namen', () => { assert.equal(O.gleich('Beispiel Drucksysteme', 'Beispiel Drucksysteme Hamburg'), 1); assert.equal(O.gleich('Beispiel Drucksysteme', 'Beispiel Drucksystme'), 1); assert.equal(O.gleich('Beispiel Cloud', 'Beispiel Mobilität'), 0); assert.equal(O.gleich('IT', 'HR'), 0); assert.equal(O.gleich('Nord', 'Nord Logistik'), 1); assert.equal(O.gleich('', 'x'), 0); });
const l = [{ id: 'w', name: 'Dings', wurzel: 1, acc: 'co', up: '' }, { id: 'a', up: 'w', acc: 'co' }, { id: 'e', up: '', acc: 'it' }, { id: 'f', up: 'e', acc: 'it' }];
test('Ohne übergeordnete Organisation ist sie extern', () => { assert.deepEqual(l.map(o => O.extern(o, l)), [false, false, true, true]); });
test('Sichtbarkeit je Konto', () => { assert.ok(O.sichtbar(l[1], 'hr')); assert.ok(O.sichtbar(l[2], 'it')); assert.ok(!O.sichtbar(l[2], 'hr')); assert.ok(!O.sichtbar(l[2], '')); });
test('Keine Kreise', () => { assert.ok(O.kreis('e', 'f', l)); assert.ok(!O.kreis('f', 'e', l)); assert.ok(O.kreis('e', 'e', l)); });
test('In das Organisationskonto heben nimmt Übergeordnete mit', () => { const k = structuredClone(l); assert.deepEqual(O.heben(k[3], k).map(o => o.id), ['f', 'e']); assert.ok(O.sichtbar(k[3], 'hr')); });
