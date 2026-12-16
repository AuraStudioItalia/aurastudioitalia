// Layout comune: <head>, barra di navigazione universale, menu laterale e footer.
import { html, esc, attrs, icon, brand, isExternal } from '../lib/html.mjs';
import { button, iconButton } from '../components/ui.mjs';
import { site, links, nav, navExtra, socials, footer } from '../data/site.mjs';

const DEFAULT_CSP = {
  'default-src': ["'self'"],
  'script-src': ["'self'"],
  'style-src': ["'self'", 'https://fonts.googleapis.com'],
  'font-src': ['https://fonts.gstatic.com'],
  'img-src': ["'self'", 'data:'],
  'connect-src': ["'self'"],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
};

function csp(extra = {}) {
  const merged = structuredClone(DEFAULT_CSP);
  for (const [k, v] of Object.entries(extra)) merged[k] = [...(merged[k] || []), ...v];
  return Object.entries(merged).map(([k, v]) => `${k} ${v.join(' ')}`).join('; ');
}

const isActive = (item, url) =>
  item.match?.some((m) => (m.endsWith('/') && m !== '/' ? url.startsWith(m) : url === m));

function navLink(item, url, cls) {
  const active = isActive(item, url);
  return `<a class="${cls}${active ? ' is-active' : ''}"${attrs({ href: item.href, 'aria-current': active ? 'page' : null })}>${icon(item.icon, { filled: active })}<span>${esc(item.label)}</span></a>`;
}

function topBar(url) {
  return html`
  <header class="top-bar" id="top-bar">
    <div class="top-bar-inner">
      <a class="brand" href="/" aria-label="${site.shortName}, vai alla home">
        <img src="/images/aura.jpg" width="40" height="40" alt="">
        <span class="brand-name">${site.shortName}</span>
      </a>
      <nav class="nav-bar" aria-label="Navigazione principale">
        <ul role="list">
          ${nav.map((item) => `<li>${navLink(item, url, 'nav-bar-link')}</li>`)}
        </ul>
      </nav>
      <div class="top-bar-actions">
        ${button({ label: 'Inizia gratis', href: links.launchboard, variant: 'filled', size: 's', cls: 'top-cta' })}
        ${iconButton({ icon: 'menu', label: 'Apri il menu', id: 'menu-open', extra: { 'aria-haspopup': 'dialog', 'aria-controls': 'drawer', 'aria-expanded': 'false' } })}
      </div>
    </div>
  </header>

  <dialog class="drawer" id="drawer" aria-labelledby="drawer-title">
    <div class="drawer-head">
      <p class="title-l" id="drawer-title">Menu</p>
      ${iconButton({ icon: 'close', label: 'Chiudi il menu', id: 'menu-close' })}
    </div>
    <nav aria-label="Menu completo">
      <ul role="list" class="drawer-list">
        ${nav.map((item) => `<li>${navLink(item, url, 'drawer-link')}</li>`)}
      </ul>
      <hr class="divider">
      <p class="drawer-label">Altro</p>
      <ul role="list" class="drawer-list">
        ${navExtra.map((item) => `<li>${navLink(item, url, 'drawer-link')}</li>`)}
      </ul>
    </nav>
    <div class="drawer-foot">
      ${button({ label: 'Inizia gratis', href: links.launchboard, variant: 'filled', size: 'm', icon: 'rocket_launch' })}
    </div>
  </dialog>`;
}

function siteFooter() {
  return html`
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="/">
            <img src="/images/aura.jpg" width="40" height="40" alt="">
            <span class="brand-name">${site.name}</span>
          </a>
          <p>Un collettivo di giovani sviluppatori italiani. Creiamo app gratuite e open source per semplificare la vita di tutti i giorni.</p>
          <ul class="socials" role="list" aria-label="Aura sui social">
            ${socials.map((s) => `<li><a class="icon-btn icon-btn-tonal" href="${s.href}" aria-label="${esc(s.label)}">${brand(s.icon, 20)}</a></li>`)}
          </ul>
        </div>
        ${footer.map((col, i) => html`
        <nav class="footer-col" aria-labelledby="footer-col-${i}">
          <h2 class="title-s" id="footer-col-${i}">${col.title}</h2>
          <ul role="list">
            ${col.items.map((it) => `<li><a href="${it.href}">${esc(it.label)}</a></li>`)}
          </ul>
        </nav>`)}
      </div>
      <div class="footer-bottom">
        <p>© ${site.year} ${site.name} · Codice aperto con licenze GNU</p>
        <p>${site.version}</p>
      </div>
    </div>
  </footer>`;
}

/**
 * Pagina completa.
 * page: { url, title, description, canonical?, noindex?, ogType?, jsonLd?, csp?, styles?, scripts?, head?, bodyClass?, bare? }
 */
export function layout(page, content, { assetUrl }) {
  const canonical = page.canonical ?? site.url + page.url;
  const styles = ['/assets/css/aura.css', ...(page.styles || [])];
  const scripts = ['/assets/js/app.js', ...(page.scripts || [])];
  return html`<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp(page.csp)}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#fff7fa" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#191119" media="(prefers-color-scheme: dark)">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<link rel="icon" type="image/jpeg" href="/images/aura.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,400..800&display=swap">
<link rel="stylesheet" href="%%ICON_FONT%%">
${styles.map((s) => `<link rel="stylesheet" href="${assetUrl(s)}">\n`)}
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${site.url}${site.ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.ogImageAlt)}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:url" content="${canonical}">
<meta property="og:type" content="${page.ogType || 'website'}">
<meta name="twitter:card" content="summary_large_image">
${page.jsonLd ? `<script type="application/ld+json">\n${JSON.stringify(page.jsonLd, null, 2)}\n</script>` : ''}
${page.head || ''}
${scripts.map((s) => `<script src="${assetUrl(s)}" defer></script>\n`)}
</head>
<body${attrs({ class: page.bodyClass })}>
<a class="skip-link" href="#contenuto">Vai al contenuto</a>
<div class="scroll-progress" aria-hidden="true"></div>
${topBar(page.url)}
<main id="contenuto" tabindex="-1">
${content}
</main>
${siteFooter()}
</body>
</html>
`;
}
