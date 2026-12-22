const test = require('node:test'), assert = require('node:assert/strict'), W = require('../prototyp/wissen-logik.js'), P = require('../prototyp/portal-suche.js');
const A = (id, x = {}) => ({ id, svc: 's9', i: { titel: 'Papierstau beheben', worte: 'papierstau klemmt', schritte: ['x'], min: 2, bst: [], ci: [], ...x } }), CI = [{ id: 'c1', name: 'DR-HH-301', ort: 'Etage 3', bst: ['hh'] }, { id: 'c2', name: 'DR-HH-401', ort: 'Etage 4', bst: ['hh'] }];
test('Geltungsbereich: Service, Serviceumgebungen, CI', () => {
  assert.ok(W.gilt(A('a'), { svc: 's9', b: 'hh' })); assert.ok(!W.gilt(A('a'), { svc: 's2', b: 'x' }));
  const b = A('b', { bst: ['hh', 'b2'] }); assert.ok(W.gilt(b, { svc: 's9', b: 'hh' })); assert.ok(!W.gilt(b, { svc: 's9', b: 'ffm' }));
  const c = A('c', { ci: ['c1'] }); assert.ok(W.gilt(c, { svc: 's9', b: 'hh', ci: 'c1' })); assert.ok(!W.gilt(c, { svc: 's9', b: 'hh', ci: 'c2' })); assert.ok(!W.gilt(c, { svc: 's9', b: 'hh' }), 'ohne Gerät kein Gerätartikel');
});
test('Portal zeigt nur Artikel im Rahmen des SLA', () => {
  const d = [{ svc: 's9', b: 'ffm' }]; assert.ok(W.sichtbar(A('a'), d, CI)); assert.ok(!W.sichtbar(A('b', { bst: ['hh'] }), d, CI)); assert.ok(!W.sichtbar(A('c', { ci: ['c1'] }), d, CI)); assert.ok(W.sichtbar(A('c', { ci: ['c1'] }), [{ svc: 's9', b: 'hh' }], CI)); assert.ok(!W.sichtbar(A('a'), [], CI));
});
test('Speziell vor allgemein', () => {
  const l = [A('allg'), A('bst', { bst: ['hh'] }), A('ci', { ci: ['c1'], titel: 'Fach 2 klemmt', worte: '' })], t = 'Papierstau';
  assert.equal(W.beste(l, { svc: 's9', b: 'hh' }, t).id, 'bst'); assert.equal(W.beste(l, { svc: 's9', b: 'hh', ci: 'c1' }, t).id, 'ci'); assert.equal(W.beste(l, { svc: 's9', b: 'ffm' }, t).id, 'allg');
  assert.equal(W.beste(l, { svc: 's9', b: 'hh' }, t, 'allg').id, 'allg', 'KI-Auswahl zählt, wenn sie gilt'); assert.equal(W.beste(l, { svc: 's9', b: 'ffm' }, t, 'bst').id, 'allg', 'KI-Auswahl außerhalb des Geltungsbereichs nicht'); assert.equal(W.beste(l, { svc: 's9', b: 'hh' }, 'Toner leer'), null);
});
test('Gerät aus dem Text', () => { assert.equal(W.ciAusText('Drucker auf Etage 3 klemmt', CI), 'c1'); assert.equal(W.ciAusText('DR-HH-401 streikt', CI), 'c2'); assert.equal(W.ciAusText('Drucker klemmt', CI), null); });
test('KI darf nur Geräte des gewählten Service nennen', () => { const l = [{ id: 'a', geraete: [{ id: 'c1' }] }]; assert.equal(P.pruefen({ sla: 'a', ci: 'c1' }, 'x', l, []).ci, 'c1'); assert.equal(P.pruefen({ sla: 'a', ci: 'c9' }, 'x', l, []).ci, null); });
const weg = [{ id: 'p1', name: 'Fachlich', wer: 'team', vier: 1 }, { id: 'p2', name: 'Sprache', wer: 'experte', vier: 1 }];
test('Prozess: Schritte der Reihe nach, dann bereit', () => { assert.equal(W.weiter(weg, 'entwurf'), 'p1'); assert.equal(W.weiter(weg, 'p1'), 'p2'); assert.equal(W.weiter(weg, 'p2'), 'bereit'); assert.equal(W.weiter([], 'entwurf'), 'bereit'); });
test('Produktiv schaltet nur der Knowledge Manager', () => { assert.ok(W.darfLive('bereit', { km: 1 }, 0)); assert.ok(!W.darfLive('bereit', { ex: 1, owner: 1, team: 1 }, 1)); assert.ok(!W.darfLive('p1', { km: 1 }, 0)); assert.ok(W.darfLive('p1', { km: 1 }, 1)); });
test('Prüfen nach Rolle und Vier-Augen-Prinzip', () => { assert.ok(W.darfPruefen(weg[0], { team: 1 })); assert.ok(!W.darfPruefen(weg[0], { ex: 1 })); assert.ok(!W.darfPruefen(weg[0], { team: 1, autor: 1 })); assert.ok(W.darfPruefen({ ...weg[0], vier: 0 }, { team: 1, autor: 1 })); });
test('Prozess und Inhalt werden geprüft', () => { assert.deepEqual(W.prozessFehler({ schritte: weg, monate: 12 }), []); assert.equal(W.prozessFehler({ schritte: [{ name: '', wer: 'x' }], monate: -1 }).length, 3); assert.deepEqual(W.prozessFehler({ schritte: [], monate: 0 }), []); assert.equal(W.inhaltFehler({ titel: '', schritte: [], min: 0 }).length, 3); });
test('Prüfdatum', () => { assert.equal(W.plusMonate('2026-12-22', 12), '2027-12-22'); assert.equal(W.plusMonate('2026-08-31', 6), '2027-02-28'); });
