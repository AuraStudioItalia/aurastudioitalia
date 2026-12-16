import { html, icon, brand } from '../lib/html.mjs';
import { button, sectionHead, projectCard, faq, chips, counters, marquee, testimonials } from '../components/ui.mjs';
import { site, links, socials } from '../data/site.mjs';
import { projects, partners, useCases, comparison, reviews } from '../data/content.mjs';

export const page = {
  output: 'index.html',
  title: 'Aura | App gratuite e open source, fatte in Italia',
  description: 'Documenti, attività, calendario e assistente AI in italiano: le app Aura sono gratuite, open source e si usano con un solo account. Inizia gratis.',
  styles: ['/assets/css/home.css'],
  scripts: ['/assets/js/scene.js'],
  sitemap: true,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: site.url + '/',
    logo: site.url + '/images/aura.jpg',
    sameAs: socials.map((s) => s.href),
  },
};

const questions = [
  { q: 'È davvero gratis?', a: 'Sì. Le app Aura si usano senza pagare e senza abbonamenti. I <a href="/custom-sites/index.html">siti web su misura</a> sono un servizio separato, a pagamento, con prezzo chiaro prima di iniziare.' },
  { q: 'Come si sostiene il progetto?', a: 'Con il lavoro volontario del team, le <a href="/dona.html">donazioni</a> della community e i siti web su misura. Non abbiamo investitori: rispondiamo solo a chi usa Aura.' },
  { q: 'Serve un account?', a: 'Sì, uno solo: bastano nome, email e password. Dopo aver confermato l\'email lo usi per Docs, Tasks, Calendar, Nyra e Launchboard.' },
  { q: 'Devo installare qualcosa?', a: 'No, le app si aprono dal browser, su computer, tablet e telefono. Se usi Android puoi anche scaricare <a href="' + links.store + '">Aura Store</a>.' },
  { q: 'Dove trovo le regole sui miei dati?', a: 'Nella <a href="' + links.privacyPolicy + '">Privacy Policy</a> e nel <a href="' + links.privacy + '">Centro Privacy</a>, dove trovi anche come eliminare il tuo account.' },
  { q: 'Posso contribuire al codice?', a: 'Certo. Tutto il codice è pubblico su <a href="' + links.github + '">GitHub</a> con licenze GNU AGPLv3 e GPLv3: puoi segnalare problemi, proporre modifiche o fare un fork.' },
];

export function render() {
  const featured = projects.filter((p) => p.featured);
  const launchboard = projects.find((p) => p.id === 'launchboard');

  return html`
  <section class="home-hero wrap" aria-labelledby="titolo-hero">
    <div class="home-hero-copy">
      <p class="kicker">${icon('favorite', { filled: true })}Collettivo italiano di giovani sviluppatori</p>
      <h1 class="display" id="titolo-hero">App gratuite e open source, <span class="grad">fatte in Italia</span>.</h1>
      <p class="lead">Scrivi documenti, organizza attività e appuntamenti, chiedi aiuto a un assistente AI. Tutto con un solo account, senza abbonamenti.</p>
      <div class="actions">
        ${button({ label: 'Crea il tuo account gratis', href: links.launchboard, variant: 'filled', size: 'l', icon: 'rocket_launch' })}
        ${button({ label: 'Scopri le app', href: '#app', variant: 'outlined', size: 'l' })}
      </div>
      <p class="hero-micro">${icon('verified_user', { filled: true })}Gratis, senza carta di credito: ti bastano nome, email e password.</p>
      ${chips([
        { label: 'Nessun abbonamento', icon: 'money_off' },
        { label: 'Open source', icon: 'code' },
        { label: 'Attivi dal 2022', icon: 'calendar_month' },
        { label: 'Guidato dalla community', icon: 'diversity_3' },
      ], 'Caratteristiche di Aura')}
    </div>
    <div class="hero-stage">
      <span class="hero-stage-shape shape-cookie12" aria-hidden="true"></span>
      <ul class="orbit" aria-hidden="true">
        ${featured.map((p, i) => `<li class="orbit-chip orbit-${i + 1}"><img src="${p.icon}" width="32" height="32" alt="">${p.name.replace('Aura ', '')}</li>`)}
      </ul>
      <div class="scene" id="scena" data-state="loading" role="img" aria-label="Illustrazione: una scatola di strumenti colorati esce dallo schermo di uno smartphone">
        <span class="scene-glow" aria-hidden="true"></span>
        <span class="scene-screen" aria-hidden="true"></span>
        <span class="scene-flash" aria-hidden="true"></span>
        <span class="scene-ring scene-ring-a" aria-hidden="true"></span>
        <span class="scene-ring scene-ring-b" aria-hidden="true"></span>
        <span class="scene-ring scene-ring-c" aria-hidden="true"></span>
        <div class="scene-tilt" aria-hidden="true">
          <div class="scene-rig">
            <div class="scene-drift">
              <img class="scene-img scene-phone" src="/images/phone.webp" width="1024" height="1024" alt="" decoding="async" fetchpriority="high">
              <span class="scene-spark s1"></span>
              <span class="scene-spark s2"></span>
              <span class="scene-spark s3"></span>
              <span class="scene-spark s4"></span>
            </div>
            <div class="scene-drift scene-drift-box">
              <img class="scene-img scene-box" src="/images/box.webp" width="900" height="900" alt="" decoding="async">
            </div>
          </div>
        </div>
        <span class="scene-shadow" aria-hidden="true"></span>
      </div>
    </div>
  </section>

  ${marquee(['Documenti', 'Attività', 'Calendario', 'Assistente AI', 'Un solo account', 'Open source', 'Fatto in Italia', 'Zero abbonamenti'])}

  <section class="section-tight wrap" aria-label="Aura in numeri">
    ${counters([
      { value: 2022, label: 'l\'anno in cui abbiamo iniziato', plain: true },
      { value: 8, label: 'app con un solo account' },
      { value: 100, suffix: '%', label: 'codice pubblico su GitHub' },
      { value: 0, suffix: ' €', label: 'di abbonamento, per sempre' },
    ])}
  </section>

  <section class="section wrap" id="app" aria-labelledby="titolo-app">
    ${sectionHead({
      id: 'titolo-app',
      kicker: 'Le app',
      title: 'Cosa puoi fare con Aura, da subito',
      lead: 'Le app che userai più spesso, direttamente dal browser e su qualsiasi dispositivo. Ti registri una volta e lo stesso account vale per tutte le 8 app Aura: i tuoi dati restano sincronizzati.',
    })}
    <ul class="grid grid-4" role="list">
      ${featured.map((p) => projectCard(p))}
    </ul>
    <p class="section-note reveal">${icon('apps')}<span>Vuoi vedere tutto? <a href="/progetti.html">Scopri tutte le app e i progetti Aura</a>.</span></p>
  </section>

  <section class="section wrap" id="visione" aria-labelledby="titolo-visione">
    <div class="bento">
      <div class="bento-intro card card-inverse reveal">
        <p class="kicker">La visione</p>
        <h2 class="headline" id="titolo-visione">Cos'è Aura</h2>
        <p>Siamo un collettivo di giovani sviluppatori italiani. Creiamo strumenti digitali che semplificano la vita di tutti i giorni e li pubblichiamo con il codice aperto, perché crediamo che la fiducia nasca dalla trasparenza.</p>
        <p>Lavoriamo nel tempo libero, senza investitori: la direzione la danno le persone che usano Aura e chi sceglie di contribuire.</p>
      </div>
      <article class="card card-primary principle reveal">
        <span class="principle-shape shape-cookie9" aria-hidden="true">${icon('money_off', { filled: true })}</span>
        <h3 class="title-l">Gratuito, per sempre</h3>
        <p>Le app Aura si usano senza costi e senza abbonamenti.</p>
      </article>
      <article class="card card-tertiary principle reveal">
        <span class="principle-shape shape-clover4" aria-hidden="true">${icon('code', { filled: true })}</span>
        <h3 class="title-l">Codice aperto</h3>
        <p>Il codice è pubblicato con licenze GNU libere: puoi leggerlo, migliorarlo e contribuire.</p>
      </article>
      <article class="card card-high principle reveal">
        <span class="principle-shape shape-sunny" aria-hidden="true">${icon('diversity_3', { filled: true })}</span>
        <h3 class="title-l">Costruito insieme</h3>
        <p>Novità, idee e segnalazioni passano dalla community Aura su Discord.</p>
      </article>
    </div>
  </section>

  <section class="section wrap" id="per-te" aria-labelledby="titolo-per-te">
    ${sectionHead({
      id: 'titolo-per-te',
      kicker: 'Per chi è',
      title: 'Pensata per la tua giornata',
      lead: 'Scegli cosa fai più spesso e scopri come le app Aura lavorano insieme.',
    })}
    <div class="usecases reveal" data-tabs>
      <div class="segmented" role="tablist" aria-label="Scegli un profilo">
        ${useCases.map((u, i) => `<button class="segment tab" type="button" role="tab" id="uc-tab-${u.id}" aria-controls="uc-${u.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${icon(u.icon)}<span>${u.label}</span></button>`)}
      </div>
      ${useCases.map((u, i) => html`
      <div class="usecase card card-high" role="tabpanel" id="uc-${u.id}" aria-labelledby="uc-tab-${u.id}"${i ? ' hidden' : ''}>
        <div class="usecase-copy">
          <h3 class="headline">${u.title}</h3>
          <p class="lead">${u.text}</p>
          ${button({ label: 'Inizia gratis', href: links.launchboard, variant: 'filled', icon: 'rocket_launch' })}
        </div>
        <ul class="usecase-list" role="list">
          ${u.items.map((it) => `<li><img src="${it.icon}" width="48" height="48" alt="" loading="lazy" decoding="async"><span><strong>${it.app}</strong>${it.text}</span></li>`)}
        </ul>
      </div>`)}
    </div>
  </section>

  <section class="section wrap" id="perche" aria-labelledby="titolo-perche">
    ${sectionHead({
      id: 'titolo-perche',
      kicker: 'Perché Aura',
      title: 'Tutto quello che ti serve, niente di quello che non ti serve',
      lead: 'Molti strumenti online chiedono un abbonamento, un account diverso per ogni servizio e codice che nessuno può controllare. Noi abbiamo scelto un\'altra strada.',
      center: true,
    })}
    <div class="compare card card-filled reveal">
      <table>
        <caption class="visually-hidden">Confronto tra Aura e molte app in abbonamento</caption>
        <thead><tr><th scope="col"><span class="visually-hidden">Caratteristica</span></th><th scope="col" class="compare-aura">Aura</th><th scope="col">Molte app in abbonamento</th></tr></thead>
        <tbody>
          ${comparison.map((r) => `<tr><th scope="row">${r.label}</th><td class="compare-aura">${icon('check_circle', { filled: true })}${r.aura}</td><td>${icon('cancel')}${r.others}</td></tr>`)}
        </tbody>
      </table>
    </div>
  </section>

  <section class="section wrap" id="inizia" aria-labelledby="titolo-inizia">
    ${sectionHead({ id: 'titolo-inizia', kicker: 'Come iniziare', title: 'Tre passi per entrare in Aura', center: true })}
    <ol class="steps" role="list">
      <li class="step card card-outlined reveal">
        <span class="step-num shape-cookie6" aria-hidden="true">1</span>
        <h3 class="title-l">Crea il tuo account</h3>
        <p>Registrati gratis con nome, email e password, conferma l'email e trovi tutte le app in un unico posto.</p>
        ${button({ label: 'Vai al Launchboard', href: launchboard.href, variant: 'text', iconEnd: 'arrow_forward' })}
      </li>
      <li class="step card card-outlined reveal">
        <span class="step-num shape-cookie6" aria-hidden="true">2</span>
        <h3 class="title-l">Prova Nyra AI</h3>
        <p>Fai una domanda in italiano e scopri come l'assistente può aiutarti con testi, idee e dubbi.</p>
        ${button({ label: 'Apri Nyra', href: links.nyra, variant: 'text', iconEnd: 'arrow_forward' })}
      </li>
      <li class="step card card-outlined reveal">
        <span class="step-num shape-cookie6" aria-hidden="true">3</span>
        <h3 class="title-l">Unisciti alla community</h3>
        <p>Entra su Discord per seguire le novità, proporre idee e conoscere chi costruisce Aura.</p>
        ${button({ label: 'Entra su Discord', href: links.discord, variant: 'text', iconEnd: 'arrow_forward' })}
      </li>
    </ol>
  </section>

  <section class="section wrap" id="community" aria-labelledby="titolo-community">
    <div class="panel card card-high reveal">
      <div class="panel-copy">
        <p class="kicker">Community e open source</p>
        <h2 class="headline" id="titolo-community">Aura è fatta di persone</h2>
        <p class="lead">Aura è costruita da ragazzi italiani, nel tempo libero e senza investitori.</p>
        <p>Il codice dell'intero ecosistema è rilasciato con licenze GNU AGPLv3 e GPLv3. Se modifichi e distribuisci il nostro software, condividi i tuoi miglioramenti con la stessa libertà: così Aura resta libera per tutti.</p>
        <div class="actions">
          ${button({ label: 'Community su Discord', href: links.discord, variant: 'filled', brandIcon: 'discord' })}
          ${button({ label: 'Canale WhatsApp', href: links.whatsappChannel, variant: 'tonal', brandIcon: 'whatsapp' })}
          ${button({ label: 'Lavora con noi', href: '/staffapp.html', variant: 'outlined', icon: 'work' })}
        </div>
      </div>
      <div class="panel-side">
        <dl class="stats">
          <div class="stat"><dt>Codice pubblico</dt><dd>100%</dd></div>
          <div class="stat"><dt>Licenze</dt><dd>GNU</dd></div>
          <div class="stat"><dt>Contributi</dt><dd>Aperti</dd></div>
        </dl>
        <a class="repo-card card-link" href="${links.github}">
          ${brand('github', 32)}
          <span><strong>AuraStudioItalia su GitHub</strong><span>Leggi il codice, apri una segnalazione o proponi una modifica</span></span>
          ${icon('arrow_outward')}
        </a>
      </div>
    </div>
  </section>

  <section class="section wrap" id="fiducia" aria-labelledby="titolo-fiducia">
    ${sectionHead({ id: 'titolo-fiducia', kicker: 'Fiducia', title: 'Trasparenza e continuità', lead: 'Un progetto piccolo e autentico, che mostra come lavora e chi c\'è dietro.', center: true })}
    <ul class="grid grid-4" role="list">
      <li class="card card-filled trust reveal">
        ${icon('verified', { filled: true })}
        <h3 class="title-m">Codice verificabile</h3>
        <p>Tutto il codice è pubblico su GitHub: puoi controllare cosa fanno le app che usi.</p>
      </li>
      <li class="card card-filled trust reveal">
        ${icon('volunteer_activism', { filled: true })}
        <h3 class="title-m">Nessun investitore</h3>
        <p>Aura vive grazie al lavoro del team e al sostegno volontario della community.</p>
      </li>
      <li class="card card-filled trust reveal">
        ${icon('groups', { filled: true })}
        <h3 class="title-m">Persone reali</h3>
        <p>Conosci <a href="/staff.html">lo staff</a> e ripercorri <a href="/timeline.html">la nostra storia</a>: siamo volontari da diverse parti d'Italia.</p>
      </li>
      <li class="card card-filled trust reveal">
        ${icon('shield_person', { filled: true })}
        <h3 class="title-m">Dati e regole chiare</h3>
        <p>Leggi il <a href="${links.privacy}">Centro Privacy</a>, i <a href="${links.tos}">Termini di Servizio</a> e la <a href="${links.privacyPolicy}">Privacy Policy</a>.</p>
      </li>
    </ul>
    <div class="partners reveal">
      <h3 class="title-s">Partner di fiducia</h3>
      <ul role="list" class="partner-list">
        ${partners.map((p) => `<li><a class="partner card-link" href="${p.href}"><img src="${p.logo}" alt="${p.name}" height="40" loading="lazy" decoding="async"></a></li>`)}
      </ul>
    </div>
  </section>

  ${testimonials(reviews)}

  <section class="section wrap" id="domande" aria-labelledby="titolo-domande">
    <div class="split split-top">
      ${sectionHead({
        id: 'titolo-domande',
        kicker: 'Domande frequenti',
        title: 'Prima di iniziare',
        lead: 'Le domande più comuni, con risposte dirette. Non trovi la tua? <a href="' + links.support + '">Scrivi al supporto</a>: ti rispondiamo noi.',
      })}
      ${faq(questions)}
    </div>
  </section>

  <section class="section wrap" aria-labelledby="titolo-finale">
    <div class="finale reveal">
      <span class="finale-shape shape-burst" aria-hidden="true"></span>
      <h2 class="headline" id="titolo-finale">Provala oggi, è gratis</h2>
      <p class="lead">Crea un account e apri la tua prima app. Se ti piace, il modo migliore per aiutarci è parlarne a un amico.</p>
      <div class="actions is-center">
        ${button({ label: 'Crea il tuo account gratis', href: links.launchboard, variant: 'inverse', size: 'l', icon: 'rocket_launch' })}
        ${button({ label: 'Consiglia Aura su WhatsApp', href: 'https://wa.me/?text=Ti%20consiglio%20Aura%3A%20documenti%2C%20attivit%C3%A0%2C%20calendario%20e%20AI%2C%20gratis%20e%20open%20source%2C%20fatti%20in%20Italia.%20https%3A%2F%2Faurastudioitalia.it%2F%3Futm_source%3Dwhatsapp%26utm_medium%3Dreferral%26utm_campaign%3Dinvita', variant: 'outlined', size: 'l', brandIcon: 'whatsapp', cls: 'btn-on-primary' })}
      </div>
      <p class="finale-note">Vuoi sostenerci? Le <a href="/dona.html">donazioni</a> pagano server e sviluppo.</p>
    </div>
  </section>`;
}
