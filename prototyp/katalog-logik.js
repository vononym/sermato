/* Ebenen des Servicekatalogs im Portal: Kategorie, Unterkategorie, Service, Serviceumgebung. Keine Oberfläche, kein Speicher. Regeln: docs/portal.md
   kats: [{id, name, up}], svcs: Services, für die die Person mindestens ein SLA hat: [{id, kat}] */
(function (root) {
  const finde = (kats, id) => kats.find(k => k.id === id);
  /* Kategorien samt Unterkategorien, von oben nach unten. Unbekannte Kategorien zählen wie keine. */
  const weg = (kats, id) => { const r = []; for (let k = finde(kats, id); k && !r.includes(k); k = finde(kats, k.up)) r.unshift(k); return r; };
  const unter = (kats, svcs, id) => svcs.filter(s => weg(kats, s.kat).some(k => k.id === id));
  /* Eine Ebene: Kategorien, in denen etwas für die Person liegt, dazu die Services genau dieser Ebene. id '' ist die erste Ebene, dort stehen nur Services ohne Kategorie. */
  const ebene = (kats, svcs, id = '') => ({ kats: kats.filter(k => (finde(kats, k.up) ? k.up : '') === id && unter(kats, svcs, k.id).length), svcs: svcs.filter(s => (finde(kats, s.kat) ? s.kat : '') === id) });
  const api = { weg, unter, ebene };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KatalogLogik = api;
})(typeof self !== 'undefined' ? self : this);
