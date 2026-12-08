'use strict';
// Animierte Übungs-Zeichnungen. Jede Übung: zwei Posen (A = Start, B = Endposition)
// Gelenke: H Kopf, N Hals/Schulter, P Hüfte, E Ellbogen, W Hand, K Knie, F Fuß, K2/F2 zweites Bein, E2/W2 zweiter Arm
// gear: feste Geräte (SVG), cable: [x,y,Gelenk] Kabel vom Punkt zum Gelenk, load: Gewicht am Gelenk
const FIG = {
  ht: { gear: '<rect x="8" y="56" width="40" height="9" rx="4" class="g"/><rect x="14" y="65" width="5" height="35" class="g2"/><rect x="38" y="65" width="5" height="35" class="g2"/>',
    load: ['P', 'plate'],
    A: { H:[34,50], N:[44,58], P:[72,90], E:[56,72], W:[68,86], K:[100,70], F:[106,100], K2:[100,70], F2:[106,100] },
    B: { H:[34,50], N:[44,58], P:[78,58], E:[60,64], W:[76,56], K:[104,60], F:[106,100], K2:[104,60], F2:[106,100] } },
  be: { gear: '<line x1="86" y1="74" x2="128" y2="104" class="gl"/><rect x="84" y="62" width="16" height="9" rx="4" transform="rotate(37 92 66)" class="g"/><rect x="118" y="96" width="14" height="6" rx="2" transform="rotate(37 125 99)" class="g"/>',
    A: { H:[70,98], N:[72,88], P:[90,64], E:[80,82], W:[78,76], K:[106,80], F:[120,96], K2:[106,80], F2:[120,96] },
    B: { H:[58,30], N:[66,38], P:[90,64], E:[74,46], W:[78,52], K:[106,80], F:[120,96], K2:[106,80], F2:[120,96] } },
  kb: { gear: '<rect x="6" y="8" width="10" height="94" rx="3" class="g2"/>', cable: [16, 96, 'F2'],
    A: { H:[40,32], N:[48,40], P:[70,56], E:[34,48], W:[18,50], K:[72,78], F:[72,100], K2:[76,78], F2:[82,99] },
    B: { H:[40,32], N:[48,40], P:[70,56], E:[34,48], W:[18,50], K:[72,78], F:[72,100], K2:[94,64], F2:[116,58] } },
  slr: { gear: '<rect x="26" y="8" width="10" height="94" rx="3" class="g2"/>', cable: [36, 96, 'F2'],
    A: { H:[70,16], N:[70,28], P:[70,58], E:[56,40], W:[38,42], E2:[80,44], W2:[82,58], K:[66,79], F:[65,100], K2:[74,79], F2:[76,100] },
    B: { H:[68,16], N:[68,28], P:[70,58], E:[56,40], W:[38,42], E2:[78,44], W2:[80,58], K:[66,79], F:[65,100], K2:[88,74], F2:[106,86] } },
  bss: { gear: '<rect x="104" y="66" width="38" height="8" rx="4" class="g"/><rect x="110" y="74" width="5" height="27" class="g2"/><rect x="132" y="74" width="5" height="27" class="g2"/>',
    load: ['W', 'db'],
    A: { H:[68,38], N:[72,47], P:[86,74], E:[70,61], W:[70,75], K:[60,74], F:[60,100], K2:[96,98], F2:[112,68] },
    B: { H:[72,13], N:[74,23], P:[80,50], E:[73,37], W:[72,51], K:[66,75], F:[60,100], K2:[96,78], F2:[112,68] } },
  lat: { gear: '<rect x="66" y="78" width="30" height="6" rx="3" class="g"/><rect x="78" y="84" width="5" height="17" class="g2"/><rect x="98" y="66" width="10" height="7" rx="3" class="g"/>', cable: [84, 0, 'W'], load: ['W', 'bar'],
    A: { H:[78,36], N:[78,46], P:[80,76], E:[82,26], W:[84,8], K:[104,76], F:[106,100], K2:[104,76], F2:[106,100] },
    B: { H:[78,36], N:[78,46], P:[80,76], E:[72,66], W:[82,46], K:[104,76], F:[106,100], K2:[104,76], F2:[106,100] } },
  row: { gear: '<rect x="40" y="82" width="34" height="6" rx="3" class="g"/><rect x="54" y="88" width="5" height="13" class="g2"/><rect x="138" y="10" width="10" height="92" rx="3" class="g2"/><rect x="110" y="78" width="6" height="20" rx="2" class="g"/>', cable: [138, 70, 'W'],
    A: { H:[54,38], N:[56,48], P:[58,80], E:[80,58], W:[104,64], K:[86,68], F:[110,86], K2:[86,68], F2:[110,86] },
    B: { H:[52,38], N:[54,48], P:[58,80], E:[42,64], W:[64,68], K:[86,68], F:[110,86], K2:[86,68], F2:[110,86] } },
  lr: { gear: '<rect x="30" y="8" width="10" height="94" rx="3" class="g2"/>', cable: [40, 96, 'W'],
    A: { H:[74,16], N:[74,28], P:[74,60], E:[82,44], W:[84,60], E2:[66,44], W2:[64,60], K:[70,80], F:[68,100], K2:[80,80], F2:[82,100] },
    B: { H:[74,16], N:[74,28], P:[74,60], E:[94,30], W:[114,30], E2:[66,44], W2:[64,60], K:[70,80], F:[68,100], K2:[80,80], F2:[82,100] } },
  tri: { gear: '<rect x="22" y="4" width="10" height="98" rx="3" class="g2"/>', cable: [32, 8, 'W'], load: ['W', 'rope'],
    A: { H:[74,16], N:[74,28], P:[76,60], E:[70,47], W:[56,36], K:[76,80], F:[76,100], K2:[78,80], F2:[82,100] },
    B: { H:[74,16], N:[74,28], P:[76,60], E:[70,47], W:[62,66], K:[76,80], F:[76,100], K2:[78,80], F2:[82,100] } },
  rdl: { load: ['W', 'db'],
    A: { H:[38,58], N:[48,62], P:[80,52], E:[50,76], W:[52,88], K:[76,76], F:[74,100], K2:[76,76], F2:[74,100] },
    B: { H:[72,12], N:[73,22], P:[75,54], E:[73,38], W:[73,52], K:[74,78], F:[74,100], K2:[74,78], F2:[74,100] } },
  sq: { gear: '<rect x="40" y="2" width="4" height="100" class="g2"/><rect x="104" y="2" width="4" height="100" class="g2"/>', load: ['N', 'smith'],
    A: { H:[62,38], N:[64,48], P:[86,74], E:[56,52], W:[66,46], K:[58,76], F:[70,100], K2:[58,76], F2:[70,100] },
    B: { H:[72,14], N:[72,24], P:[74,56], E:[64,30], W:[72,24], K:[75,78], F:[72,100], K2:[75,78], F2:[72,100] } },
  sp: { gear: '<rect x="58" y="78" width="30" height="6" rx="3" class="g"/><rect x="66" y="84" width="5" height="17" class="g2"/><rect x="56" y="34" width="6" height="46" rx="3" class="g"/>', load: ['W', 'db'],
    A: { H:[72,34], N:[72,44], P:[72,76], E:[82,56], W:[82,40], K:[96,76], F:[98,100], K2:[96,76], F2:[98,100] },
    B: { H:[72,34], N:[72,44], P:[72,76], E:[76,26], W:[76,8], K:[96,76], F:[98,100], K2:[96,76], F2:[98,100] } },
  lc: { gear: '<rect x="26" y="8" width="10" height="94" rx="3" class="g2"/>', cable: [36, 96, 'F2'],
    A: { H:[72,16], N:[72,26], P:[72,58], E:[56,40], W:[38,44], K:[72,80], F:[72,100], K2:[74,80], F2:[76,100] },
    B: { H:[72,16], N:[72,26], P:[72,58], E:[56,40], W:[38,44], K:[72,80], F:[72,100], K2:[76,80], F2:[96,68] } },
  gb: { load: ['P', 'plate'],
    A: { H:[24,94], N:[34,94], P:[66,96], E:[46,98], W:[60,94], K:[90,76], F:[100,100], K2:[90,76], F2:[100,100] },
    B: { H:[24,94], N:[34,92], P:[66,74], E:[46,98], W:[64,72], K:[92,68], F:[100,100], K2:[92,68], F2:[100,100] } },
};
function figSVG(id) {
  const f = FIG[id];
  if (!f) return '';
  const A = f.A, B = f.B;
  const kt = 'keyTimes="0;.4;.5;.9;1" calcMode="spline" keySplines=".45 0 .55 1;0 0 1 1;.45 0 .55 1;0 0 1 1" dur="2.8s" repeatCount="indefinite"';
  const an = (attr, a, b) => a === b ? '' : `<animate attributeName="${attr}" values="${a};${b};${b};${a};${a}" ${kt}/>`;
  const seg = (j1, j2, cls) => {
    const a1 = A[j1], a2 = A[j2], b1 = (B[j1] || a1), b2 = (B[j2] || a2);
    return `<line class="${cls}" x1="${a1[0]}" y1="${a1[1]}" x2="${a2[0]}" y2="${a2[1]}">${an('x1', a1[0], b1[0])}${an('y1', a1[1], b1[1])}${an('x2', a2[0], b2[0])}${an('y2', a2[1], b2[1])}</line>`;
  };
  const at = (j, inner) => { const a = A[j], b = B[j] || a; return `<g transform="translate(${a[0]} ${a[1]})">${a[0] !== b[0] || a[1] !== b[1] ? `<animateTransform attributeName="transform" type="translate" values="${a[0]} ${a[1]};${b[0]} ${b[1]};${b[0]} ${b[1]};${a[0]} ${a[1]};${a[0]} ${a[1]}" ${kt}/>` : ''}${inner}</g>`; };
  let s = `<svg viewBox="0 0 150 106" class="fig" xmlns="http://www.w3.org/2000/svg"><line x1="0" y1="102" x2="150" y2="102" class="gr"/>${f.gear || ''}`;
  if (f.cable) { const [cx, cy, j] = f.cable, a = A[j], b = B[j] || a; s += `<line class="cb" x1="${cx}" y1="${cy}" x2="${a[0]}" y2="${a[1]}">${an('x2', a[0], b[0])}${an('y2', a[1], b[1])}</line>`; }
  // hinteres Bein/Arm heller
  if (A.K2) { s += seg('P', 'K2', 'lb2') + seg('K2', 'F2', 'lb2'); }
  if (A.E2) { s += seg('N', 'E2', 'lb2 arm') + seg('E2', 'W2', 'lb2 arm'); }
  s += seg('N', 'P', 'tor') + seg('P', 'K', 'lb') + seg('K', 'F', 'lb');
  s += at('H', '<circle r="7" class="hd"/>');
  if (f.load) {
    const [j, t] = f.load;
    const shapes = { plate: '<circle r="9" class="ld"/><circle r="2.5" class="ldh"/>', db: '<rect x="-7" y="-3" width="14" height="6" rx="2" class="ld"/>', bar: '<rect x="-18" y="-2" width="36" height="4" rx="2" class="ld"/>', rope: '<rect x="-3" y="-2" width="6" height="10" rx="2" class="ld"/>', smith: '<rect x="-36" y="-3" width="72" height="5" rx="2" class="ld"/><rect x="-30" y="-8" width="5" height="15" rx="1" class="ld"/><rect x="25" y="-8" width="5" height="15" rx="1" class="ld"/>' };
    if (t === 'smith' || t === 'plate') s += seg('N', 'E', 'lb arm') + seg('E', 'W', 'lb arm') + at(j, shapes[t]);
    else s += at(j, shapes[t]) + seg('N', 'E', 'lb arm') + seg('E', 'W', 'lb arm');
  } else s += seg('N', 'E', 'lb arm') + seg('E', 'W', 'lb arm');
  return s + '</svg>';
}
