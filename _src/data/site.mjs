// Dati globali del sito: nome, indirizzi, social e navigazione.
// Modifica qui un link e cambia in tutte le pagine al prossimo `npm run build`.

export const site = {
  name: 'Aura Studio Italia',
  shortName: 'Aura',
  url: 'https://aurastudioitalia.it',
  locale: 'it_IT',
  themeColor: '#a400b6',
  ogImage: '/images/og-aura.jpg',
  ogImageAlt: 'Il logo Aura circondato dalle icone di Nyra, Docs, Tasks e Calendar',
  version: 'v2.0',
  year: 2026,
  email: 'support@aurastudioitalia.it',
};

export const links = {
  launchboard: 'https://apps.aurastudioitalia.it',
  nyra: 'https://nyra.aurastudioitalia.it/app/',
  docs: 'https://docs.aurastudioitalia.it',
  tasks: 'https://tasks.aurastudioitalia.it',
  calendar: 'https://calendar.aurastudioitalia.it',
  store: 'https://store.aurastudioitalia.it',
  verse: 'https://verse.aurastudioitalia.it',
  imb: 'https://imb.aurastudioitalia.it',
  support: 'https://support.aurastudioitalia.it',
  privacy: 'https://privacy.aurastudioitalia.it',
  tos: 'https://privacy.aurastudioitalia.it/tos.html',
  privacyPolicy: 'https://privacy.aurastudioitalia.it/privacypolicy.html',
  github: 'https://github.com/AuraStudioItalia',
  discord: 'https://discord.gg/JQJyEuufU9',
  whatsappChannel: 'https://whatsapp.com/channel/0029VanxEbwL2AU4MyDa1x1n',
  kofi: 'https://ko-fi.com/aurastudioitalia',
  staffForm: 'https://docs.google.com/forms/d/e/1FAIpQLSeK7T0tFGC6csaVUZBlTSQKt9fsE23hfM2pQY79SFjsv2CtXQ/viewform?usp=header',
};

export const socials = [
  { label: 'Discord', href: links.discord, icon: 'discord' },
  { label: 'Instagram', href: 'https://instagram.com/aurastudio.italia', icon: 'instagram' },
  { label: 'TikTok', href: 'https://tiktok.com/@aurastudio.italia', icon: 'tiktok' },
  { label: 'YouTube', href: 'https://youtube.com/@aurastudio.italia', icon: 'youtube' },
  { label: 'GitHub', href: links.github, icon: 'github' },
];

// Navigazione principale: la stessa barra compare in ogni pagina.
// `match` indica i percorsi che rendono attiva la voce.
export const nav = [
  { label: 'Home', href: '/', icon: 'home', match: ['/', '/index.html'] },
  { label: 'App e progetti', href: '/progetti.html', icon: 'apps', match: ['/progetti.html'] },
  { label: 'Siti web', href: '/custom-sites/index.html', icon: 'language', match: ['/custom-sites/'] },
  { label: 'Chi siamo', href: '/staff.html', icon: 'groups', match: ['/staff.html'] },
  { label: 'La storia', href: '/timeline.html', icon: 'history', match: ['/timeline.html'] },
  { label: 'Dona', href: '/dona.html', icon: 'favorite', match: ['/dona.html'] },
  { label: 'Supporto', href: links.support, icon: 'support_agent' },
];

// Voci aggiuntive mostrate solo nel menu laterale.
export const navExtra = [
  { label: 'Lavora con noi', href: '/staffapp.html', icon: 'work' },
  { label: 'Community su Discord', href: links.discord, icon: 'forum' },
  { label: 'Codice su GitHub', href: links.github, icon: 'code' },
  { label: 'Centro Privacy', href: links.privacy, icon: 'shield_person' },
];

export const footer = [
  {
    title: 'Servizi',
    items: [
      { label: 'Launchboard', href: links.launchboard },
      { label: 'Nyra AI', href: links.nyra },
      { label: 'Tutte le app', href: '/progetti.html' },
      { label: 'Ordina il tuo sito web', href: '/custom-sites/index.html' },
    ],
  },
  {
    title: 'Aura',
    items: [
      { label: 'La nostra storia', href: '/timeline.html' },
      { label: 'Lo staff', href: '/staff.html' },
      { label: 'Lavora con noi', href: '/staffapp.html' },
      { label: 'Sostienici', href: '/dona.html' },
      { label: 'Supporto', href: links.support },
    ],
  },
  {
    title: 'Legale',
    items: [
      { label: 'Centro Privacy', href: links.privacy },
      { label: 'Termini di Servizio', href: links.tos },
      { label: 'Privacy Policy', href: links.privacyPolicy },
      { label: 'Regolamento AuraVerse', href: '/extras/rules.html' },
    ],
  },
];
