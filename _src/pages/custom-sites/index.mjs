import { html, esc, icon } from '../../lib/html.mjs';
import { button, sectionHead, pageHero, faq, chips } from '../../components/ui.mjs';
import { site } from '../../data/site.mjs';
import { planGroups } from '../../data/content.mjs';

export const page = {
  output: 'custom-sites/index.html',
  url: '/custom-sites/index.html',
  title: 'Creazione siti web da 20 € | Aura Studio Italia',
  description: 'Siti web per attività, portfolio ed eventi da 20 € a 100 €, pagamento unico a progetto. Design responsive e 14 giorni di assistenza inclusi.',
  sitemap: true,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Creazione siti web',
    serviceType: 'Realizzazione siti web',
    areaServed: 'IT',
    provider: { '@type': 'Organization', name: site.name, url: site.url + '/' },
    offers: { '@type': 'AggregateOffer', priceCurrency: 'EUR', lowPrice: '20', highPrice: '100', offerCount: '6' },
  },
};

const quote = `mailto:${site.email}?subject=Preventivo%20sito%20web&body=Ciao%20Aura%2C%0A%0Avorrei%20un%20sito%20per%3A%20%0APagine%20che%20mi%20servono%3A%20%0AEntro%20quando%3A%20%0ABudget%3A%20%0A`;

const steps = [
  { icon: 'chat', title: 'Ci racconti il progetto', text: 'Ci dici a cosa ti serve il sito, che pagine vuoi e che stile ti piace. Capiamo insieme la direzione giusta.' },
  { icon: 'request_quote', title: 'Prezzo e tempi chiari', text: 'Ti confermiamo il piano, il prezzo finale e quando sarà pronto. Nessuna sorpresa dopo.' },
  { icon: 'code', title: 'Costruiamo il sito', text: 'Scriviamo codice pulito, veloce e ottimizzato per i motori di ricerca, che funziona bene anche da telefono.' },
  { icon: 'rocket_launch', title: 'Lo mettiamo online', text: 'Ti consegniamo il sito pronto e pubblicato. Per 14 giorni sistemiamo gratis piccoli errori e testi.' },
];

const questions = [
  { q: 'Il dominio è incluso?', a: 'Il dominio personalizzato (per esempio nomesito.it) non è incluso nel prezzo. Configuriamo però gratis il collegamento a un progetto Netlify dedicato, che poi trasferiamo a te.' },
  { q: 'Cosa succede dopo la consegna?', a: 'Ogni piano include 14 giorni di assistenza gratuita per piccole correzioni e modifiche ai testi.' },
  { q: 'Potete creare siti con pagamenti online o un server dedicato?', a: 'In parte. Realizziamo siti con Firebase e librerie diffuse; per esigenze più complesse <a href="' + quote + '">scrivici</a> e valutiamo insieme il progetto.' },
  { q: 'Devo creare un account per chiedere un preventivo?', a: 'No. Per un preventivo basta una email. L\'account Aura serve solo per confermare un ordine online.' },
];

function planCard(plan) {
  return html`
    <li class="card ${plan.recommended ? 'card-primary is-recommended' : 'card-filled'} plan reveal">
      ${plan.recommended ? `<p class="chip chip-primary plan-badge">${icon('star', { filled: true })}Consigliato</p>` : ''}
      <span class="plan-icon shape-cookie9" aria-hidden="true">${icon(plan.icon, { filled: true })}</span>
      <h3 class="title-l">${esc(plan.name)}</h3>
      <p class="plan-subtitle">${esc(plan.subtitle)}</p>
      <p class="plan-price"><span class="plan-amount">${plan.price} €</span> <span class="plan-unit">a progetto</span></p>
      <hr class="divider">
      <ul class="plan-features" role="list" aria-label="Cosa include ${esc(plan.name)}">
        ${plan.features.map((f) => `<li>${icon('check')}${esc(f)}</li>`)}
      </ul>
      ${button({ label: `Scegli ${plan.name}`, href: '/custom-sites/login.html', variant: plan.recommended ? 'filled' : 'tonal', cls: 'plan-cta', extra: { 'data-piano': plan.name } })}
    </li>`;
}

export function render() {
  return html`
  ${pageHero({
    kicker: 'Sviluppo web su misura',
    title: 'Il tuo sito web, <span class="grad">da 20 €</span>',
    lead: 'Per la tua attività, il tuo portfolio o un evento. Paghi una volta sola, conosci il prezzo prima di iniziare e hai 14 giorni di assistenza inclusi.',
    actions: button({ label: 'Vedi i prezzi', href: '#piani', variant: 'filled', size: 'l', icon: 'sell' }) + button({ label: 'Chiedi un preventivo gratis', href: quote, variant: 'outlined', size: 'l', icon: 'mail' })
      + chips([
        { label: 'Pagamento unico', icon: 'payments' },
        { label: 'Prezzo chiaro prima di iniziare', icon: 'request_quote' },
        { label: '14 giorni di assistenza', icon: 'support_agent' },
        { label: 'Responsive su ogni schermo', icon: 'devices' },
      ], 'Cosa ottieni sempre'),
    shape: 'burst',
    iconName: 'language',
  })}

  <section class="section-tight wrap" aria-labelledby="titolo-per-chi">
    ${sectionHead({ id: 'titolo-per-chi', kicker: 'Per chi è', title: 'Un sito su misura per quello che fai' })}
    <ul class="grid grid-3" role="list">
      <li class="card card-primary audience reveal">
        <span class="audience-shape shape-cookie9" aria-hidden="true">${icon('storefront', { filled: true })}</span>
        <h3 class="title-l">La tua attività</h3>
        <p>Fatti trovare online da chi cerca i tuoi servizi: chi sei, cosa offri, orari e contatti in un sito chiaro e veloce.</p>
      </li>
      <li class="card card-tertiary audience reveal">
        <span class="audience-shape shape-clover4" aria-hidden="true">${icon('palette', { filled: true })}</span>
        <h3 class="title-l">Il tuo portfolio</h3>
        <p>Mostra i tuoi lavori con un sito che ti rappresenta, da condividere con clienti, scuole o aziende.</p>
      </li>
      <li class="card card-high audience reveal">
        <span class="audience-shape shape-sunny" aria-hidden="true">${icon('celebration', { filled: true })}</span>
        <h3 class="title-l">Il tuo evento</h3>
        <p>Programma, luogo e informazioni utili in una pagina sola, facile da aprire anche dal telefono.</p>
      </li>
    </ul>
  </section>

  <section class="section-tight wrap" id="piani" aria-labelledby="titolo-piani">
    ${sectionHead({ id: 'titolo-piani', title: 'Piani e prezzi', lead: 'Prezzi a progetto, con pagamento unico: sai quanto spendi prima di iniziare. Il dominio personalizzato è a parte.' })}
    ${planGroups.map((g) => html`
    <section class="plan-group" aria-labelledby="gruppo-${g.id}">
      <div class="plan-group-head reveal">
        <h3 class="title-l" id="gruppo-${g.id}">${g.title}</h3>
        <p><strong>${g.kicker}.</strong> ${g.text}</p>
      </div>
      <ul class="grid grid-3 plans" role="list">
        ${g.plans.map(planCard)}
      </ul>
    </section>`)}
  </section>

  <section class="section wrap" aria-labelledby="titolo-metodo">
    ${sectionHead({ id: 'titolo-metodo', kicker: 'Come lavoriamo', title: 'Dall\'idea al sito online in 4 passi' })}
    <ol class="grid grid-4 process" role="list">
      ${steps.map((s, i) => html`
      <li class="card card-outlined process-step reveal">
        <span class="process-num">Passo ${i + 1}</span>
        ${icon(s.icon, { cls: 'card-icon' })}
        <h3 class="title-m">${s.title}</h3>
        <p>${s.text}</p>
      </li>`)}
    </ol>
  </section>

  <section class="section-tight wrap" aria-labelledby="titolo-faq">
    <div class="split split-top">
      ${sectionHead({ id: 'titolo-faq', kicker: 'Hai dubbi?', title: 'Domande frequenti' })}
      ${faq(questions)}
    </div>
  </section>

  <section class="section wrap" aria-labelledby="titolo-cta">
    <div class="callout card card-tertiary reveal">
      ${icon('help', { filled: true })}
      <div>
        <h2 class="title-l" id="titolo-cta">Non sai quale piano scegliere?</h2>
        <p>Raccontaci cosa ti serve e ti consigliamo noi quello giusto. Per chiedere un preventivo non serve un account.</p>
      </div>
      <div class="callout-actions">
        ${button({ label: 'Chiedi un preventivo', href: quote, variant: 'filled', icon: 'mail' })}
      </div>
    </div>
  </section>`;
}
