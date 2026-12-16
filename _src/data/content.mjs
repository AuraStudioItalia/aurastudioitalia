// Contenuti riutilizzati da più pagine: progetti, staff, storia, piani.
import { links } from './site.mjs';

// status: 'live' | 'soon'. `featured` = mostrato in home tra le app principali.
export const projects = [
  {
    id: 'launchboard', name: 'Aura Launchboard', tag: 'Hub', icon: '/images/services/aura.jpg',
    text: 'La tua dashboard: gestisci l\'account e apri tutti gli strumenti Aura da un unico punto.',
    cta: 'Apri il Launchboard', href: links.launchboard, status: 'live', highlight: true,
  },
  {
    id: 'docs', name: 'Aura Docs', tag: 'Documenti', icon: '/images/services/auradocs.svg',
    text: 'Scrivi appunti e documenti e ritrovali salvati nel cloud, da qualsiasi dispositivo.',
    cta: 'Scrivi un documento', href: links.docs, status: 'live', featured: true,
  },
  {
    id: 'tasks', name: 'Aura Tasks', tag: 'Attività', icon: '/images/services/auratasks.svg',
    text: 'Metti in fila le cose da fare e ritrova la lista sincronizzata ovunque accedi.',
    cta: 'Crea la tua lista', href: links.tasks, status: 'live', featured: true,
  },
  {
    id: 'calendar', name: 'Aura Calendar', tag: 'Calendario', icon: '/images/services/auracalendar.svg',
    text: 'Segna eventi e scadenze, sempre sincronizzati con il tuo account.',
    cta: 'Aggiungi un evento', href: links.calendar, status: 'live', featured: true,
  },
  {
    id: 'nyra', name: 'Nyra AI', tag: 'Intelligenza artificiale', icon: '/images/services/nyra.webp',
    text: 'Fai una domanda in italiano e fatti aiutare con idee, testi e dubbi di ogni giorno.',
    cta: 'Chiedi a Nyra', href: links.nyra, status: 'live', featured: true,
  },
  {
    id: 'store', name: 'Aura Store', tag: 'Download', icon: '/images/services/aurastore.png',
    text: 'Il catalogo Aura per trovare e scaricare i software disponibili, anche su Android.',
    cta: 'Visita lo store', href: links.store, status: 'live',
  },
  {
    id: 'imb', name: 'ItalianModerationBOT', tag: 'Discord', icon: '/images/services/italianmodbot.png',
    text: 'Un bot che aiuta a moderare e gestire i server Discord italiani. È il progetto da cui è nato tutto.',
    cta: 'Scopri il bot', href: links.imb, status: 'live',
  },
  {
    id: 'verse', name: 'AuraVerse', tag: 'Social', icon: '/images/services/auraverse.png',
    text: 'La piattaforma social che prende il posto di Aura Community. È in sviluppo.',
    cta: 'Leggi l\'annuncio', href: links.verse, status: 'soon',
  },
  {
    id: 'chat', name: 'Aura Chat', tag: 'Messaggi', icon: '/images/services/aurachat.png',
    text: 'Messaggi sicuri, veloci e privati. Ci stiamo lavorando.',
    cta: null, href: null, status: 'soon',
  },
];

// Membri dello staff: usati in "Chi siamo" e nella pagina della storia.
// `photo: null` mostra l'iniziale al posto della foto.
export const staff = [
  { name: 'Anto', role: 'Owner e sviluppatore', photo: '/images/staffers/anto.png' },
  { name: 'Giuse', role: 'Co-owner e coordinamento staff', photo: '/images/staffers/giuse.png' },
  { name: 'Matteo', role: 'Head developer', photo: '/images/staffers/matteo.png' },
  { name: 'Adam', role: 'Designer', photo: '/images/staffers/adam.png' },
  { name: 'Anto L.', role: 'Support manager', photo: '/images/staffers/anto-l.png' },
  { name: 'Giuseppe', role: 'Moderatore della community', photo: '/images/staffers/peppe.png' },
];

export const timeline = [
  {
    date: 'Agosto 2022', datetime: '2022-08', title: 'Le radici: ItalianModerationBOT',
    text: 'Due amici creano per passione ItalianModerationBOT, un bot per moderare i server Discord italiani. È la scintilla da cui parte tutto.',
  },
  {
    date: 'Luglio 2023', datetime: '2023-07', title: 'L\'era Lumi Labs',
    text: 'Il team di IMB diventa Lumi Labs e lancia Lumiful, un social network ambizioso: la nostra prima vera sfida su larga scala.',
  },
  {
    date: 'Marzo 2024', datetime: '2024-03', title: 'La transizione PixeLabs',
    text: 'Lumi Labs si trasforma in PixeLabs. Nascono le prime idee concrete di community e di sviluppo software strutturato.',
  },
  {
    date: 'Settembre 2024', datetime: '2024-09', title: 'Nasce Aura',
    text: 'Per motivi interni PixeLabs viene sciolta e nasce ufficialmente Aura. Debuttano Aura Community e Aura Computer Management.',
  },
  {
    date: 'Maggio 2025', datetime: '2025-05', title: 'La prima rivoluzione',
    text: 'Aura cresce: arrivano l\'assistente Nyra AI, un nuovo sito e un\'identità grafica curata. La qualità diventa il nostro standard.',
  },
  {
    date: '2026, oggi', datetime: '2026', title: 'La seconda rivoluzione',
    text: 'L\'ecosistema si allarga con Launchboard e Docs, e parte la collaborazione con UPLOOP Studio. Togliamo il superfluo per concentrarci su ciò che conta.',
  },
];

// Piani per i siti web su misura. Usati dalla pagina dei prezzi e dal modulo d'ordine.
export const planGroups = [
  {
    id: 'normal', title: 'Piani Normal', kicker: 'Per professionisti e aziende',
    text: 'Più pagine, più funzioni e un design curato in ogni dettaglio.',
    plans: [
      { name: 'Normal Base', price: 50, subtitle: 'Per iniziare con stile', icon: 'eco',
        features: ['3 pagine personalizzate', 'Design moderno e responsive', 'Configurazione hosting su Netlify', 'Consegna del codice sorgente'] },
      { name: 'Normal Standard', price: 70, subtitle: 'Il più equilibrato', icon: 'star', recommended: true,
        features: ['5 pagine con design completo', 'Modulo contatti avanzato', 'Ottimizzazione SEO di base', 'Integrazione con Firebase', 'Supporto dopo il lancio'] },
      { name: 'Normal Premium', price: 100, subtitle: 'Tutto incluso', icon: 'workspace_premium',
        features: ['Fino a 10 pagine', 'Dashboard per gestire i dati', 'Caricamento ottimizzato', 'Animazioni curate', 'Moduli dinamici illimitati'] },
    ],
  },
  {
    id: 'budget', title: 'Piani Budget', kicker: 'Per partire subito',
    text: 'Soluzioni rapide ed economiche per avere online la tua presenza in pochi giorni.',
    plans: [
      { name: 'Budget Base', price: 20, subtitle: 'Partenza rapida', icon: 'bolt',
        features: ['1 o 2 pagine essenziali', 'Layout pulito', 'Hosting incluso'] },
      { name: 'Budget Standard', price: 35, subtitle: 'Più completo', icon: 'layers',
        features: ['3 pagine strutturate', 'Modulo contatti di base', 'Pronto in 48 ore'] },
      { name: 'Budget Premium', price: 50, subtitle: 'Il massimo per iniziare', icon: 'auto_awesome',
        features: ['5 pagine complete', 'Piccole interazioni', 'Design semi-personalizzato'] },
    ],
  },
];

export const partners = [
  { name: 'UPLOOP Studio', href: 'https://uploopstudio.it', logo: '/images/ext-assets/uploop.png' },
  { name: 'MatteDev Studio', href: 'https://mattedev.com', logo: '/images/ext-assets/mdev.png' },
  { name: 'procz.it', href: 'https://procz.it', logo: '/images/ext-assets/proczit.png' },
];

// Profili mostrati in home ("Pensata per la tua giornata").
export const useCases = [
  {
    id: 'studio', label: 'Studio', icon: 'school',
    title: 'Per chi studia',
    text: 'Appunti, compiti e date delle verifiche nello stesso posto. E quando un argomento non è chiaro, chiedi a Nyra di spiegartelo con parole semplici.',
    items: [
      { app: 'Aura Docs', icon: '/images/services/auradocs.svg', text: 'Gli appunti delle lezioni, sempre con te.' },
      { app: 'Aura Tasks', icon: '/images/services/auratasks.svg', text: 'Compiti e consegne in ordine di priorità.' },
      { app: 'Aura Calendar', icon: '/images/services/auracalendar.svg', text: 'Verifiche ed esami, senza sorprese.' },
      { app: 'Nyra AI', icon: '/images/services/nyra.webp', text: 'Spiegazioni e ripasso, in italiano.' },
    ],
  },
  {
    id: 'lavoro', label: 'Lavoro', icon: 'work',
    title: 'Per chi lavora',
    text: 'Bozze, cose da fare e riunioni organizzate senza pagare un abbonamento per ogni strumento. Nyra ti aiuta a scrivere più in fretta.',
    items: [
      { app: 'Aura Docs', icon: '/images/services/auradocs.svg', text: 'Bozze, verbali e idee salvati nel cloud.' },
      { app: 'Aura Tasks', icon: '/images/services/auratasks.svg', text: 'Le priorità della settimana a colpo d\'occhio.' },
      { app: 'Aura Calendar', icon: '/images/services/auracalendar.svg', text: 'Riunioni e scadenze sincronizzate.' },
      { app: 'Nyra AI', icon: '/images/services/nyra.webp', text: 'Un aiuto per email, testi e idee.' },
    ],
  },
  {
    id: 'casa', label: 'Tutti i giorni', icon: 'home',
    title: 'Per la vita di tutti i giorni',
    text: 'La lista della spesa, i compleanni da non dimenticare, le idee per il prossimo viaggio. Le piccole cose, organizzate senza fatica.',
    items: [
      { app: 'Aura Tasks', icon: '/images/services/auratasks.svg', text: 'La spesa e le commissioni da sbrigare.' },
      { app: 'Aura Calendar', icon: '/images/services/auracalendar.svg', text: 'Compleanni, visite e appuntamenti.' },
      { app: 'Aura Docs', icon: '/images/services/auradocs.svg', text: 'Ricette, viaggi e note personali.' },
      { app: 'Nyra AI', icon: '/images/services/nyra.webp', text: 'Idee e risposte quando ti servono.' },
    ],
  },
];

// Confronto in home: solo affermazioni verificabili su Aura.
export const comparison = [
  { label: 'Prezzo', aura: 'Gratis, senza abbonamento', others: 'Spesso un abbonamento mensile' },
  { label: 'Account', aura: 'Uno solo per tutte le app', others: 'Un account per ogni servizio' },
  { label: 'Codice', aura: 'Pubblico e verificabile su GitHub', others: 'Chiuso, non puoi controllarlo' },
  { label: 'Chi decide', aura: 'La community, senza investitori', others: 'Spesso investitori e azionisti' },
  { label: 'Dove nasce', aura: 'In Italia, da volontari italiani', others: 'Spesso all\'estero, poi tradotta' },
];

// Opinioni di chi usa Aura. Aggiungi SOLO opinioni vere, con il consenso della persona:
// { quote: 'Testo', name: 'Nome', role: 'Studentessa, Milano' }
// Finché l'elenco è vuoto, la sezione non viene mostrata.
export const reviews = [];
