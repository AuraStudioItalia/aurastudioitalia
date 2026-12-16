// Genera le forme "espressive" di Material 3 (cookie, clover, sunny...)
// come maschere SVG, così da poterle applicare a immagini e decorazioni.

const SHAPES = {
  cookie4: { lobes: 4, depth: 0.1 },
  cookie6: { lobes: 6, depth: 0.08 },
  cookie9: { lobes: 9, depth: 0.065 },
  cookie12: { lobes: 12, depth: 0.045 },
  clover4: { lobes: 4, depth: 0.2 },
  clover8: { lobes: 8, depth: 0.12 },
  sunny: { lobes: 8, depth: 0.06, sharp: true },
  burst: { lobes: 12, depth: 0.09, sharp: true },
};

function path({ lobes, depth, sharp = false }) {
  const steps = 120;
  const pts = [];
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    // `sharp` rende i lobi più appuntiti (onda triangolare smussata).
    const wave = sharp ? (2 / Math.PI) * Math.asin(Math.cos(lobes * t) * 0.96) : Math.cos(lobes * t);
    const r = 500 * (1 - depth + depth * wave);
    pts.push(`${Math.round(500 + r * Math.sin(t))} ${Math.round(500 - r * Math.cos(t))}`);
  }
  return `M${pts.join('L')}Z`;
}

const svg = (d) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 1000'><path d='${d}'/></svg>`)}")`;

export function shapesCss() {
  const rules = Object.entries(SHAPES).map(([name, opts]) => `.shape-${name} { --shape: ${svg(path(opts))}; }`);
  const selector = Object.keys(SHAPES).map((n) => `.shape-${n}`).join(', ');
  rules.push(`${selector} { -webkit-mask: var(--shape) center / 100% 100% no-repeat; mask: var(--shape) center / 100% 100% no-repeat; }`);
  return rules.join('\n');
}
