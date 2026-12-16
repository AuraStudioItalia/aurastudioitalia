// Accesso e registrazione per l'ordine di un sito web.
(function () {
  'use strict';

  var fb = window.auraFirebase;
  var show = window.auraStatus;
  var msgLogin = document.getElementById('msg-login');
  var msgSignup = document.getElementById('msg-signup');

  if (!fb) {
    show(msgLogin, 'Non riusciamo a collegarci al server. Controlla la connessione e ricarica la pagina.', 'error');
    return;
  }
  var auth = fb.auth;
  var db = fb.db;

  auth.setPersistence(window.firebase.auth.Auth.Persistence.LOCAL);

  // Se l'utente ha già effettuato l'accesso con email verificata, passa all'ordine.
  auth.onAuthStateChanged(function (user) {
    if (user && user.emailVerified) window.location.href = '/custom-sites/buy.html';
  });

  function normalizeAuthError(err) {
    if (!err) return 'UNKNOWN';
    if (err.code === 'auth/internal-error') {
      if (err.message && err.message.indexOf('INVALID_LOGIN_CREDENTIALS') !== -1) return 'INVALID_LOGIN_CREDENTIALS';
      return 'INTERNAL_ERROR';
    }
    return err.code || 'UNKNOWN';
  }

  function errorMessage(err) {
    var messages = {
      'auth/invalid-email': 'L\'indirizzo email non è valido.',
      'auth/user-not-found': 'Email o password non corretti.',
      'auth/wrong-password': 'Email o password non corretti.',
      'auth/invalid-credential': 'Email o password non corretti.',
      'INVALID_LOGIN_CREDENTIALS': 'Email o password non corretti.',
      'auth/user-disabled': 'Questo account è stato disabilitato.',
      'auth/too-many-requests': 'Troppi tentativi. Riprova tra qualche minuto.',
      'auth/network-request-failed': 'Problema di connessione. Controlla la rete e riprova.',
      'auth/email-already-in-use': 'Esiste già un account con questa email. Prova ad accedere.',
      'auth/weak-password': 'La password è troppo corta: usa almeno 6 caratteri.',
      'INTERNAL_ERROR': 'Errore temporaneo. Riprova.',
      'UNKNOWN': 'Si è verificato un errore. Riprova.'
    };
    var code = normalizeAuthError(err);
    return messages[code] || messages.UNKNOWN;
  }

  // --- Schede accessibili (frecce sinistra/destra per spostarsi) ---
  var tabs = [document.getElementById('tab-login'), document.getElementById('tab-signup')];
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        select(next);
        next.focus();
        e.preventDefault();
      }
    });
  });

  // Controllo dei campi obbligatori con messaggio chiaro.
  function validate(form, msgEl) {
    var invalid = null;
    Array.prototype.forEach.call(form.querySelectorAll('input'), function (input) {
      var ok = input.checkValidity();
      input.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok && !invalid) invalid = input;
    });
    if (invalid) {
      var label = form.querySelector('label[for="' + invalid.id + '"]');
      show(msgEl, 'Controlla il campo "' + (label ? label.textContent : invalid.name) + '".', 'error');
      invalid.focus();
      return false;
    }
    return true;
  }

  // --- Accesso ---
  document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate(this, msgLogin)) return;
    var email = document.getElementById('l-email').value.trim();
    var pass = document.getElementById('l-pass').value;
    show(msgLogin, 'Accesso in corso…', 'info');
    auth.signInWithEmailAndPassword(email, pass)
      .then(function (cred) {
        if (!cred.user.emailVerified) {
          show(msgLogin, 'Prima di entrare conferma la tua email: controlla la posta, anche nello spam.', 'error');
          return auth.signOut();
        }
        window.location.href = '/custom-sites/buy.html';
      })
      .catch(function (err) { show(msgLogin, errorMessage(err), 'error'); });
  });

  // --- Registrazione ---
  document.getElementById('signup-form').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate(this, msgSignup)) return;
    var email = document.getElementById('s-email').value.trim();
    var pass = document.getElementById('s-pass').value;
    var nome = document.getElementById('s-nome').value.trim();
    var cognome = document.getElementById('s-cognome').value.trim();
    show(msgSignup, 'Creazione dell\'account in corso…', 'info');
    auth.createUserWithEmailAndPassword(email, pass)
      .then(function (res) {
        var user = res.user;
        return db.collection('users').doc(user.uid).set({ nome: nome, cognome: cognome, saldo: 0 })
          .then(function () { return user.sendEmailVerification(); });
      })
      .then(function () {
        show(msgSignup, 'Account creato. Ti abbiamo inviato una email: conferma l\'indirizzo e poi accedi.', 'success');
        document.getElementById('l-email').value = email;
        window.setTimeout(function () { select(tabs[0]); tabs[0].focus(); }, 4000);
      })
      .catch(function (err) { show(msgSignup, errorMessage(err), 'error'); });
  });

  // --- Password dimenticata ---
  document.getElementById('forgot-password').addEventListener('click', function () {
    var input = document.getElementById('l-email');
    var email = input.value.trim();
    if (!email) {
      show(msgLogin, 'Scrivi la tua email nel campo qui sopra, poi premi di nuovo "Password dimenticata?".', 'error');
      input.focus();
      return;
    }
    auth.sendPasswordResetEmail(email)
      .then(function () { show(msgLogin, 'Se l\'email è registrata, riceverai un link per scegliere una nuova password.', 'success'); })
      .catch(function () { show(msgLogin, 'Non siamo riusciti a inviare il link. Controlla l\'email e riprova.', 'error'); });
  });
}());
