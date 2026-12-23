/* Bestellbare Produkte: Wer darf was bestellen, Prüfung der Einrichtung, Mengen und Summen. Keine Oberfläche, kein Speicher. Regeln: docs/stammdaten.md
   Produkt: {…, best: 0|1, bsvc: [{svc, vor}], preis: Zahl oder null, max: Höchstmenge}. Bestellt wird immer über ein SLA eines der Services in bsvc. */
(function (root) {
  const eintrag = (p, svc) => (p.bsvc || []).find(x => x.svc === svc), leer = v => v === null || v === undefined || v === '';
  /* SLAs der Person, über die sich das Produkt bestellen lässt */
  const wege = (p, slas) => p?.best ? slas.filter(l => eintrag(p, l.svc)) : [];
  const zahl = t => { t = String(t ?? '').trim().replace(/\s/g, ''); if (!t) return null; if (t.includes(',')) t = t.replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'); return /^\d+(\.\d{1,2})?$/.test(t) ? +t : NaN; };
  function fehler(p) {
    if (!leer(p.preis) && !(p.preis >= 0)) return 'Der Preis ist keine gültige Zahl.'; if (!(Number.isInteger(p.max) && p.max >= 1 && p.max <= 999)) return 'Die Höchstmenge muss zwischen 1 und 999 liegen.';
    if (p.best && !(p.bsvc || []).length) return 'Wähle mindestens einen Service, über den das Produkt bestellt wird.'; return new Set((p.bsvc || []).map(x => x.svc)).size === (p.bsvc || []).length ? '' : 'Jeder Service darf nur einmal vorkommen.';
  }
  const menge = (p, m) => Number.isInteger(+m) && +m >= 1 && +m <= (p.max || 1) ? +m : 0;
  /* Ein unbekannter Preis ist nie 0 */
  const summe = (p, m) => leer(p.preis) ? null : Math.round(p.preis * m * 100) / 100;
  /* Fester Stand am Ticket: Spätere Änderungen am Produkt ändern keine Bestellung */
  const abzug = (p, m, cur) => ({ id: p.id, name: p.name, her: p.her || '', menge: m, preis: leer(p.preis) ? null : p.preis, cur });
  const api = { eintrag, wege, zahl, fehler, menge, summe, abzug };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ProduktLogik = api;
})(typeof self !== 'undefined' ? self : this);
