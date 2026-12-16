import { html, icon } from '../../lib/html.mjs';
import { pageHero, sectionHead } from '../../components/ui.mjs';
import { site, links } from '../../data/site.mjs';

export const page = {
  output: 'extras/rules.html',
  url: '/extras/rules.html',
  title: 'Regolamento di AuraVerse | Aura',
  description: 'Le regole della community AuraVerse: cosa è vietato, cosa è benvenuto, privacy, sanzioni e come chiedere aiuto.',
  sitemap: true,
};

function rule({ tone, iconName, title, tag, body }) {
  return html`
    <article class="card rule rule-${tone} reveal">
      <div class="rule-head">
        <span class="rule-icon" aria-hidden="true">${icon(iconName, { filled: true })}</span>
        <h3 class="title-l">${title}</h3>
        <p class="chip rule-tag">${tag}</p>
      </div>
      ${body}
    </article>`;
}

const law = (text) => `<p class="law">${icon('balance')}<span>${text}</span></p>`;

export function render() {
  return html`
  ${pageHero({
    kicker: 'AuraVerse',
    title: 'Il regolamento della <span class="grad">community</span>',
    lead: 'Benvenuto su AuraVerse, il social ufficiale di Aura Studio Italia. Non siamo una community tossica: abbiamo poche regole semplici, che valgono per tutti. Anche per te.',
    shape: 'cookie6',
    iconName: 'gavel',
  })}

  <div class="wrap rules">
    <section class="section-tight" aria-labelledby="titolo-divieti">
      ${sectionHead({ id: 'titolo-divieti', title: 'Cosa non è permesso' })}
      <div class="rules-list">
        ${rule({ tone: 'error', iconName: 'block', title: 'Niente bestemmie', tag: 'Vietato', body: `
          <p>Viste le violazioni frequenti, è la prima regola. È vietato <a href="https://it.wikipedia.org/wiki/Bestemmia">bestemmiare</a>, cioè insultare la divinità di qualsiasi religione in qualunque modo, anche solo accostandola a qualcosa o a qualcuno senza senso.</p>` })}
        ${rule({ tone: 'error', iconName: 'campaign', title: 'Niente spam né pubblicità', tag: 'Vietato', body: `
          <p>È vietato fare <strong>spam</strong>, cioè pubblicare post a ripetizione senza un motivo valido.</p>
          <p>È vietato <strong>promuovere o pubblicizzare</strong> altre persone, prodotti o servizi di propria iniziativa, soprattutto se si è pagati per farlo, salvo autorizzazione di Aura.</p>
          ${law('<strong>Art. 2598 c.c.</strong>: atti di concorrenza sleale.')}` })}
        ${rule({ tone: 'error', iconName: 'visibility_off', title: 'Niente contenuti sensibili o illegali', tag: 'Vietato', body: `
          <ul class="bullet-list">
            <li>Discussioni su religione o politica con intenti divisivi o discriminatori</li>
            <li>Contenuti NSFW di qualsiasi tipo</li>
            <li>Contenuti razzisti o discriminatori</li>
            <li>Contenuti che violano le leggi italiane o del tuo Paese di residenza</li>
          </ul>` })}
      </div>
    </section>

    <section class="section-tight" aria-labelledby="titolo-obblighi">
      ${sectionHead({ id: 'titolo-obblighi', title: 'Cosa è obbligatorio' })}
      <div class="rules-list">
        ${rule({ tone: 'primary', iconName: 'handshake', title: 'Rispetto per tutti', tag: 'Obbligatorio', body: `
          <p>Ogni membro conta quanto gli altri e merita il massimo rispetto. Non lo diciamo solo noi, ma anche la Costituzione:</p>
          <blockquote class="quote">
            <p>«Tutti i cittadini hanno pari dignità sociale e sono eguali davanti alla legge, senza distinzione di sesso, di razza, di lingua, di religione, di opinioni politiche, di condizioni personali e sociali.»</p>
            <footer>Art. 3, comma 1, della Costituzione italiana</footer>
          </blockquote>
          <ul class="bullet-list">
            <li>Nessuna offesa, di nessun tipo e in nessun modo</li>
            <li>Non parlare male degli altri, non insultarli e non paragonarli ad animali o simili</li>
            <li>Rispetta anche chi non è presente e non può difendersi</li>
          </ul>
          ${law('<strong>Art. 595 c.p.</strong>: chiunque, comunicando con più persone, offende l\'altrui reputazione è punito con la reclusione fino a un anno o con la multa fino a 1.032 euro.')}` })}
        ${rule({ tone: 'primary', iconName: 'lock', title: 'Rispetto della privacy', tag: 'Obbligatorio', body: `
          <p>Ogni membro è tenuto a rispettare la persona e la privacy degli altri.</p>
          ${law('<strong>Art. 595 c.p.</strong>, diffamazione. <a href="https://www.laleggepertutti.it/codice-penale/art-595-codice-penale-diffamazione">Leggi su laleggepertutti.it</a>')}
          ${law('<strong>GDPR</strong>: sanzioni fino a 10 milioni di euro o, per le violazioni più gravi, fino a 20 milioni di euro. Chi subisce un danno può chiedere il risarcimento dei danni materiali e immateriali. <a href="https://www.garanteprivacy.it/documents/10160/0/Regolamento+UE+2016+679.+Arricchito+con+riferimenti+ai+Considerando+Aggiornato+alle+rettifiche+pubblicate+sulla+Gazzetta+Ufficiale++dell%27Unione+europea+127+del+23+maggio+2018.pdf/1bd9bde0-d074-4ca8-b37d-82a3478fd5d3?version=1.9&amp;download=true">Testo del Regolamento (PDF, Garante Privacy)</a>')}` })}
      </div>
    </section>

    <section class="section-tight" aria-labelledby="titolo-consentito">
      ${sectionHead({ id: 'titolo-consentito', title: 'Cosa è benvenuto' })}
      <div class="card card-filled rule rule-success reveal">
        <p>Tutti i contenuti adatti a ogni pubblico sono benvenuti. Qualche idea:</p>
        <ul class="chips allowed" aria-label="Argomenti benvenuti">
          ${['Complimenti di ogni tipo', 'Tecnologia e innovazione', 'Natura e scienze', 'Cibo e cucina', 'Culture e tradizioni', 'Servizi Aura', 'Discussioni libere nel rispetto delle regole']
            .map((t) => `<li class="chip chip-success">${icon('check')}${t}</li>`)}
        </ul>
      </div>
    </section>

    <section class="section-tight" aria-labelledby="titolo-sanzioni">
      ${sectionHead({ id: 'titolo-sanzioni', title: 'Cosa succede se non rispetti le regole', lead: 'Le sanzioni sono progressive e dipendono dalla gravità della violazione.' })}
      <ol class="sanctions" role="list">
        <li class="card card-filled reveal"><span class="sanction-step">1</span>${icon('warning')}<strong>Avvertimento</strong></li>
        <li class="card card-filled reveal"><span class="sanction-step">2</span>${icon('timer_off')}<strong>Sospensione</strong></li>
        <li class="card card-filled reveal"><span class="sanction-step">3</span>${icon('block')}<strong>Ban</strong></li>
      </ol>
    </section>

    <section class="section-tight" aria-labelledby="titolo-aiuto">
      ${sectionHead({ id: 'titolo-aiuto', title: 'Domande o segnalazioni?', lead: 'Per qualsiasi dubbio o per segnalare un comportamento scorretto, contatta lo staff.' })}
      <ul class="grid grid-3" role="list">
        <li><a class="card card-high contact card-link" href="${links.support}">${icon('support_agent')}<strong>Assistenza web</strong><span>support.aurastudioitalia.it</span></a></li>
        <li><a class="card card-high contact card-link" href="${links.discord}">${icon('forum')}<strong>Discord</strong><span>Scrivi allo staff sul server</span></a></li>
        <li><a class="card card-high contact card-link" href="mailto:${site.email}">${icon('mail')}<strong>Email</strong><span>${site.email}</span></a></li>
      </ul>
      <p class="card card-outlined emergency reveal">${icon('emergency', { filled: true })}<span>Per le emergenze contatta subito i servizi di emergenza: <strong>112</strong> in Italia, oppure il numero del tuo Paese (<a href="https://en.wikipedia.org/wiki/List_of_emergency_telephone_numbers">elenco dei numeri di emergenza</a>). Per emergenze legate alla community puoi contattare direttamente owner e amministratori.</span></p>
      <p class="rules-credit">Grazie per far parte di Aura. Regolamento scritto da Antonio Lunardi (moderazione e supporto).</p>
    </section>
  </div>`;
}
