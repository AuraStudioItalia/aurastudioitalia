// Permessi CSP aggiuntivi per le pagine che usano Firebase (accesso e ordine).
export const firebaseCsp = {
  'script-src': ['https://www.gstatic.com'],
  'connect-src': ['https://*.googleapis.com', 'https://script.google.com', 'https://script.googleusercontent.com'],
  'frame-src': ['https://myauraid-f03c6.firebaseapp.com'],
};

export const firebaseScripts = [
  'https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js',
  'https://www.gstatic.com/firebasejs/8.10.0/firebase-auth.js',
  'https://www.gstatic.com/firebasejs/8.10.0/firebase-firestore.js',
];
