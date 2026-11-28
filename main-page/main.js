(function () {
  'use strict';

  var radice = document.documentElement;
  var riduci = window.matchMedia('(prefers-reduced-motion: reduce)');
  var tocco = window.matchMedia('(pointer: coarse)');

  function perId(id) {
    return document.getElementById(id);
  }

  function ascolta(mq, funzione) {
    if (!mq) return;
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', funzione);
    } else if (typeof mq.addListener === 'function') {
      mq.addListener(funzione);
    }
  }

  function sicura(funzione) {
    try {
      funzione();
    } catch (errore) {
      return;
    }
  }

  function iniziaMenu() {
    var barra = perId('topbar');
    var bottone = perId('menuToggle');
    var nav = perId('topnav');
    if (!barra || !bottone || !nav) return;

    function aperto() {
      return barra.classList.contains('open');
    }

    function imposta(valore) {
      barra.classList.toggle('open', valore);
      bottone.setAttribute('aria-expanded', valore ? 'true' : 'false');
      bottone.setAttribute('aria-label', valore ? 'Chiudi il menu' : 'Apri il menu');
    }

    bottone.addEventListener('click', function () {
      imposta(!aperto());
    });

    nav.addEventListener('click', function (evento) {
      var bersaglio = evento.target;
      if (bersaglio && typeof bersaglio.closest === 'function' && bersaglio.closest('a')) {
        imposta(false);
      }
    });

    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape' && aperto()) {
        imposta(false);
        bottone.focus();
      }
    });

    document.addEventListener('click', function (evento) {
      if (aperto() && !barra.contains(evento.target)) {
        imposta(false);
      }
    });

    ascolta(window.matchMedia('(min-width: 861px)'), function (evento) {
      if (evento.matches) imposta(false);
    });

    var inAttesa = false;
    window.addEventListener('scroll', function () {
      if (inAttesa) return;
      inAttesa = true;
      window.requestAnimationFrame(function () {
        inAttesa = false;
        barra.classList.toggle('scrolled', window.scrollY > 40);
      });
    }, { passive: true });
  }

  function iniziaRivelazione() {
    var elementi = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!elementi.length) return;

    function mostraTutti() {
      elementi.forEach(function (elemento) {
        elemento.classList.add('visible');
      });
    }

    if (riduci.matches || typeof window.IntersectionObserver !== 'function') {
      mostraTutti();
      return;
    }

    var osservatore = new window.IntersectionObserver(function (voci) {
      voci.forEach(function (voce) {
        if (voce.isIntersecting) {
          voce.target.classList.add('visible');
          osservatore.unobserve(voce.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    elementi.forEach(function (elemento) {
      osservatore.observe(elemento);
    });
  }

  function iniziaInclinazione() {
    if (riduci.matches || tocco.matches) return;
    var elementi = document.querySelectorAll('[data-tilt]');

    Array.prototype.forEach.call(elementi, function (elemento) {
      var fotogramma = 0;
      var rx = 0;
      var ry = 0;

      function applica() {
        fotogramma = 0;
        elemento.style.setProperty('--rx', rx.toFixed(2) + 'deg');
        elemento.style.setProperty('--ry', ry.toFixed(2) + 'deg');
      }

      elemento.addEventListener('pointermove', function (evento) {
        if (evento.pointerType === 'touch') return;
        var r = elemento.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var px = (evento.clientX - r.left) / r.width - 0.5;
        var py = (evento.clientY - r.top) / r.height - 0.5;
        ry = Math.max(-4, Math.min(4, px * 8));
        rx = Math.max(-4, Math.min(4, -py * 8));
        elemento.classList.add('is-tilting');
        if (!fotogramma) fotogramma = window.requestAnimationFrame(applica);
      });

      elemento.addEventListener('pointerleave', function () {
        rx = 0;
        ry = 0;
        elemento.classList.remove('is-tilting');
        if (!fotogramma) fotogramma = window.requestAnimationFrame(applica);
      });
    });
  }

  function iniziaScena() {
    var scena = perId('scena');
    if (!scena) return;

    function sveglia() {
      if (scena.getAttribute('data-state') !== 'live') scena.setAttribute('data-state', 'live');
    }

    if (riduci.matches) {
      sveglia();
      return;
    }

    var immagini = scena.querySelectorAll('img');
    var attese = 0;
    var pronta = false;

    function avviaOsservazione() {
      if (pronta) return;
      pronta = true;
      if (typeof window.IntersectionObserver !== 'function') {
        sveglia();
        return;
      }
      new window.IntersectionObserver(function (voci) {
        if (voci[0] && voci[0].isIntersecting) sveglia();
      }, { threshold: 0.05 }).observe(scena);
    }

    function conta() {
      attese -= 1;
      if (attese <= 0) avviaOsservazione();
    }

    Array.prototype.forEach.call(immagini, function (img) {
      attese += 1;
      img.addEventListener('load', conta, { once: true });
      img.addEventListener('error', conta, { once: true });
    });

    if (!attese) {
      avviaOsservazione();
      return;
    }

    // Se le immagini sono già in cache gli eventi load/error potrebbero non arrivare.
    window.setTimeout(function () {
      if (attese <= 0) return;
      attese = 1;
      conta();
    }, 600);
  }

  function iniziaParallasse() {
    var scena = perId('scena');
    if (!scena) return;

    var tilt = scena.querySelector('.scene-tilt');
    var telefono = scena.querySelector('.scene-phone');
    var scatola = scena.querySelector('.scene-box');
    if (!tilt || !telefono) return;

    var fotogramma = 0;
    var tx = 0;
    var ty = 0;
    var px = 0;
    var py = 0;
    var attuale = { tx: 0, ty: 0, px: 0, py: 0 };

    function applica() {
      fotogramma = 0;
      attuale.tx += (tx - attuale.tx) * 0.08;
      attuale.ty += (ty - attuale.ty) * 0.08;
      attuale.px += (px - attuale.px) * 0.08;
      attuale.py += (py - attuale.py) * 0.08;
      tilt.style.setProperty('--tilt-x', attuale.tx.toFixed(2) + 'deg');
      tilt.style.setProperty('--tilt-y', attuale.ty.toFixed(2) + 'deg');
      telefono.style.setProperty('--px', attuale.px.toFixed(1) + 'px');
      telefono.style.setProperty('--py', attuale.py.toFixed(1) + 'px');
      if (scatola) {
        // la scatola è più avanti: si muove un po' di più, per dare profondità
        scatola.style.setProperty('--bx', (attuale.px * 1.6).toFixed(1) + 'px');
        scatola.style.setProperty('--by', (attuale.py * 1.6).toFixed(1) + 'px');
      }
      if (Math.abs(tx - attuale.tx) > 0.01 || Math.abs(ty - attuale.ty) > 0.01 ||
          Math.abs(px - attuale.px) > 0.1 || Math.abs(py - attuale.py) > 0.1) {
        fotogramma = window.requestAnimationFrame(applica);
      }
    }

    function spingi() {
      if (!fotogramma) fotogramma = window.requestAnimationFrame(applica);
    }

    window.addEventListener('pointermove', function (evento) {
      if (evento.pointerType === 'touch' || riduci.matches) return;
      var nx = Math.max(-1, Math.min(1, (evento.clientX / window.innerWidth) * 2 - 1));
      var ny = Math.max(-1, Math.min(1, (evento.clientY / window.innerHeight) * 2 - 1));
      tx = -ny * 3.5;
      ty = nx * 5;
      px = nx * 9;
      py = ny * 7;
      spingi();
    }, { passive: true });

    document.addEventListener('pointerleave', function () {
      tx = 0;
      ty = 0;
      px = 0;
      py = 0;
      spingi();
    });
  }

  radice.classList.add('js');
  sicura(iniziaMenu);
  sicura(iniziaRivelazione);
  sicura(iniziaInclinazione);
  sicura(iniziaScena);
  sicura(iniziaParallasse);
}());