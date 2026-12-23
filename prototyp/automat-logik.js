/* Automatisierung in Flows: Aufruf bauen, Antwort bewerten, Fristen und Wiederholungen. Keine Oberfläche, kein Netz, kein Speicher. Regeln: docs/flows.md
   au: {meth, url, kopf: 'Name: Wert' je Zeile, body, warte: direkt|rueckruf|abfrage, frist (Minuten), versuche, abUrl, abstand (Minuten), feld, soll, erg: 'Name = pfad' je Zeile, fehler: team|weiter, test, testc}
   lauf: {st: gesendet|wartet|pause|fehler|fertig, v: Versuch, ab, bis, naechst, key, erg: {}, grund, log: [{at, x}]} */
(function (root) {
  const METH = ['POST', 'PUT', 'PATCH', 'GET', 'DELETE'], WARTE = { direkt: 'Antwort auf den Aufruf auswerten', rueckruf: 'Auf Rückruf des anderen Systems warten', abfrage: 'Regelmäßig nachfragen, bis es fertig ist' }, PL = /\{\{\s*([^{}]+?)\s*\}\}/g, MIN = 6e4;
  const leer = () => ({ meth: 'POST', url: 'https://', kopf: 'Content-Type: application/json', body: '{\n  "ticket": "{{ticket.nummer}}",\n  "service": "{{service.name}}",\n  "rueckruf": "{{rueckruf.adresse}}"\n}', warte: 'rueckruf', frist: 60, versuche: 3, abUrl: '', abstand: 5, feld: '', soll: '', erg: '', fehler: 'team', test: '', testc: 200 });
  const platz = t => [...String(t || '').matchAll(PL)].map(m => m[1]), geheim = n => /^geheim\.[A-Za-z0-9_]+$/.test(n);
  /* Geheimnisse werden nie eingesetzt, sondern erst beim Senden auf dem Server. Hier bleibt der Name stehen. */
  const fuelle = (t, w, art) => String(t || '').replace(PL, (m, n) => { if (geheim(n)) return m; const v = String(w[n] ?? ''); return art === 'json' ? JSON.stringify(v).slice(1, -1) : art === 'url' ? encodeURIComponent(v) : v.replace(/[\r\n]+/g, ' '); });
  const intern = h => { h = h.replace(/^\[|\]$/g, '').toLowerCase(); if (h === 'localhost' || /\.(localhost|local|internal|lan|intern)$/.test(h) || !h.includes('.') && !h.includes(':')) return true; if (h.includes(':')) return true; const m = h.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/); if (!m) return false; const [a, b] = [+m[1], +m[2]]; return a === 0 || a === 10 || a === 127 || a >= 224 || a === 169 && b === 254 || a === 172 && b >= 16 && b < 32 || a === 192 && b === 168 || a === 100 && b >= 64 && b < 128; };
  const adresse = u => { if (/^[^/]*\/\/[^/?#]*\{\{/.test(u)) return 'Platzhalter sind im Namen des Servers nicht erlaubt.'; let x; try { x = new URL(u.replace(PL, 'x')); } catch { return 'Die Adresse ist unvollständig.'; } if (x.protocol !== 'https:') return 'Die Adresse muss mit https:// beginnen.'; if (x.username || x.password) return 'Zugangsdaten gehören nicht in die Adresse. Nutze ein Geheimnis.'; if (intern(x.hostname)) return 'Adressen im internen Netz sind nicht erlaubt.'; return ''; };
  const zeilen = (t, tr) => String(t || '').split('\n').map(z => z.trim()).filter(Boolean).map(z => { const i = z.indexOf(tr); return i < 1 ? [z, null] : [z.slice(0, i).trim(), z.slice(i + 1).trim()]; });
  const koerper = m => !['GET', 'DELETE'].includes(m);
  function fehler(au, namen) {
    if (!au) return ['Der Aufruf fehlt.']; const e = [], da = new Set(namen), a = adresse(au.url || ''); if (!METH.includes(au.meth)) e.push('Die Methode gibt es nicht.'); if (a) e.push(a);
    if (au.warte === 'abfrage') { const b = adresse(au.abUrl || ''); if (b) e.push('Abfrage: ' + b); if (!au.feld || !String(au.soll).trim()) e.push('Lege fest, woran SerMaTo erkennt, dass das andere System fertig ist.'); if (!(+au.abstand >= 1)) e.push('Der Abstand der Abfragen muss mindestens eine Minute sein.'); }
    if (au.warte === 'rueckruf' && ![au.url, au.kopf, koerper(au.meth) ? au.body : ''].some(t => platz(t).includes('rueckruf.adresse'))) e.push('Das andere System braucht die Rückrufadresse: Setze {{rueckruf.adresse}} in den Aufruf ein.');
    if (!(+au.frist >= 1 && +au.frist <= 43200)) e.push('Die Frist muss zwischen einer Minute und 30 Tagen liegen.'); if (!(+au.versuche >= 1 && +au.versuche <= 10)) e.push('Erlaubt sind ein bis zehn Versuche.');
    for (const [n, w] of zeilen(au.kopf, ':')) { if (w === null || !/^[A-Za-z0-9!#$%&'*+.^_`|~-]+$/.test(n)) e.push(`Kopfzeile „${n}“ ist ungültig. Schreib sie als Name: Wert.`); else if (/^(authorization|proxy-authorization|cookie|x-api-key)$/i.test(n) && !platz(w).some(geheim)) e.push(`Schreib Zugangsdaten in „${n}“ nicht offen hinein, sondern als {{geheim.NAME}}.`); }
    if (koerper(au.meth) && String(au.body || '').trim() && /json/i.test(zeilen(au.kopf, ':').find(([n]) => /^content-type$/i.test(n))?.[1] || 'json')) try { JSON.parse(fuelle(au.body, {}, 'json').replace(PL, 'x')); } catch { e.push('Der Inhalt ist kein gültiges JSON.'); }
    for (const [n, w] of zeilen(au.erg, '=')) if (!w) e.push(`Ergebnis „${n}“: Schreib es als Name = Feld.`); for (const n of [au.url, au.kopf, koerper(au.meth) ? au.body : '', au.warte === 'abfrage' ? au.abUrl : ''].flatMap(platz)) if (!geheim(n) && !da.has(n)) e.push(`Den Platzhalter {{${n}}} gibt es hier nicht.`);
    if (String(au.test || '').trim()) try { JSON.parse(au.test); } catch { e.push('Die Testantwort ist kein gültiges JSON.'); } return [...new Set(e)];
  }
  const anfrage = (au, w) => ({ meth: au.meth, url: fuelle(au.url, w, 'url'), kopf: zeilen(au.kopf, ':').map(([n, v]) => [n, fuelle(v, w)]), body: koerper(au.meth) ? fuelle(au.body, w, 'json') : '' });
  const host = u => { try { return new URL(u.replace(PL, 'x')).hostname; } catch { return ''; } };
  const lies = (o, p) => String(p).split('.').reduce((x, k) => x !== null && typeof x === 'object' && Object.prototype.hasOwnProperty.call(x, k) ? x[k] : undefined, o), wert = v => v === undefined || v === null ? '' : typeof v === 'object' ? '' : String(v).slice(0, 300);
  const ergebnis = (au, o) => Object.fromEntries(zeilen(au.erg, '=').filter(([, p]) => p).map(([n, p]) => [n, wert(lies(o, p))]).filter(([, v]) => v !== ''));
  const starten = (au, jetzt, v = 1, key) => ({ st: 'gesendet', v, ab: jetzt, bis: jetzt + au.frist * MIN, key, erg: {}, log: [] });
  /* Wartezeit vor dem nächsten Versuch: 1, 2, 4, 8 … Minuten, höchstens eine Stunde */
  const pause = v => Math.min(60, 2 ** (v - 1)) * MIN;
  const nochmal = (au, l, jetzt, grund) => l.v < au.versuche ? { ...l, st: 'pause', naechst: jetzt + pause(l.v), grund } : { ...l, st: 'fehler', grund };
  /* a: {art: antwort|rueckruf|abfrage, code, body: Text}. Eine späte oder doppelte Antwort ändert nichts. */
  function antwort(au, l, a, jetzt) {
    if (!['gesendet', 'wartet'].includes(l.st) || l.st === 'gesendet' && a.art !== 'antwort' || l.st === 'wartet' && a.art !== au.warte) return l;
    const c = +a.code, rueck = a.art === 'rueckruf'; if (!rueck && (c === 408 || c === 429 || c >= 500 || !c)) return a.art === 'abfrage' ? { ...l, naechst: jetzt + au.abstand * MIN, grund: `HTTP ${c || 'ohne Antwort'}` } : nochmal(au, l, jetzt, c ? `HTTP ${c}` : 'Keine Verbindung'); if (!rueck && (c < 200 || c > 299)) return { ...l, st: 'fehler', grund: `HTTP ${c}` };
    if (a.art === 'antwort' && au.warte !== 'direkt') return { ...l, st: 'wartet', grund: '', ...(au.warte === 'abfrage' ? { naechst: jetzt + au.abstand * MIN } : {}) };
    let o = null; if (String(a.body || '').trim()) try { o = JSON.parse(a.body); } catch { return au.erg || au.feld ? { ...l, st: 'fehler', grund: 'Die Antwort ist kein gültiges JSON' } : { ...l, st: 'fertig', grund: '', erg: {} }; }
    if (au.feld && String(au.soll).trim() !== '') { const ist = wert(lies(o, au.feld)); if (ist.toLowerCase() !== String(au.soll).trim().toLowerCase()) return a.art === 'abfrage' ? { ...l, naechst: jetzt + au.abstand * MIN, grund: '' } : { ...l, st: 'fehler', erg: ergebnis(au, o), grund: ist ? `„${au.feld}“ ist „${ist}“ statt „${au.soll}“` : `„${au.feld}“ fehlt in der Antwort` }; }
    return { ...l, st: 'fertig', grund: '', erg: ergebnis(au, o) };
  }
  const takt = (au, l, jetzt) => l.st === 'pause' && jetzt >= l.naechst ? 'senden' : l.st === 'wartet' && jetzt >= l.bis || l.st === 'gesendet' && jetzt >= l.bis ? 'frist' : l.st === 'wartet' && au.warte === 'abfrage' && jetzt >= l.naechst ? 'abfragen' : '';
  const api = { METH, WARTE, leer, platz, fuelle, adresse, fehler, anfrage, host, starten, antwort, nochmal, takt, pause, ergebnis };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.AutomatLogik = api;
})(typeof self !== 'undefined' ? self : this);
