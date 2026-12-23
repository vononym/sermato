/* Designsystem je Konto: Material 3, Fluent 2 oder Liquid Glass. Keine Oberfläche, kein Speicher. Regeln: docs/designsysteme.md
   Werte aus Microsofts Paket @fluentui/tokens (webLightTheme, webDarkTheme) und Apples Systemfarben in der Fassung für erhöhten Kontrast. */
(function (root) {
  const DS = { m3: 'Material 3', fluent: 'Microsoft Fluent 2', glas: 'Apple Liquid Glass' }, gueltig = k => Object.prototype.hasOwnProperty.call(DS, k);
  /* Leer heißt geerbt */
  const wirksam = (konto, org) => gueltig(konto?.ds) ? konto.ds : gueltig(org?.ds) ? org.ds : 'm3';
  /* Neutrale Farbrollen je Designsystem. Markenfarben (die ersten acht Rollen) bleiben die des Kontos. Reihenfolge wie ROLES. */
  const NEUTRAL = { fluent: { light: ['#b10e1c', '#fdf3f4', '#b10e1c', '#fafafa', '#242424', '#616161', '#ffffff', '#ffffff', '#f0f0f0', '#ffffff', '#616161', '#d1d1d1', '#292929', '#ffffff'], dark: ['#eeacb2', '#3b0509', '#eeacb2', '#1f1f1f', '#ffffff', '#d6d6d6', '#292929', '#292929', '#333333', '#292929', '#adadad', '#666666', '#ffffff', '#242424'] },
    glas: { light: ['#b3000e', '#ffe5e3', '#a8000d', '#f2f2f7', '#000000', '#55555a', '#ffffff', '#ffffff', '#e5e5ea', '#ffffff', '#7c7c80', '#d1d1d6', '#1c1c1e', '#ffffff'], dark: ['#ff9a94', '#4a1512', '#ffd2cf', '#000000', '#ffffff', '#b8b8be', '#1c1c1e', '#1c1c1e', '#2c2c2e', '#2c2c2e', '#8e8e93', '#48484a', '#f2f2f7', '#1c1c1e'] } };
  const rollen = (r, dunkel, ds = 'fluent') => NEUTRAL[ds] ? [...r.slice(0, 8), ...NEUTRAL[ds][dunkel ? 'dark' : 'light']] : r;
  /* Fluent kennt 2, 4, 6 und 8 px. Bedienelemente 4, Flächen 8. Kreise bleiben Kreise.
     Liquid Glass: Bedienelemente bleiben Kapseln, Flächen laufen weich und konzentrisch, höchstens 26 px. */
  const radius = (px, bedien, ds = 'fluent') => ds === 'glas' ? (px <= 0 ? 0 : bedien ? Math.max(px, 8) : Math.min(px <= 4 ? 8 : px + 2, 26)) : px <= 0 ? 0 : px <= 3 ? 2 : bedien || px <= 8 ? 4 : 8;
  /* Schriftgrößen: nächste Stufe der Fluent-Skala, dazu die passende Zeilenhöhe */
  const STUFE = [[10, 14], [12, 16], [14, 20], [16, 22], [20, 28], [24, 32], [28, 36], [32, 40], [40, 52]], KARTE = { 11: 10, 12: 12, 13: 12, 14: 14, 15: 14, 16: 14, 17: 16, 18: 16, 20: 16, 22: 20, 24: 20, 26: 24, 28: 24, 30: 24, 32: 28, 36: 28, 40: 32, 45: 32, 48: 40 };
  const APPLE = { 11: [11, 13], 12: [12, 16], 13: [13, 18], 14: [15, 20], 15: [15, 20], 16: [16, 21], 17: [17, 22], 18: [17, 22], 20: [17, 22], 22: [20, 25], 24: [20, 25], 26: [22, 28], 28: [22, 28], 32: [28, 34], 36: [34, 41], 40: [34, 41], 45: [34, 41] };
  const schrift = (px, ds = 'fluent') => { if (ds === 'glas') return APPLE[px] || null; const z = KARTE[px]; return z ? STUFE.find(([s]) => s === z) : null; };
  /* Selektor auf ein Designsystem begrenzen. Eine Vorschau (.dsv) mit anderem Designsystem darin bleibt unberührt.
     Kennwerte an :root gelten auch in der Vorschau, dort mit deren eigenen Farben. */
  const teile = s => { const r = []; let t = 0, a = 0; for (let i = 0; i < s.length; i++) { if ('(['.includes(s[i])) t++; else if (')]'.includes(s[i])) t--; else if (s[i] === ',' && !t) { r.push(s.slice(a, i).trim()); a = i + 1; } } return [...r, s.slice(a).trim()]; };
  const begrenze = (s, ds = 'fluent') => { const D = `[data-ds="${ds}"]`, m = /^(:root|html)((?:\[[^\]]*\]|:not\([^)]*\))*)(.*)$/.exec(s); if (m && !m[3].trim()) return `:root${D}${m[2]}` + (m[2] ? '' : `,.dsv${D},.dsv${D} .pv,.dsv${D} .phero`); const p = /(::[\w-]+(?:\([^)]*\))?(?::[\w-]+)*)$/.exec(s), basis = p ? s.slice(0, -p[1].length) : s, k = `${basis || '*'}:not(.dsv:not(${D}) *)${p ? p[1] : ''}`; return m ? k.replace(/^(:root|html)/, `:root${D}`) : `${D} ${k}`; };
  const api = { DS, gueltig, wirksam, rollen, NEUTRAL, radius, schrift, teile, begrenze };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.DesignLogik = api;
})(typeof self !== 'undefined' ? self : this);
