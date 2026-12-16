import { html, esc } from '../../lib/html.mjs';
import { button } from '../../components/ui.mjs';
import { planGroups } from '../../data/content.mjs';
import { firebaseCsp, firebaseScripts } from '../../data/firebase.mjs';

export const page = {
  output: 'custom-sites/buy.html',
  url: '/custom-sites/buy.html',
  title: 'Completa l\'ordine del tuo sito web | Aura',
  description: 'Scegli il piano, applica un codice sconto e conferma l\'ordine del tuo sito web Aura.',
  noindex: true,
  csp: firebaseCsp,
  scripts: [...firebaseScripts, '/assets/js/firebase-init.js', '/assets/js/buy.js'],
};

export function render() {
  return html`
  <section class="order wrap" aria-labelledby="order-title">
    <div class="order-head">
      ${button({ label: 'Torna ai piani', href: '/custom-sites/index.html', variant: 'text', icon: 'arrow_back', size: 's' })}
      <h1 class="headline" id="order-title">Completa il tuo ordine</h1>
      <p class="order-progress-label" id="order-progress-label" aria-live="polite">Passo 1 di 4: scegli il piano</p>
      <div class="progress" role="progressbar" aria-labelledby="order-progress-label" aria-valuemin="1" aria-valuemax="4" aria-valuenow="1">
        <div class="progress-bar" id="order-progress"></div>
      </div>
    </div>

    <div class="order-card card card-high">
      <!-- Passo 1: piano -->
      <div class="order-step" id="step1" data-label="scegli il piano">
        <h2 class="title-l" tabindex="-1">Scegli il piano</h2>
        <p class="order-desc">Seleziona la soluzione più adatta a te. Puoi confrontare i piani nella <a href="/custom-sites/index.html#piani">pagina dei prezzi</a>.</p>
        <div class="field">
          <label class="field-label" for="plan">Piano</label>
          <select class="field-input" id="plan" required aria-describedby="plan-error">
            <option value="" disabled selected>Seleziona un piano</option>
            ${planGroups.map((g) => html`
            <optgroup label="${esc(g.title)}">
              ${g.plans.map((p) => `<option value="${esc(p.name)}" data-price="${p.price}">${esc(p.name)}, ${p.price} €</option>`)}
            </optgroup>`)}
          </select>
          <p class="status" id="plan-error" role="alert"></p>
        </div>
        <div class="order-actions">
          ${button({ label: 'Continua', variant: 'filled', size: 'l', iconEnd: 'arrow_forward', extra: { 'data-go': '2' } })}
        </div>
      </div>

      <!-- Passo 2: codice sconto -->
      <div class="order-step" id="step2" data-label="codice sconto" hidden>
        <h2 class="title-l" tabindex="-1">Hai un codice sconto?</h2>
        <p class="order-desc">Se hai un codice promozionale inseriscilo qui e premi "Verifica". Altrimenti continua senza sconto.</p>
        <div class="field">
          <label class="field-label" for="promo-code">Codice sconto (facoltativo)</label>
          <div class="promo-row">
            <input class="field-input" type="text" id="promo-code" maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-describedby="promo-feedback">
            ${button({ label: 'Verifica', id: 'btn-check-promo', variant: 'tonal', size: 'l', icon: 'search' })}
          </div>
          <p class="status" id="promo-feedback" role="status" aria-live="polite"></p>
        </div>
        <div class="order-actions">
          ${button({ label: 'Continua', variant: 'filled', size: 'l', iconEnd: 'arrow_forward', extra: { 'data-go': '3' } })}
          ${button({ label: 'Cambia piano', variant: 'text', icon: 'arrow_back', extra: { 'data-go': '1' } })}
        </div>
      </div>

      <!-- Passo 3: riepilogo -->
      <div class="order-step" id="step3" data-label="riepilogo" hidden>
        <h2 class="title-l" tabindex="-1">Controlla il riepilogo</h2>
        <p class="order-desc">Verifica i dati prima di confermare: li invieremo al team Aura, che ti contatterà via email per i dettagli e il pagamento.</p>
        <dl class="summary">
          <div><dt>Nome</dt><dd id="display-name">…</dd></div>
          <div><dt>Cognome</dt><dd id="display-surname">…</dd></div>
          <div><dt>Email</dt><dd id="display-email">…</dd></div>
          <div><dt>Piano</dt><dd id="display-plan">…</dd></div>
        </dl>
        <dl class="summary summary-price">
          <div><dt>Prezzo del piano</dt><dd id="summary-base-price">…</dd></div>
          <div id="discount-row" hidden><dt>Sconto <span class="chip chip-success" id="discount-badge"></span></dt><dd id="summary-discount">…</dd></div>
          <div class="summary-total"><dt>Totale</dt><dd id="summary-total">…</dd></div>
        </dl>
        <p class="status" id="submit-error" role="alert"></p>
        <div class="order-actions">
          ${button({ label: 'Conferma l\'ordine', id: 'btn-submit', variant: 'filled', size: 'l', icon: 'send' })}
          ${button({ label: 'Modifica il codice sconto', variant: 'text', icon: 'arrow_back', extra: { 'data-go': '2' } })}
          ${button({ label: 'Annulla', href: '/custom-sites/index.html', variant: 'danger' })}
        </div>
      </div>

      <!-- Passo 4: invio -->
      <div class="order-step" id="step4" data-label="invio" hidden>
        <div id="loading" class="order-result">
          <div class="loading-indicator" aria-hidden="true"></div>
          <h2 class="title-l" tabindex="-1">Invio in corso…</h2>
          <p class="order-desc">Stiamo inviando il tuo ordine al team Aura. Non chiudere la pagina.</p>
        </div>
        <div id="success" class="order-result" hidden>
          <span class="order-success shape-cookie9" aria-hidden="true"><span class="icon icon-filled">check</span></span>
          <h2 class="title-l" tabindex="-1">Ordine ricevuto!</h2>
          <p class="order-desc">Il team Aura ha preso in carico la tua richiesta. Ti scriveremo presto all'indirizzo email del tuo account.</p>
          <div class="order-actions is-center">
            ${button({ label: 'Torna alla home', href: '/', variant: 'filled', icon: 'home' })}
          </div>
        </div>
      </div>
    </div>
  </section>`;
}
