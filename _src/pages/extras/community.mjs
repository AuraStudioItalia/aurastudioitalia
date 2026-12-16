import { html, icon } from '../../lib/html.mjs';
import { button, pageHero } from '../../components/ui.mjs';
import { links } from '../../data/site.mjs';

export const page = {
  output: 'extras/community.html',
  url: '/extras/community.html',
  title: 'Aura Community ha chiuso | Aura',
  description: 'Aura Community ha chiuso il 31 gennaio 2026. Il suo successore, AuraVerse, è in sviluppo: ecco dove trovarci nel frattempo.',
  noindex: true,
};

export function render() {
  return html`
  ${pageHero({
    kicker: 'Aura Community',
    title: 'Aura Community ha chiuso',
    lead: 'Il 31 gennaio 2026 Aura Community ha chiuso le porte. Grazie a tutte le persone che l\'hanno resa uno spazio sicuro e attivo. Il suo successore, AuraVerse, è in sviluppo.',
    actions: button({ label: 'Scopri AuraVerse', href: links.verse, variant: 'filled', size: 'l', iconEnd: 'arrow_forward' }) + button({ label: 'Leggi il regolamento', href: '/extras/rules.html', variant: 'tonal', size: 'l', icon: 'gavel' }),
    shape: 'cookie9',
    iconName: 'forum',
  })}

  <section class="section-tight wrap" aria-labelledby="titolo-dove">
    <div class="callout card card-high reveal">
      ${icon('diversity_3', { filled: true })}
      <div>
        <h2 class="title-l" id="titolo-dove">Dove trovarci nel frattempo</h2>
        <p>Le novità, le idee e le chiacchiere con lo staff continuano sul nostro server Discord e sul canale WhatsApp.</p>
      </div>
      <div class="callout-actions">
        ${button({ label: 'Entra su Discord', href: links.discord, variant: 'filled', brandIcon: 'discord' })}
        ${button({ label: 'Canale WhatsApp', href: links.whatsappChannel, variant: 'tonal', brandIcon: 'whatsapp' })}
      </div>
    </div>
  </section>`;
}
