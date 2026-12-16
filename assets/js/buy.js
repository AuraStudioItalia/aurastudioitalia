// Modulo d'ordine dei siti web: piano, codice sconto, riepilogo e invio.
(function () {
  'use strict';

  var WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbyIt7nUlQerW2mlMShCI032FBD5vSImUfJAiNi4m63BbwLBVdWdKyLO_u4GQXQP1AY2Ew/exec';
  var TOTAL_STEPS = 4;

  var fb = window.auraFirebase;
  var show = window.auraStatus;
  var $ = function (id) { return document.getElementById(id); };

  var orderData = {};
  var promoState = { code: null, offPercent: 0, valid: false };

  if (!fb) {
    show($('plan-error'), 'Non riusciamo a collegarci al server. Controlla la connessione e ricarica la pagina.', 'error');
    return;
  }
  var auth = fb.auth;
  var db = fb.db;

  // --- Accesso obbligatorio: senza account si torna alla pagina di login ---
  auth.onAuthStateChanged(function (user) {
    if (!user) { window.location.href = '/custom-sites/login.html'; return; }
    db.collection('users').doc(user.uid).get().then(function (doc) {
      var data = doc.exists ? doc.data() : {};
      orderData = { uid: user.uid, nome: data.nome || '', cognome: data.cognome || '', email: user.email };
      $('display-name').textContent = orderData.nome || '—';
      $('display-surname').textContent = orderData.cognome || '—';
      $('display-email').textContent = user.email;
    });
  });

  // --- Piano ---
  var select = $('plan');
  function selectedPlan() {
    var opt = select.options[select.selectedIndex];
    if (!opt || !opt.value) return null;
    return { name: opt.value, price: parseInt(opt.getAttribute('data-price'), 10) };
  }
  select.addEventListener('change', function () {
    select.setAttribute('aria-invalid', 'false');
    show($('plan-error'), '');
    resetPromo();
  });
  // Preseleziona il piano scelto nella pagina dei prezzi.
  try {
    var saved = sessionStorage.getItem('aura-piano');
    if (saved && Array.prototype.some.call(select.options, function (o) { return o.value === saved; })) {
      select.value = saved;
    }
  } catch (e) { /* storage non disponibile */ }

  // --- Codice sconto ---
  var promoInput = $('promo-code');
  var promoFeedback = $('promo-feedback');
  var promoBtn = $('btn-check-promo');

  function resetPromo() {
    promoState = { code: null, offPercent: 0, valid: false };
    promoInput.classList.remove('is-valid');
    promoInput.setAttribute('aria-invalid', 'false');
    show(promoFeedback, '');
  }
  promoInput.addEventListener('input', resetPromo);
  promoInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); checkPromo(); }
  });
  promoBtn.addEventListener('click', checkPromo);

  function invalidPromo(text) {
    promoState = { code: null, offPercent: 0, valid: false };
    promoInput.setAttribute('aria-invalid', 'true');
    show(promoFeedback, text, 'error');
  }

  function checkPromo() {
    var code = promoInput.value.trim().toUpperCase();
    if (!code) { invalidPromo('Scrivi un codice prima di premere "Verifica".'); promoInput.focus(); return; }
    var plan = selectedPlan();
    promoBtn.disabled = true;
    show(promoFeedback, 'Verifica del codice in corso…', 'info');
    db.collection('discount').doc(code).get().then(function (snap) {
      promoBtn.disabled = false;
      if (!snap.exists) { invalidPromo('Questo codice non esiste o non è più valido.'); return; }
      var off = snap.data().off;
      if (!off || off <= 0 || off > 100) { invalidPromo('Questo codice non è valido.'); return; }
      promoState = { code: code, offPercent: off, valid: true };
      promoInput.setAttribute('aria-invalid', 'false');
      promoInput.classList.add('is-valid');
      var text = 'Codice ' + code + ' applicato: ' + off + '% di sconto';
      if (plan) {
        var saving = Math.round(plan.price * off / 100);
        text += '. Risparmi ' + saving + ' € e paghi ' + (plan.price - saving) + ' €';
      }
      show(promoFeedback, text + '.', 'success');
    }).catch(function () {
      promoBtn.disabled = false;
      show(promoFeedback, 'Errore di connessione durante la verifica. Riprova.', 'error');
    });
  }

  // --- Passi ---
  var progress = $('order-progress');
  var progressBox = progress.parentNode;
  var progressLabel = $('order-progress-label');
  progress.style.setProperty('--value', (1 / TOTAL_STEPS * 100) + '%');

  function goTo(n) {
    if (n === 2 && !select.value) {
      select.setAttribute('aria-invalid', 'true');
      show($('plan-error'), 'Scegli un piano per continuare.', 'error');
      select.focus();
      return;
    }
    if (n === 3) buildSummary();
    for (var i = 1; i <= TOTAL_STEPS; i++) $('step' + i).hidden = i !== n;
    var step = $('step' + n);
    progress.style.setProperty('--value', (n / TOTAL_STEPS * 100) + '%');
    progressBox.setAttribute('aria-valuenow', String(n));
    progressLabel.textContent = 'Passo ' + n + ' di ' + TOTAL_STEPS + ': ' + step.getAttribute('data-label');
    var heading = step.querySelector('h2:not([hidden])');
    if (heading) heading.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-go]'), function (btn) {
    btn.addEventListener('click', function () { goTo(parseInt(btn.getAttribute('data-go'), 10)); });
  });

  function euro(n) { return n + ' €'; }

  function buildSummary() {
    var plan = selectedPlan();
    if (!plan) return;
    $('display-plan').textContent = plan.name + ' (' + euro(plan.price) + ')';
    $('summary-base-price').textContent = euro(plan.price);
    var row = $('discount-row');
    if (promoState.valid && promoState.offPercent > 0) {
      var saving = Math.round(plan.price * promoState.offPercent / 100);
      $('discount-badge').textContent = '-' + promoState.offPercent + '%';
      $('summary-discount').textContent = '-' + euro(saving);
      $('summary-total').textContent = euro(plan.price - saving);
      row.hidden = false;
    } else {
      $('summary-total').textContent = euro(plan.price);
      row.hidden = true;
    }
  }

  // --- Invio ---
  $('btn-submit').addEventListener('click', function () {
    var plan = selectedPlan();
    if (!plan) { goTo(1); return; }
    show($('submit-error'), '');
    goTo(4);
    var saving = promoState.valid ? Math.round(plan.price * promoState.offPercent / 100) : 0;
    var payload = {
      progetto: 'Sviluppo Web Aura',
      piano_scelto: plan.name + ' (' + plan.price + '€)',
      prezzo_base: plan.price + '€',
      codice_promo: promoState.valid ? promoState.code : null,
      sconto_perc: promoState.valid ? promoState.offPercent + '%' : null,
      prezzo_finale: (plan.price - saving) + '€',
      cliente: orderData.nome + ' ' + orderData.cognome,
      email_cliente: orderData.email,
      uid: orderData.uid,
      timestamp: new Date().toLocaleString('it-IT')
    };
    fetch(WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: JSON.stringify(payload) })
      .then(function () {
        window.setTimeout(function () {
          $('loading').hidden = true;
          $('success').hidden = false;
          progressLabel.textContent = 'Ordine inviato';
          try { sessionStorage.removeItem('aura-piano'); } catch (e) { /* ignora */ }
          $('success').querySelector('h2').focus();
        }, 1200);
      })
      .catch(function () {
        goTo(3);
        show($('submit-error'), 'Invio non riuscito: controlla la connessione e riprova.', 'error');
      });
  });
}());
