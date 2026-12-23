/* Logik für Advanced Security und Federation. Keine Oberfläche, kein Speicher. Regeln: docs/sicherheit.md
   Advanced Security: Konto acc.sich = 1. Tickets seiner Services sieht nur, wer zu einem Team gehört, bei dem das Ticket liegt oder lag, oder persönlich eine Aufgabe darin hat. Das gilt auch für Admins.
   Federation f: {id, von, an: Konten, svc: [Service], um: [Umfang], bis, grund, w, at, st: 'antrag'|'aktiv'|'ab'|'ende', ok: {Service: {w, at}}} */
(function (root) {
  const UM = { aufg: ['Aufgaben zuweisen', 'Flows und Tickets beider Konten dürfen Aufgaben an das andere Konto und seine Teams geben.'], tickets: ['Tickets sehen', 'Teams des Partner-Kontos sehen alle Tickets der freigegebenen Services, auch mit Advanced Security.'], guete: ['Servicequalität sehen', 'Service Owner des Partner-Kontos sehen zusammengefasste Bewertungen dieser Services.'] };
  const FST = { antrag: 'Beantragt', aktiv: 'Aktiv', ab: 'Abgelehnt', ende: 'Beendet' };
  /* ich: {n, a, t: [Teams], vt: [Teams in Vertretung]} */
  function beteiligt(teile, ich) { const t = new Set([...(ich.t || []), ...(ich.vt || [])]); return teile.some(p => p.tid ? t.has(p.tid) : [].concat(p.pp || [], p.p || []).includes(ich.n) || !p.pp?.length && !p.p && !!ich.a && p.a === ich.a && !!ich.t?.length) || teile.some(p => p.z === ich.n || p.gem?.includes(ich.n)); }
  const abgelaufen = (f, heute) => !!f.bis && f.bis < heute, stand = (f, heute) => f.st === 'aktiv' && abgelaufen(f, heute) ? 'ende' : f.st;
  /* Welche Konten dürfen über eine aktive Federation in diesen Service? Nur ausdrücklich freigegebene Services, immer nur der Partner. */
  const partner = (fed, svc, um, heute) => fed.filter(f => stand(f, heute) === 'aktiv' && f.svc.includes(svc.id) && f.um.includes(um) && [f.von, f.an].includes(svc.acc)).map(f => f.von === svc.acc ? f.an : f.von);
  /* An welche Konten darf ein Konto Aufgaben geben? An sich selbst immer, an andere nur über eine aktive Federation. */
  const aufgaben = (fed, acc, heute) => fed.filter(f => stand(f, heute) === 'aktiv' && f.um.includes('aufg') && [f.von, f.an].includes(acc)).map(f => f.von === acc ? f.an : f.von);
  const sieht = ({ sich, svc, teile, ich, fed = [], heute }) => !sich || beteiligt(teile, ich) || !!ich.a && !!ich.t?.length && partner(fed, svc, 'tickets', heute).includes(ich.a);
  /* Genehmigen müssen die Service Owner aller genannten Services. Eigene Services der beantragenden Person gelten als genehmigt. */
  const fehlt = (f, owner) => f.svc.filter(s => !f.ok[s] && owner(s) !== undefined);
  function fehler(f, { svc, fed, heute, istOwner }) { const l = f.svc.map(i => svc.find(s => s.id === i)).filter(Boolean); if (!f.von || !f.an || f.von === f.an) return 'Wähle zwei verschiedene Konten.'; if (!svc.some(s => s.acc === f.von && istOwner(s))) return 'Nur Service Owner des Kontos können eine Federation beantragen.'; if (!l.length || l.some(s => ![f.von, f.an].includes(s.acc))) return 'Wähle mindestens einen Service aus den beiden Konten.'; if (!l.some(s => s.acc === f.an)) return 'Wähle mindestens einen Service des Partner-Kontos. Sonst gibt es dort nichts zu genehmigen.'; if (!f.um.length) return 'Wähle, was die Federation erlaubt.'; if (!String(f.grund || '').trim()) return 'Schreib kurz, wofür ihr die Federation braucht.'; if (f.bis && f.bis < heute) return 'Das Enddatum liegt in der Vergangenheit.'; if (fed.some(x => x.id !== f.id && ['antrag', 'aktiv'].includes(stand(x, heute)) && [x.von, x.an].sort().join() === [f.von, f.an].sort().join())) return 'Zwischen diesen Konten gibt es schon eine Federation. Beende sie zuerst.'; return ''; }
  const api = { UM, FST, beteiligt, stand, partner, aufgaben, sieht, fehlt, fehler };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SicherheitLogik = api;
})(typeof self !== 'undefined' ? self : this);
