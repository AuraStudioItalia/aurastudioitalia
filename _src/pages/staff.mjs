import { html, icon } from '../lib/html.mjs';
import { button, sectionHead, pageHero, staffGrid } from '../components/ui.mjs';
import { site } from '../data/site.mjs';
import { staff } from '../data/content.mjs';

export const page = {
  output: 'staff.html',
  title: 'Il team Aura | Staff e collaborazioni',
  description: 'Conosci le persone che costruiscono Aura e scopri come collaborare con noi: partnership, contenuti sponsorizzati e candidature per entrare nel team.',
  sitemap: true,
};

const mail = `mailto:${site.email}?subject=Proposta%20di%20collaborazione%20con%20Aura&body=Ciao%20Aura%2C%0A%0Avorrei%20proporre%20una%20collaborazione.%0A%0A`;

export function render() {
  return html`
  ${pageHero({
    kicker: 'Chi siamo',
    title: 'Le persone che costruiscono <span class="grad">Aura</span>',
    lead: 'Siamo un gruppo di volontari da diverse parti d\'Italia, con competenze in sviluppo, design, coordinamento e community. Ci dividiamo il lavoro sui progetti dell\'ecosistema Aura nel tempo libero.',
    shape: 'cookie12',
    iconName: 'groups',
  })}

  <section class="section-tight wrap" aria-labelledby="titolo-team">
    ${sectionHead({ id: 'titolo-team', title: 'Il team', lead: 'Chi fa cosa, oggi.' })}
    ${staffGrid(staff)}
  </section>

  <section class="section wrap" aria-labelledby="titolo-collabora">
    <div class="panel-2 card card-high reveal">
      <div>
        <p class="kicker">Collaborazioni</p>
        <h2 class="headline" id="titolo-collabora">Porta il tuo brand nella community Aura</h2>
        <p class="lead">Valutiamo collaborazioni coerenti con i nostri progetti e con chi ci segue. Raccontaci il tuo obiettivo: definiremo insieme formato, canali e risultati da misurare.</p>
        <ul class="check-list" role="list">
          <li>${icon('campaign')}Contenuti sponsorizzati</li>
          <li>${icon('handshake')}Partnership di progetto</li>
          <li>${icon('diversity_3')}Iniziative per la community</li>
        </ul>
      </div>
      <div class="panel-2-actions">
        ${button({ label: 'Scrivici una email', href: mail, variant: 'filled', size: 'l', icon: 'mail' })}
        <p class="field-hint">Si apre il tuo programma di posta con un messaggio già impostato per ${site.email}.</p>
      </div>
    </div>
  </section>

  <section class="section-tight wrap" aria-labelledby="titolo-unisciti">
    <div class="callout card card-primary reveal">
      ${icon('waving_hand', { filled: true })}
      <div>
        <h2 class="title-l" id="titolo-unisciti">Vuoi entrare nel team?</h2>
        <p>Se te la cavi con sviluppo, design o gestione di una community e vuoi dare una mano ai progetti Aura, mandaci la tua candidatura: bastano pochi minuti.</p>
      </div>
      <div class="callout-actions">
        ${button({ label: 'Invia la candidatura', href: '/staffapp.html', variant: 'filled', iconEnd: 'arrow_forward' })}
      </div>
    </div>
  </section>`;
}
