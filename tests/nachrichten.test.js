const test = require('node:test'), assert = require('node:assert/strict'), N = require('../prototyp/nachrichten-logik.js');
const log = [{ x: 'a', m: 1, n: 'Anna', at: 5 }, { x: 'b', m: 1, n: 'Mona', int: 1, at: 6 }, { x: 'Erledigt: c', at: 7 }], T = { team: 1, zugang: 1 }, G = { team: 0, zugang: 1 };
test('Interne Nachrichten sieht nur das zuständige Team, nie das Portal', () => { assert.ok(N.sichtbar(log[1], T)); assert.ok(!N.sichtbar(log[1], G)); assert.ok(!N.sichtbar(log[1], { ...T, portal: 1 })); assert.deepEqual(N.zeige(log, G, 'intern', 1), []); });
test('Schreiben', () => { assert.ok(N.darfSchreiben(1, T)); assert.ok(!N.darfSchreiben(1, G)); assert.ok(N.darfSchreiben(0, G)); assert.ok(!N.darfSchreiben(0, {})); assert.ok(!N.darfSchreiben(1, { ...T, portal: 1 })); });
test('Filter und Ereignisse', () => { assert.equal(N.zeige(log, T, 'alle', 0).length, 2); assert.equal(N.zeige(log, T, 'alle', 1).length, 3); assert.deepEqual(N.zeige(log, T, 'offen', 0).map(l => l.x), ['a']); });
test('Ungelesen zählt nur fremde, sichtbare Nachrichten', () => { assert.equal(N.neu(log, T, 'Mona', 0), 1); assert.equal(N.neu(log, G, 'Anna', 0), 0); assert.equal(N.neu(log, T, 'Anna', 5), 1); });
test('Alte Einträge werden zugeordnet', () => { assert.equal(N.alt({ w: 'Tim, HR', x: 'Hallo' }).m, 1); assert.equal(N.alt({ w: 'Tim', x: 'Erledigt: x' }).m, undefined); });
