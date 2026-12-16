// Componenti Material 3 Expressive riutilizzabili.
import { html, esc, attrs, icon, brand } from '../lib/html.mjs';

/**
 * Pulsante o link con aspetto di pulsante.
 * variant: filled | tonal | outlined | text | elevated
 * size: s | m | l
 */
export function button({ label, href, variant = 'filled', size = 'm', icon: ic, brandIcon, iconEnd, type = 'button', id, cls = '', extra = {} }) {
  const classes = ['btn', `btn-${variant}`, `btn-${size}`, cls].filter(Boolean).join(' ');
  const inner = html`${ic ? icon(ic) : ''}${brandIcon ? brand(brandIcon, 20) : ''}<span class="btn-label">${label}</span>${iconEnd ? icon(iconEnd) : ''}`;
  if (href) return `<a class="${classes}"${attrs({ href, id, ...extra })}>${inner}</a>`;
  return `<button class="${classes}"${attrs({ type, id, ...extra })}>${inner}</button>`;
}

/** Pulsante solo icona: serve sempre un'etichetta per i lettori di schermo. */
export function iconButton({ icon: ic, label, variant = 'standard', id, href, extra = {} }) {
  const classes = `icon-btn icon-btn-${variant}`;
  if (href) return `<a class="${classes}"${attrs({ href, id, 'aria-label': label, ...extra })}>${icon(ic)}</a>`;
  return `<button type="button" class="${classes}"${attrs({ id, 'aria-label': label, ...extra })}>${icon(ic)}</button>`;
}

/** Intestazione di sezione: sopratitolo, titolo e paragrafo introduttivo. */
export function sectionHead({ id, kicker, title, lead, level = 2, center = false }) {
  const h = `h${level}`;
  return html`
    <div class="section-head${center ? ' is-center' : ''} reveal">
      ${kicker ? `<p class="kicker">${kicker}</p>` : ''}
      <${h} id="${id}" class="headline">${title}</${h}>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
    </div>`;
}

/** Intestazione di pagina (contiene l'unico h1). */
export function pageHero({ kicker, title, lead, actions = '', shape = 'cookie9', iconName = 'auto_awesome' }) {
  return html`
    <header class="page-hero wrap">
      <div class="page-hero-copy">
        ${kicker ? `<p class="kicker">${kicker}</p>` : ''}
        <h1 class="display">${title}</h1>
        ${lead ? `<p class="lead">${lead}</p>` : ''}
        ${actions ? `<div class="actions">${actions}</div>` : ''}
      </div>
      <div class="page-hero-art" aria-hidden="true">
        <span class="hero-shape shape-${shape}"></span>
        <span class="hero-shape-icon">${icon(iconName, { filled: true })}</span>
      </div>
    </header>`;
}

/** Scheda di un progetto/app. */
export function projectCard(p, { headingLevel = 3, variant = 'filled' } = {}) {
  const h = `h${headingLevel}`;
  const soon = p.status === 'soon';
  return html`
    <li class="card card-${p.highlight ? 'primary' : variant} project reveal">
      <div class="project-top">
        <img class="project-icon" src="${p.icon}" width="56" height="56" alt="" loading="lazy" decoding="async">
        <span class="chip chip-${soon ? 'soon' : 'tag'}">${soon ? icon('schedule') + 'In arrivo' : esc(p.tag)}</span>
      </div>
      <${h} class="title-l">${esc(p.name)}</${h}>
      <p>${esc(p.text)}</p>
      ${p.href
        ? button({ label: p.cta, href: p.href, variant: p.highlight ? 'filled' : 'tonal', size: 's', iconEnd: 'arrow_forward', cls: 'project-cta' })
        : `<p class="project-note">${icon('construction')}In sviluppo, nessun link ancora disponibile.</p>`}
    </li>`;
}

/** Avatar circolare con forma espressiva; senza foto mostra l'iniziale. */
export function avatar({ name, photo }, size = 112) {
  if (photo) {
    return `<img class="avatar" src="${photo}" width="${size}" height="${size}" alt="" loading="lazy" decoding="async">`;
  }
  return `<span class="avatar avatar-initial" aria-hidden="true">${esc(name.charAt(0))}</span>`;
}

export function staffGrid(staff, headingLevel = 3) {
  const h = `h${headingLevel}`;
  return html`
    <ul class="team" role="list">
      ${staff.map((m) => html`
        <li class="member reveal">
          ${avatar(m)}
          <${h} class="title-m">${esc(m.name)}</${h}>
          <p>${esc(m.role)}</p>
        </li>`)}
    </ul>`;
}

/** Domande frequenti con <details>: funzionano anche senza JavaScript. */
export function faq(items) {
  return html`
    <div class="faq">
      ${items.map((it) => html`
        <details class="faq-item">
          <summary><span>${it.q}</span>${icon('expand_more', { cls: 'faq-chevron' })}</summary>
          <div class="faq-body"><p>${it.a}</p></div>
        </details>`)}
    </div>`;
}

/** Lista di chip informativi. */
export function chips(list, label) {
  return html`
    <ul class="chips" aria-label="${esc(label)}">
      ${list.map((c) => `<li class="chip chip-assist">${c.icon ? icon(c.icon) : ''}${esc(c.label)}</li>`)}
    </ul>`;
}

/** Numeri in evidenza, con conteggio animato quando entrano nello schermo. */
export function counters(items) {
  return html`
    <dl class="counters">
      ${items.map((c) => html`
        <div class="counter reveal">
          <dt>${esc(c.label)}</dt>
          <dd><span data-count="${c.value}"${c.plain ? ' data-plain' : ''}>${c.value}</span>${c.suffix ? esc(c.suffix) : ''}</dd>
        </div>`)}
    </dl>`;
}

/** Nastro di parole che scorre: decorativo, i lettori di schermo lo ignorano. */
export function marquee(words) {
  const row = words.map((w) => `<li>${icon('auto_awesome', { filled: true })}${esc(w)}</li>`).join('');
  return html`
    <div class="marquee" aria-hidden="true">
      <ul class="marquee-track">${row}${row}</ul>
    </div>`;
}

/**
 * Opinioni di chi usa Aura. La sezione compare solo se `reviews` contiene
 * opinioni vere (vedi _src/data/content.mjs): non inventarle mai.
 */
export function testimonials(reviews = []) {
  if (!reviews.length) return '';
  return html`
  <section class="section wrap" id="opinioni" aria-labelledby="titolo-opinioni">
    ${sectionHead({ id: 'titolo-opinioni', kicker: 'Chi la usa', title: 'Cosa dicono di Aura', center: true })}
    <ul class="grid grid-3" role="list">
      ${reviews.map((r) => html`
      <li class="card card-filled review reveal">
        <blockquote><p>${esc(r.quote)}</p></blockquote>
        <p class="review-author"><strong>${esc(r.name)}</strong>${r.role ? `<span>${esc(r.role)}</span>` : ''}</p>
      </li>`)}
    </ul>
  </section>`;
}
