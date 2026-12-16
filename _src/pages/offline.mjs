// Pagina offline: è l'unico file salvato dal service worker, quindi è
// autosufficiente (niente CSS, font o script esterni).
export const page = {
  output: 'offline.html',
  standalone: true,
};

export function render() {
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="color-scheme" content="light dark">
<title>Sei offline | Aura</title>
<link rel="icon" href="data:,">
<style>
  :root { --bg: #fff7fa; --fg: #221921; --muted: #50434f; --primary: #a400b6; --on-primary: #fff; --shape: #ffd6fb; }
  @media (prefers-color-scheme: dark) { :root { --bg: #191119; --fg: #efdeea; --muted: #d4c1d0; --primary: #fea9ff; --on-primary: #580063; --shape: #7d008b; } }
  * { box-sizing: border-box; margin: 0; }
  body { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: var(--bg); color: var(--fg); font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; text-align: center; }
  main { max-width: 34rem; display: grid; justify-items: center; gap: 16px; }
  .shape { width: 120px; height: 120px; border-radius: 38% 62% 54% 46% / 46% 40% 60% 54%; background: var(--shape); display: grid; place-items: center; font-size: 56px; font-weight: 800; color: var(--primary); }
  h1 { font-size: clamp(1.75rem, 5vw, 2.5rem); line-height: 1.15; }
  p { color: var(--muted); font-size: 1.0625rem; }
  a { display: inline-flex; align-items: center; min-height: 48px; padding: 0 28px; border-radius: 999px; background: var(--primary); color: var(--on-primary); font-weight: 600; text-decoration: none; }
  a:focus-visible { outline: 3px solid var(--primary); outline-offset: 3px; }
</style>
</head>
<body>
<main>
  <div class="shape" aria-hidden="true">!</div>
  <h1>Sembra che tu sia offline</h1>
  <p>Non riusciamo a raggiungere Aura. Controlla la connessione a Internet e riprova.</p>
  <a href="/">Riprova</a>
</main>
</body>
</html>
`;
}
