const t = require('node:test'), a = require('node:assert'), L = require('../prototyp/auswirkung-logik.js');
const r = (id, x) => ({ id, bad: 1, b: 'b1', at: id, ausw: 'niedrig', parts: [{ ok: 0 }], ...x }), k = l => l.map(x => [x.r.id, x.alt, x.neu, x.weil]);
t.test('Eine Störung bleibt, wie sie ist', () => { const x = r(1); a.deepEqual(L.hochstufen([x], x), []); });
t.test('Die zweite Störung derselben Serviceumgebung stuft beide hoch', () => { const x = r(1), y = r(2, { ausw: 'medium' }); a.deepEqual(k(L.hochstufen([x, y], y)), [[1, 'niedrig', 'hoch', 2], [2, 'medium', 'top', 1]]); });
t.test('Andere Umgebung, erledigt oder keine Störung zählt nicht', () => { const y = r(9); for (const x of [r(1, { b: 'b2' }), r(1, { parts: [{ ok: 1 }] }), r(1, { bad: 0 })]) a.deepEqual(L.hochstufen([x, y], y), []); });
t.test('Hoch und Top bleiben, ohne Angabe gilt Niedrig', () => { const x = r(1, { ausw: 'top' }), y = r(2, { ausw: undefined }), z = r(3, { ausw: 'hoch' }); a.deepEqual(k(L.hochstufen([x, y, z], z)), [[2, 'niedrig', 'hoch', 3]]); });
