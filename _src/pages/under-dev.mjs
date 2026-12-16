import { html } from '../lib/html.mjs';
import { button } from '../components/ui.mjs';
import { links } from '../data/site.mjs';

export const page = {
  output: 'under-dev.html',
  title: 'Pagina in costruzione | Aura',
  description: 'Questa pagina è ancora in costruzione.',
  noindex: true,
};

export function render() {
  return html`
  <section class="message wrap" aria-labelledby="titolo-lavori">
    <div class="message-art" aria-hidden="true">
      <span class="message-shape shape-sunny"></span>
      <span class="message-icon icon icon-filled">construction</span>
    </div>
    <h1 class="headline" id="titolo-lavori">Questa pagina è in costruzione</h1>
    <p class="lead">Ci stiamo lavorando. Torna a trovarci tra un po', oppure segui le novità sulla nostra community.</p>
    <div class="actions is-center">
      ${button({ label: 'Torna alla home', href: '/', variant: 'filled', size: 'l', icon: 'home' })}
      ${button({ label: 'Segui le novità su Discord', href: links.discord, variant: 'tonal', size: 'l', brandIcon: 'discord' })}
    </div>
  </section>`;
}
