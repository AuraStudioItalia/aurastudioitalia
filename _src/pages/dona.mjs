import { html, icon, brand } from '../lib/html.mjs';
import { button, sectionHead, pageHero } from '../components/ui.mjs';
import { links } from '../data/site.mjs';

const BTC = 'bc1qmc6tcq4n0hmlqklc5p0kgwjm09q9wqhq0fqjtj';

export const page = {
  output: 'dona.html',
  title: 'Sostieni Aura | Dona con Ko-fi o Bitcoin',
  description: 'Aura è gratuita e senza investitori. Con una donazione su Ko-fi o in Bitcoin aiuti a pagare server e sviluppo dei nostri progetti open source.',
  sitemap: true,
};

export function render() {
  return html`
  ${pageHero({
    kicker: 'Sostieni il progetto',
    title: 'Aiutaci a tenere <span class="grad">Aura</span> gratuita',
    lead: 'Le app Aura non hanno abbonamenti né investitori. Ogni donazione va direttamente ai server, allo sviluppo di nuovi strumenti e alla crescita della community. Grazie per credere in noi e nell\'open source.',
    actions: button({ label: 'Scegli come donare', href: '#modi', variant: 'filled', size: 'l', icon: 'favorite' }),
    shape: 'clover4',
    iconName: 'favorite',
  })}

  <section class="section-tight wrap" id="modi" aria-labelledby="titolo-modi">
    ${sectionHead({ id: 'titolo-modi', title: 'Come donare', lead: 'Scegli il metodo che preferisci. Qualsiasi importo è benvenuto, anche il prezzo di un caffè.' })}
    <div class="grid grid-2">
      <article class="card card-primary donate reveal">
        <span class="donate-icon">${brand('kofi', 36)}</span>
        <h3 class="title-l">Dona con Ko-fi</h3>
        <p>Il metodo più semplice: paghi con carta o PayPal e scegli tu l'importo. Anche un caffè fa la differenza.</p>
        <div class="donate-actions">
          ${button({ label: 'Vai su Ko-fi', href: links.kofi, variant: 'filled', size: 'l', icon: 'favorite' })}
        </div>
      </article>
      <article class="card card-high donate reveal">
        <span class="donate-icon donate-icon-btc">${brand('bitcoin', 36)}</span>
        <h3 class="title-l">Dona in Bitcoin</h3>
        <p>Per chi preferisce una donazione decentralizzata. Invia BTC a questo indirizzo dal tuo portafoglio:</p>
        <p class="btc-label" id="btc-label">Indirizzo Bitcoin</p>
        <code class="btc-address" aria-labelledby="btc-label">${BTC}</code>
        <div class="donate-actions">
          ${button({ label: 'Copia l\'indirizzo', variant: 'tonal', size: 'l', icon: 'content_copy', extra: { 'data-copy': BTC, 'data-status': 'btc-status' } })}
        </div>
        <p class="visually-hidden" id="btc-status" role="status" aria-live="polite"></p>
      </article>
    </div>
  </section>

  <section class="section wrap" aria-labelledby="titolo-dove">
    ${sectionHead({ id: 'titolo-dove', kicker: 'Trasparenza', title: 'Dove va la tua donazione', lead: 'Aura non ha investitori: le donazioni coprono i costi che il lavoro volontario non può pagare.', center: true })}
    <ul class="grid grid-3" role="list">
      <li class="card card-primary audience reveal">
        <span class="audience-shape shape-cookie9" aria-hidden="true">${icon('dns', { filled: true })}</span>
        <h3 class="title-l">Server</h3>
        <p>Tengono accese le app che usi ogni giorno e i tuoi dati al sicuro nel cloud.</p>
      </li>
      <li class="card card-tertiary audience reveal">
        <span class="audience-shape shape-clover4" aria-hidden="true">${icon('construction', { filled: true })}</span>
        <h3 class="title-l">Nuovi strumenti</h3>
        <p>Ci permettono di sviluppare nuove app e migliorare quelle che esistono già.</p>
      </li>
      <li class="card card-high audience reveal">
        <span class="audience-shape shape-sunny" aria-hidden="true">${icon('diversity_3', { filled: true })}</span>
        <h3 class="title-l">Community</h3>
        <p>Aiutano a far crescere la community e le iniziative che organizziamo insieme.</p>
      </li>
    </ul>
  </section>

  <section class="section wrap" aria-labelledby="titolo-altri-modi">
    ${sectionHead({ id: 'titolo-altri-modi', title: 'Altri modi per aiutarci', lead: 'Non serve per forza donare: anche il tuo tempo fa la differenza.' })}
    <ul class="grid grid-3" role="list">
      <li class="card card-filled reveal">
        ${icon('share', { cls: 'card-icon' })}
        <h3 class="title-m">Parla di Aura</h3>
        <p>Consiglia le app a un amico o a un collega. Il passaparola è il modo in cui cresciamo.</p>
      </li>
      <li class="card card-filled reveal">
        ${icon('code', { cls: 'card-icon' })}
        <h3 class="title-m">Contribuisci al codice</h3>
        <p>Segnala un problema o proponi una modifica su <a href="${links.github}">GitHub</a>.</p>
      </li>
      <li class="card card-filled reveal">
        ${icon('forum', { cls: 'card-icon' })}
        <h3 class="title-m">Dai il tuo parere</h3>
        <p>Entra nella <a href="${links.discord}">community su Discord</a> e raccontaci cosa migliorare.</p>
      </li>
    </ul>
  </section>`;
}
