// Configurazione Firebase condivisa da accesso e ordine.
// Le chiavi web di Firebase sono pubbliche per natura: la sicurezza è nelle regole di Firestore.
(function () {
  'use strict';
  var firebaseConfig = {
    apiKey: 'AIzaSyDsrHAtIh5bsYDHa1wz0LMcmciChAoRikU',
    authDomain: 'myauraid-f03c6.firebaseapp.com',
    projectId: 'myauraid-f03c6',
    storageBucket: 'myauraid-f03c6.appspot.com',
    messagingSenderId: '190478237725',
    appId: '1:190478237725:web:0d39907473f511b85a06f4'
  };

  if (typeof window.firebase === 'undefined') {
    window.auraFirebase = null;
    return;
  }
  window.firebase.initializeApp(firebaseConfig);
  window.auraFirebase = {
    auth: window.firebase.auth(),
    db: window.firebase.firestore()
  };

  // Mostra un messaggio accessibile in un elemento .status
  window.auraStatus = function (el, text, kind) {
    if (!el) return;
    var icons = { info: 'progress_activity', error: 'error', success: 'check_circle' };
    el.className = 'status status-' + (kind || 'info');
    el.textContent = '';
    if (!text) return;
    var ic = document.createElement('span');
    ic.className = 'icon';
    ic.setAttribute('aria-hidden', 'true');
    ic.textContent = icons[kind || 'info'];
    var span = document.createElement('span');
    span.textContent = text;
    el.appendChild(ic);
    el.appendChild(span);
  };
}());
