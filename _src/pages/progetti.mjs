import { html, icon } from '../lib/html.mjs';
import { button, sectionHead, pageHero, projectCard } from '../components/ui.mjs';
import { links } from '../data/site.mjs';
import { projects } from '../data/content.mjs';

export const page = {
  output: 'progetti.html',
  title: 'App gratuite e open source | I progetti Aura',
  description: 'Aura Docs, Tasks, Calendar, Nyra AI e gli altri progetti Aura: app gratuite in italiano, open source, con un solo account. Scegli da dove iniziare.',
  sitemap: true,
};

export function render() {
  const live = projects.filter((p) => p.status === 'live');
  const soon = projects.filter((p) => p.status === 'soon');

  return html`
  ${pageHero({
    kicker: 'App e progetti',
    title: 'Tutti i progetti <span class="grad">Aura</span>',
    lead: 'Trova lo strumento che ti serve: app per documenti, attività e calendario, un assistente AI, un bot per Discord e altro ancora. Le app sono gratuite e si usano tutte con lo stesso account.',
    actions: button({ label: 'Crea il tuo account gratis', href: links.launchboard, variant: 'filled', size: 'l', icon: 'rocket_launch' }),
    shape: 'clover8',
    iconName: 'apps',
  })}

  <section class="section-tight wrap" aria-labelledby="titolo-disponibili">
    ${sectionHead({
      id: 'titolo-disponibili',
      title: 'Disponibili ora',
      lead: 'Apri una scheda per iniziare. Le app si usano dal browser, senza installare nulla.',
    })}
    <ul class="grid grid-3" role="list">
      ${live.map((p) => projectCard(p))}
    </ul>
  </section>

  <section class="section wrap" aria-labelledby="titolo-arrivo">
    ${sectionHead({
      id: 'titolo-arrivo',
      title: 'In arrivo',
      lead: 'Progetti a cui stiamo lavorando. Segui la <a href="' + links.discord + '">community su Discord</a> per sapere quando saranno pronti.',
    })}
    <ul class="grid grid-3" role="list">
      ${soon.map((p) => projectCard(p, { variant: 'outlined' }))}
    </ul>
  </section>

  <section class="section-tight wrap" aria-labelledby="titolo-idea">
    <div class="callout card card-tertiary reveal">
      ${icon('lightbulb', { filled: true })}
      <div>
        <h2 class="title-l" id="titolo-idea">Hai un'idea per una nuova app?</h2>
        <p>Aura cresce con i suggerimenti di chi la usa. Raccontaci cosa ti servirebbe sul nostro Discord o scrivi al supporto.</p>
      </div>
      <div class="callout-actions">
        ${button({ label: 'Proponi un\'idea', href: links.discord, variant: 'filled', brandIcon: 'discord' })}
        ${button({ label: 'Scrivi al supporto', href: links.support, variant: 'text' })}
      </div>
    </div>
  </section>`;
}
