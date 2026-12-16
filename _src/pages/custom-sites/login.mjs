import { html } from '../../lib/html.mjs';
import { button } from '../../components/ui.mjs';
import { links } from '../../data/site.mjs';
import { firebaseCsp, firebaseScripts } from '../../data/firebase.mjs';

export const page = {
  output: 'custom-sites/login.html',
  url: '/custom-sites/login.html',
  title: 'Accedi o registrati | Ordina il tuo sito web | Aura',
  description: 'Accedi con il tuo account Aura, o creane uno gratis, per completare l\'ordine del tuo sito web.',
  noindex: true,
  csp: firebaseCsp,
  scripts: [...firebaseScripts, '/assets/js/firebase-init.js', '/assets/js/login.js'],
};

export function render() {
  return html`
  <section class="auth wrap" aria-labelledby="auth-title">
    <div class="auth-intro">
      <p class="kicker">Ordina il tuo sito web</p>
      <h1 class="headline" id="auth-title">Accedi per continuare l'ordine</h1>
      <p class="lead">Per confermare un ordine serve un account Aura: così sappiamo chi sei e possiamo ricontattarti. È gratuito ed è lo stesso account che usi per le altre app Aura.</p>
      <p>Vuoi solo un preventivo? Non serve l'account: <a href="/custom-sites/index.html#titolo-cta">scrivici una email</a>.</p>
    </div>

    <div class="auth-card card card-high">
      <div class="tabs" role="tablist" aria-label="Accesso o registrazione">
        <button class="tab" type="button" role="tab" id="tab-login" aria-selected="true" aria-controls="panel-login">Accedi</button>
        <button class="tab" type="button" role="tab" id="tab-signup" aria-selected="false" aria-controls="panel-signup" tabindex="-1">Registrati</button>
      </div>

      <div class="auth-panel" role="tabpanel" id="panel-login" aria-labelledby="tab-login">
        <h2 class="title-l">Bentornato</h2>
        <p class="auth-sub">Inserisci email e password del tuo account Aura.</p>
        <p class="status" id="msg-login" role="status" aria-live="polite"></p>
        <form id="login-form" class="form" novalidate>
          <div class="field">
            <label class="field-label" for="l-email">Email</label>
            <input class="field-input" type="email" id="l-email" name="email" autocomplete="email" required>
          </div>
          <div class="field">
            <label class="field-label" for="l-pass">Password</label>
            <input class="field-input" type="password" id="l-pass" name="password" autocomplete="current-password" required>
          </div>
          ${button({ label: 'Accedi', type: 'submit', variant: 'filled', size: 'l', icon: 'login' })}
        </form>
        ${button({ label: 'Password dimenticata?', id: 'forgot-password', variant: 'text', size: 's' })}
      </div>

      <div class="auth-panel" role="tabpanel" id="panel-signup" aria-labelledby="tab-signup" hidden>
        <h2 class="title-l">Crea il tuo account</h2>
        <p class="auth-sub">Ti invieremo una email per confermare l'indirizzo.</p>
        <p class="status" id="msg-signup" role="status" aria-live="polite"></p>
        <form id="signup-form" class="form" novalidate>
          <div class="field-row">
            <div class="field">
              <label class="field-label" for="s-nome">Nome</label>
              <input class="field-input" type="text" id="s-nome" name="given-name" autocomplete="given-name" required>
            </div>
            <div class="field">
              <label class="field-label" for="s-cognome">Cognome</label>
              <input class="field-input" type="text" id="s-cognome" name="family-name" autocomplete="family-name" required>
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="s-email">Email</label>
            <input class="field-input" type="email" id="s-email" name="email" autocomplete="email" required>
          </div>
          <div class="field">
            <label class="field-label" for="s-pass">Password</label>
            <input class="field-input" type="password" id="s-pass" name="new-password" autocomplete="new-password" minlength="6" required aria-describedby="s-pass-hint">
            <p class="field-hint" id="s-pass-hint">Almeno 6 caratteri.</p>
          </div>
          ${button({ label: 'Crea account', type: 'submit', variant: 'filled', size: 'l', icon: 'person_add' })}
        </form>
        <p class="field-hint auth-legal">Registrandoti accetti i <a href="${links.tos}">Termini di Servizio</a> e la <a href="${links.privacyPolicy}">Privacy Policy</a>.</p>
      </div>
    </div>
  </section>`;
}
