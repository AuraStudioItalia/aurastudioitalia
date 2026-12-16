# Aura Website

Codice sorgente del sito web di Aura Studio Italia, con design Material 3 Expressive.

## Come è organizzato

Le pagine HTML non si scrivono a mano: sono generate da `build.mjs` (solo Node.js, nessuna dipendenza).

```
_src/
  data/site.mjs        link, social, voci della navbar e del footer (un solo posto per tutte le pagine)
  data/content.mjs     progetti, staff, storia, piani dei siti web, partner
  partials/layout.mjs  <head>, navbar universale, menu laterale, footer
  components/ui.mjs    pulsanti, card, FAQ, avatar e altri componenti
  pages/**.mjs         una pagina per file (testi + metadati SEO + CSP)
  styles/              CSS sorgente: 01-tokens … 05-sections → assets/css/aura.css,
                       page-*.css → fogli di stile di una sola pagina
assets/js/             script (navbar, scena della home, accesso, ordine)
```

## Modificare il sito

1. Modifica i file in `_src/` (per esempio un link in `_src/data/site.mjs`).
2. Esegui `npm run build` (oppure `node build.mjs`).
3. Controlla in locale con `npm run serve` e apri http://localhost:8080.
4. Fai commit sia dei sorgenti sia dei file generati: GitHub Pages pubblica i file così come sono.

Non modificare a mano i file `.html`, `assets/css/*.css` e `sitemap.xml`: vengono riscritti a ogni build.

## Aggiungere una pagina

Crea `_src/pages/nome.mjs` che esporta `page` (`output`, `title`, `description`, `sitemap`…) e `render()`.
La navbar, il footer e i meta tag vengono aggiunti in automatico. Per inserirla nel menu, aggiungila a `nav` in `_src/data/site.mjs`.
