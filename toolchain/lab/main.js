import {createSprite, createTimeline, labels, transitionDuration} from './player.js';

const buttons = [...document.querySelectorAll('[data-action]')];
const pause = document.querySelector('#pause');
const notice = document.querySelector('#notice');
const progress = document.querySelector('#progress');
const now = document.querySelector('#now');
const spriteCanvas = document.querySelector('#sprite');
const spriteState = document.querySelector('#sprite-state');
const modelState = document.querySelector('#model-state');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let playing = !reduced;
const updatePause = () => { pause.textContent = playing ? 'Tạm dừng' : 'Phát'; };
updatePause();

try {
  const response = await fetch('./assets/motion.json');
  if (!response.ok) throw Error('Thiếu dữ liệu động tác.');
  const metadata = await response.json();
  const atlas = new Image();
  atlas.src = './assets/atlas.webp';
  await atlas.decode();
  const sprite = createSprite(spriteCanvas, atlas, metadata);
  spriteState.textContent = metadata.atlas.frames + ' khung · ' + metadata.spriteFps + ' khung/giây';
  let model;
  import('./model.js').then(({createModel}) => createModel(document.querySelector('#model'), metadata)).then(viewport => {
    model = viewport;
    modelState.textContent = metadata.glb.joints + ' khớp · Kiếm theo bàn tay phải';
  }).catch(error => {
    modelState.textContent = 'Không mở được khung 3D. ' + error.message;
    modelState.dataset.failed = 'true';
  });

  const timeline = createTimeline(metadata, reduced ? 0 : transitionDuration);
  const choose = name => {
    timeline.choose(name);
    if (!playing) { playing = true; updatePause(); }
  };
  const toggle = () => { playing = !playing; updatePause(); };
  for (const button of buttons) button.addEventListener('click', () => choose(button.dataset.action));
  pause.addEventListener('click', toggle);
  window.addEventListener('keydown', event => {
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey || event.target.closest?.('button,input,select,textarea')) return;
    const name = Object.keys(labels)[Number(event.key) - 1];
    if (name) choose(name);
    if (event.code === 'Space') { event.preventDefault(); toggle(); }
  });

  let last = 0, tracks = [], cells = [], snapshot;
  let frameCount = 0, lastActive = '';
  const render = time => {
    const dt = last ? Math.min((time - last) / 1000, .065) : 0;
    last = time;
    if (playing && !document.hidden) timeline.advance(dt);
    tracks = timeline.sample();
    const active = tracks.at(-1);
    cells = sprite.draw(tracks);
    model?.draw(tracks);
    frameCount++;
    progress.value = active.progress;
    if (lastActive !== active.name) {
      now.textContent = labels[active.name];
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.action === active.name));
      lastActive = active.name;
    }
    snapshot = () => ({frameCount, tracks, cells, playing, model: model?.inspect()});
    requestAnimationFrame(render);
  };
  globalThis.inspectMotionLab = () => snapshot?.();
  requestAnimationFrame(render);
} catch (error) {
  notice.textContent = error.message;
  for (const control of [...buttons, pause]) control.disabled = true;
}
