import {tieuDuyenEncounters} from '../game/content.js';
import {button, esc} from './markup.js';

const stylesheet = new URL('./tieu-duyen.css', import.meta.url);

export async function mountTieuDuyen() {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = stylesheet.href;
  await new Promise(resolve => {
    css.onload = css.onerror = resolve;
    document.head.append(css);
  });

  const dialog = document.querySelector('#dialog');
  const root = document.createElement('div');
  root.className = 'td-shell';
  root.innerHTML = `
    <header class="td-top">
      <div class="td-brand"><img src="/assets/crest.svg" width="34" height="34" alt="">Thiên Mệnh <span>Tiểu Duyên</span></div>
      <a class="td-return" href="/">Về Thiên Mệnh <span aria-hidden="true">↗</span></a>
      ${button('Cáo từ', 'leave', 'class="td-return" hidden')}
    </header>
    <main class="td-stage" aria-labelledby="td-title">
      <section class="td-frame" aria-labelledby="td-title">
        <div class="td-frame-top">
          <p class="td-location">Tây Lĩnh · Thính Vũ Đình</p>
          <span class="td-weather"><span aria-hidden="true">◈</span> Mưa chiều</span>
        </div>
        <p class="td-art-note">Chờ tranh gốc Thính Vũ Đình</p>
        <div class="td-title-block">
          <h1 id="td-title">Tiểu Duyên</h1>
          <p>Một chén trà, một lời đạo</p>
        </div>
      </section>
    </main>`;

  dialog.classList.add('td-dialog');
  dialog.removeAttribute('aria-label');
  dialog.setAttribute('aria-labelledby', 'td-heading');
  root.querySelector('main').append(dialog);
  document.body.classList.add('td-mode');
  document.body.replaceChildren(root);
  document.title = 'Tiểu Duyên — Thiên Mệnh';

  const leave = root.querySelector('[data-action="leave"]');
  const returnLink = root.querySelector('a');
  let encounter;

  function show(content, inside, focusTarget = '#td-heading') {
    leave.hidden = !inside;
    returnLink.hidden = inside;
    dialog.innerHTML = `<article class="td-panel">${content}</article>`;
    if (!dialog.open) dialog.show();
    if (focusTarget) dialog.querySelector(focusTarget).focus();
  }

  function arrival(focus = true) {
    encounter = undefined;
    show(`
      <div>
        <p class="td-kicker">Bên hiên đình</p>
        <h2 id="td-heading" tabindex="-1">Thính Vũ Đình</h2>
        <p class="td-narration">Cuối lối đá, một mái đình nép dưới cây tùng. Qua màn mưa, bạn thấy ánh đèn ấm và một người đang châm nước.</p>
      </div>
      <div class="td-invitation">
        <p class="td-speaker">Vô Danh Lão Nhân</p>
        <p class="td-voice">“Đứng đấy thì ướt cả vai. Lại đây, ấm vừa sôi.”</p>
      </div>
      ${button('Bước vào đình <span aria-hidden="true">→</span>', 'enter', 'class="primary td-primary"')}`, false, focus ? '#td-heading' : null);
  }

  function gatherings() {
    encounter = undefined;
    const items = tieuDuyenEncounters.map(({title, teaser}, index) => `
      <li><button type="button" class="td-choice" data-action="meet" data-index="${index}">
        <span><strong>${esc(title)}</strong><small>${esc(teaser)}</small></span><span aria-hidden="true">→</span>
      </button></li>`).join('');
    show(`
      <div><p class="td-kicker">Thính Vũ Đình</p>
      <h2 id="td-heading" tabindex="-1">Chọn cuộc hội ngộ</h2></div>
      <ul class="td-options">${items}</ul>`, true);
  }

  function conversation(response) {
    const beat = response ?? encounter;
    const actions = response
      ? button('Chọn cuộc hội ngộ khác <span aria-hidden="true">→</span>', 'enter', 'class="primary td-primary"')
      : `<ul class="td-options">${encounter.choices.map(({label}, index) => `
          <li>${button(`${esc(label)} <span aria-hidden="true">→</span>`, 'answer', `class="td-choice" data-index="${index}"`)}</li>`).join('')}</ul>`;

    show(`
      <div><p class="td-kicker">Cuộc hội ngộ</p>
      <h2 id="td-heading" tabindex="-1">${esc(encounter.title)}</h2>
      ${response ? `<p class="td-selection">${esc(response.label)}</p>` : ''}
      <p class="td-narration"${response ? ' tabindex="-1"' : ''}>${esc(beat.scene)}</p></div>
      <div class="td-invitation">
        <p class="td-speaker">Vô Danh Lão Nhân</p>
        <p class="td-voice">“${esc(beat.line)}”</p>
      </div>
      ${actions}`, true, response ? '.td-narration' : '#td-heading');
  }

  root.addEventListener('click', event => {
    const control = event.target.closest('button[data-action]');
    if (!control) return;
    const {action, index} = control.dataset;
    if (action === 'enter') gatherings();
    if (action === 'meet') {
      encounter = tieuDuyenEncounters[index];
      conversation();
    }
    if (action === 'answer') conversation(encounter.choices[index]);
    if (action === 'leave') arrival();
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !leave.hidden) {
      event.preventDefault();
      arrival();
    }
  });

  arrival(false);
}
