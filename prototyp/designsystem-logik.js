/* Designsystem je Konto: Material 3 oder Fluent 2. Keine Oberfläche, kein Speicher. Regeln: docs/designsysteme.md
   Werte aus Microsofts Paket @fluentui/tokens (webLightTheme, webDarkTheme). */
(function (root) {
  const DS = { m3: 'Material 3', fluent: 'Microsoft Fluent 2' }, gueltig = k => Object.prototype.hasOwnProperty.call(DS, k);
  /* Leer heißt geerbt */
  const wirksam = (konto, org) => gueltig(konto?.ds) ? konto.ds : gueltig(org?.ds) ? org.ds : 'm3';
  /* Neutrale Farbrollen von Fluent. Markenfarben (die ersten acht Rollen) bleiben die des Kontos. Reihenfolge wie ROLES. */
  const NEUTRAL = { light: ['#b10e1c', '#fdf3f4', '#b10e1c', '#fafafa', '#242424', '#616161', '#ffffff', '#ffffff', '#f0f0f0', '#ffffff', '#616161', '#d1d1d1', '#292929', '#ffffff'], dark: ['#eeacb2', '#3b0509', '#eeacb2', '#1f1f1f', '#ffffff', '#d6d6d6', '#292929', '#292929', '#333333', '#292929', '#adadad', '#666666', '#ffffff', '#242424'] };
  const rollen = (r, dunkel) => [...r.slice(0, 8), ...NEUTRAL[dunkel ? 'dark' : 'light']];
  /* Fluent kennt 2, 4, 6 und 8 px. Bedienelemente 4, Flächen 8. Kreise bleiben Kreise. */
  const radius = (px, bedien) => px <= 0 ? 0 : px <= 3 ? 2 : bedien || px <= 8 ? 4 : 8;
  /* Schriftgrößen: nächste Stufe der Fluent-Skala, dazu die passende Zeilenhöhe */
  const STUFE = [[10, 14], [12, 16], [14, 20], [16, 22], [20, 28], [24, 32], [28, 36], [32, 40], [40, 52]], KARTE = { 11: 10, 12: 12, 13: 12, 14: 14, 15: 14, 16: 14, 17: 16, 18: 16, 20: 16, 22: 20, 24: 20, 26: 24, 28: 24, 30: 24, 32: 28, 36: 28, 40: 32, 45: 32, 48: 40 };
  const schrift = px => { const z = KARTE[px]; return z ? STUFE.find(([s]) => s === z) : null; };
  /* Selektor auf einen Bereich begrenzen. Ein Bereich mit data-ds="m3" darin bleibt unberührt. */
  const teile = s => { const r = []; let t = 0, a = 0; for (let i = 0; i < s.length; i++) { if ('(['.includes(s[i])) t++; else if (')]'.includes(s[i])) t--; else if (s[i] === ',' && !t) { r.push(s.slice(a, i).trim()); a = i + 1; } } return [...r, s.slice(a).trim()]; };
  const begrenze = s => { const m = /^(:root|html)((?:\[[^\]]*\]|:not\([^)]*\))*)(.*)$/.exec(s); if (m && !m[3].trim()) return `:root[data-ds="fluent"]${m[2]}`; const p = /(::[\w-]+(?:\([^)]*\))?(?::[\w-]+)*)$/.exec(s), basis = p ? s.slice(0, -p[1].length) : s, k = `${basis || '*'}:not([data-ds="m3"] *)${p ? p[1] : ''}`; return m ? k.replace(/^(:root|html)/, ':root[data-ds="fluent"]') : `[data-ds="fluent"] ${k}`; };
  const api = { DS, gueltig, wirksam, rollen, NEUTRAL, radius, schrift, teile, begrenze };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.DesignLogik = api;
})(typeof self !== 'undefined' ? self : this);
