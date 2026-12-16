import { html } from '../lib/html.mjs';
import { button } from '../components/ui.mjs';
import { links } from '../data/site.mjs';

export const page = {
  output: 'staffapp.html',
  title: 'Lavora con noi | Candidatura allo staff Aura',
  description: 'Vuoi entrare nel team Aura? Compila il modulo di candidatura per lo staff.',
  noindex: true,
};

export function render() {
  return html`
  <section class="message wrap" aria-labelledby="titolo-candidatura">
    <div class="message-art" aria-hidden="true">
      <span class="message-shape shape-clover4"></span>
      <span class="message-icon icon icon-filled">work</span>
    </div>
    <h1 class="headline" id="titolo-candidatura">Candidati per entrare nello staff Aura</h1>
    <p class="lead">Se hai competenze in sviluppo, design o gestione di una community e vuoi dare una mano ai progetti Aura, compila il modulo di candidatura. Il modulo si apre su Google Moduli.</p>
    <div class="actions is-center">
      ${button({ label: 'Apri il modulo di candidatura', href: links.staffForm, variant: 'filled', size: 'l', iconEnd: 'arrow_forward' })}
      ${button({ label: 'Torna allo staff', href: '/staff.html', variant: 'text', size: 'l' })}
    </div>
  </section>`;
}
