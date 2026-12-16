// Piccoli aiuti per scrivere HTML dentro i template JavaScript.
import { brandPaths } from './brand-icons.mjs';

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escape di testo e attributi. */
export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

/**
 * Tag per template: `html\`<p>${testo}</p>\``.
 * Gli array vengono uniti, `null`/`false`/`undefined` diventano stringa vuota.
 * I valori NON vengono escapati: usa `esc()` per testo non fidato.
 */
export function html(strings, ...values) {
  let out = strings[0];
  values.forEach((v, i) => {
    out += flat(v) + strings[i + 1];
  });
  return out;
}

function flat(v) {
  if (v === null || v === undefined || v === false) return '';
  if (Array.isArray(v)) return v.map(flat).join('');
  return String(v);
}

/** Attributi da oggetto: `{ href: '/', hidden: true, title: null }`. */
export function attrs(obj = {}) {
  return Object.entries(obj)
    .filter(([, v]) => v !== null && v !== undefined && v !== false)
    .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${esc(v)}"`))
    .join('');
}

export const isExternal = (href = '') => /^(https?:)?\/\//.test(href) || href.startsWith('mailto:');

// Raccoglie i nomi delle icone usate, per scaricare solo quelle da Google Fonts.
export const usedIcons = new Set();

/** Icona Material Symbols (decorativa, nascosta ai lettori di schermo). */
export function icon(name, { filled = false, cls = '' } = {}) {
  usedIcons.add(name);
  const classes = ['icon', filled && 'icon-filled', cls].filter(Boolean).join(' ');
  return `<span class="${classes}" aria-hidden="true">${name}</span>`;
}

/** Icona di un brand in SVG (decorativa). */
export function brand(name, size = 20) {
  const d = brandPaths[name];
  if (!d) throw new Error(`Icona brand sconosciuta: ${name}`);
  return `<svg class="brand-icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
}
