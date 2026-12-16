import { html, esc } from '../lib/html.mjs';
import { button, sectionHead, pageHero, staffGrid } from '../components/ui.mjs';
import { staff, timeline } from '../data/content.mjs';

export const page = {
  output: 'timeline.html',
  title: 'La storia di Aura, dal 2022 a oggi',
  description: 'Da un bot Discord creato da due amici nel 2022 a un ecosistema di app open source: le tappe di Aura Studio Italia.',
  sitemap: true,
};

export function render() {
  return html`
  ${pageHero({
    kicker: 'Dal 2022 a oggi',
    title: 'La nostra <span class="grad">storia</span>',
    lead: 'Dalle prime righe di codice scritte per passione a un ecosistema di app usate ogni giorno. Ecco le tappe che ci hanno portato fin qui, nomi cambiati compresi.',
    shape: 'sunny',
    iconName: 'history',
  })}

  <section class="section-tight wrap" aria-labelledby="titolo-tappe">
    <h2 class="visually-hidden" id="titolo-tappe">Le tappe</h2>
    <ol class="timeline" role="list">
      ${timeline.map((t, i) => html`
      <li class="timeline-item reveal">
        <span class="timeline-dot${i === timeline.length - 1 ? ' is-current' : ''}" aria-hidden="true"></span>
        <article class="card card-filled timeline-card">
          <p class="chip chip-tag"><time datetime="${t.datetime}">${esc(t.date)}</time></p>
          <h3 class="title-l">${esc(t.title)}</h3>
          <p>${esc(t.text)}</p>
        </article>
      </li>`)}
    </ol>
  </section>

  <section class="section wrap" aria-labelledby="titolo-staff">
    ${sectionHead({ id: 'titolo-staff', kicker: 'Il presente', title: 'Chi porta avanti Aura oggi', center: true })}
    ${staffGrid(staff)}
    <div class="actions is-center">
      ${button({ label: 'Conosci lo staff', href: '/staff.html', variant: 'tonal', iconEnd: 'arrow_forward' })}
    </div>
  </section>`;
}
