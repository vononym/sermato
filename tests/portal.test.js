const test = require('node:test'), assert = require('node:assert/strict'), P = require('../prototyp/portal-suche.js');
const L = [['s9l1', 's9', 'Netzwerkdruck', 'Netzwerkdruck Hamburg', 'Schwarz-Weiß, A4'], ['s9l2', 's9', 'Netzwerkdruck', 'Netzwerkdruck Frankfurt', 'Schwarz-Weiß, A4'], ['s2l1', 's2', 'Laptop', 'Laptop Büro', 'Standardgerät mit Tasche'], ['s3l1', 's3', 'E-Mail und Kalender', 'E-Mail und Kalender Produktivsystem', '50 GB Postfach'], ['s8l1', 's8', 'Auslagen erstatten', 'Auslagen erstatten Reisen', ''], ['s4l1', 's4', 'Besprechungsraum', 'Besprechungsraum Zentrale', ''], ['s1l1', 's1', 'Neu im Team', 'Neu im Team Zentrale', '']]
  .map(([id, svc, service, bereitstellung, umfang]) => ({ id, svc, service, angebot: service, bereitstellung, umfang, beschreibung: '' }));
const A = [{ id: 'a1', svc: 's9', titel: 'Papierstau beheben', worte: 'papier stau' }];
test('findet den richtigen Service', () => {
  for (const [t, id] of [['Der Drucker in Frankfurt zeigt einen Papierstau', 's9l2'], ['mein drucker in hamburg streikt', 's9l1'], ['Ich bekomme keine Mails mehr', 's3l1'], ['Mein Notebook fährt nicht hoch', 's2l1'], ['Ich möchte Belege von der Messe einreichen', 's8l1'], ['Brauche einen Raum für ein Meeting mit 8 Personen', 's4l1'], ['Am 1. fängt eine neue Kollegin an', 's1l1']]) assert.equal(P.lokal(t, L, A).sla, id, t);
});
test('erkennt Störung und Anfrage', () => {
  assert.equal(P.absicht('Drucker geht nicht'), 'stoerung'); assert.equal(P.absicht('Ich brauche einen neuen Laptop'), 'anfrage'); assert.equal(P.absicht('Mein Laptop ist kaputt'), 'stoerung');
});
test('nur Services mit SLA, sonst nichts', () => { assert.equal(P.lokal('Dienstwagen buchen', L, A).sla, null); assert.equal(P.lokal('xyz', L, A).sla, null); assert.equal(P.lokal('', L, A).sla, null); });
test('schlägt andere Standorte und Selbsthilfe vor', () => { const r = P.lokal('Drucker hat Papierstau', L, A); assert.equal(r.artikel, 'a1'); assert.ok(r.alt.some(x => x.startsWith('s9'))); });
test('KI-Antwort wird geprüft', () => {
  assert.equal(P.pruefen({ art: 'stoerung', sla: 'geheim' }, 'x', L, A), null); assert.equal(P.pruefen('Text', 'x', L, A), null);
  const r = P.pruefen({ art: 'quatsch', sla: 's9l1', alternativen: ['s9l2', 'nein', 's9l1'], artikel: 'a9', titel: 'T'.repeat(200) }, 'Drucker', L, A);
  assert.deepEqual(r.alt, ['s9l2']); assert.equal(r.artikel, null); assert.equal(r.titel.length, 80); assert.equal(r.text, 'Drucker'); assert.equal(P.pruefen({ sla: null }, 'x', L, A).sla, null);
});
test('Auftrag enthält nur freigegebene Services', () => { const t = P.auftrag('Hilfe', L.slice(0, 1), A); assert.ok(t.includes('s9l1') && !t.includes('s2l1')); });
test('Servicezeit', () => {
  assert.deepEqual(P.offen('Mo bis Fr, 8 bis 17 Uhr', 2, 14), { auf: true, bis: 17 }); assert.equal(P.offen('Mo bis Fr, 8 bis 17 Uhr', 5, 18).wann, 'am Montag'); assert.equal(P.offen('Mo bis Fr, 8 bis 17 Uhr', 7, 9).wann, 'morgen');
  assert.equal(P.offen('Mo bis Fr, 8 bis 17 Uhr', 1, 7).wann, 'heute'); assert.equal(P.offen('Täglich, 6 bis 22 Uhr', 7, 21).auf, true); assert.equal(P.offen('nach Absprache', 1, 1), null);
});
