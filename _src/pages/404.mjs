import { html } from '../lib/html.mjs';
import { button } from '../components/ui.mjs';
import { links } from '../data/site.mjs';

export const page = {
  output: '404.html',
  url: '/404.html',
  title: 'Pagina non trovata | Aura',
  description: 'La pagina che cercavi non esiste o è stata spostata.',
  noindex: true,
};

export function render() {
  return html`
  <section class="message wrap" aria-labelledby="titolo-404">
    <div class="message-art" aria-hidden="true">
      <span class="message-shape shape-cookie12"></span>
      <span class="message-code">404</span>
    </div>
    <h1 class="headline" id="titolo-404">Questa pagina non esiste</h1>
    <p class="lead">Forse il link è vecchio, c'è un errore di battitura nell'indirizzo oppure la pagina è stata spostata. Nessun problema: ecco da dove ripartire.</p>
    <div class="actions is-center">
      ${button({ label: 'Torna alla home', href: '/', variant: 'filled', size: 'l', icon: 'home' })}
      ${button({ label: 'Vedi tutte le app', href: '/progetti.html', variant: 'tonal', size: 'l', icon: 'apps' })}
      ${button({ label: 'Scrivi al supporto', href: links.support, variant: 'text', size: 'l' })}
    </div>
  </section>`;
}
