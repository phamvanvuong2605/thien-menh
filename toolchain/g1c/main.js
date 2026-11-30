import {groveTrees, metric, stepGrove, vector} from '../../game/grove-map.js';
import {duelAttacks} from '../../game/content.js';
import {createGroveFight} from '../../game/grove.js';
import {pathTrialStats} from '../../game/cultivation-paths.js';
import {drawGrove, groveCamera} from '../../ui/grove/paint.js';
import {arenaArt} from '../../ui/grove/arena-paint.js';
import {drawDuelActor} from '../../ui/grove/duel-paint.js';
import {duelFootprint} from '../../ui/grove/vfx.js';
import {picture, scenery} from '../../ui/world/artwork.js';
import {shadow} from '../../ui/world/lighting.js';
import {createTimeline} from '../lab/player.js';
import {loadBenchmarkSprite} from './sprite.js';

const canvas = document.querySelector('#grove');
const ctx = canvas.getContext('2d');
const notice = document.querySelector('#notice');
const actionLabel = document.querySelector('#action');
const viewButtons = [...document.querySelectorAll('[data-view]')];
const heightButtons = [...document.querySelectorAll('[data-height]')];
const prefab = new URL('./assets/g1c/', location.href);
const appearance = {style: 0, outfit: 'swordrobe'};
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const manual = new URLSearchParams(location.search).get('verify') === '1';
const start = {x: 624, y: 559};
const keys = new Set();
const actions = {idle: 'Thủ kiếm', run: 'Chạy', slash: 'Chém kiếm', dodge: 'Né tránh'};
const bindings = {KeyA: 'ArrowLeft', KeyD: 'ArrowRight', KeyW: 'ArrowUp', KeyS: 'ArrowDown',
  ArrowLeft: 'ArrowLeft', ArrowRight: 'ArrowRight', ArrowUp: 'ArrowUp', ArrowDown: 'ArrowDown'};
const step = 1 / 60;
const runPace = 174;
let view = 'canvas', targetHeight = 132;

async function init() {
  const response = await fetch(new URL('motion.json', prefab));
  if (!response.ok) throw new Error('Cần dựng tài sản G1c trước khi mở bãi thử.');
  const metadata = await response.json();
  const [sprite] = await Promise.all([loadBenchmarkSprite(metadata, prefab),
    ...[arenaArt(), picture('/assets/grove/wolf-life.webp'), ...groveTrees.map(tree => scenery(tree.art))]
      .map(image => image.decode())]);
  const fight = createGroveFight(pathTrialStats('sword'), 'patrol');
  fight.reconstruct = true;
  const hero = fight.hero;
  const wolf = fight.foes.find(foe => foe.id === 'wolf');
  fight.foes = [wolf];
  Object.assign(wolf, {x: 746, y: 476, mirror: true});
  let timeline, yaw, clock, requested, cells;
  let last = 0, accumulation = 0;
  const webgl = document.createElement('canvas');
  webgl.width = webgl.height = 384;
  let model;

  function reset() {
    timeline = createTimeline(metadata, reduced ? 0 : .13);
    Object.assign(hero, start, {face: {x: 0, y: 1}});
    clock = 0;
    yaw = 0;
    keys.clear();
    requested = null;
    accumulation = 0;
  }
  reset();

  function speedTick() {
    const down = (...codes) => Number([...keys].some(key => codes.includes(bindings[key])));
    const movement = vector(down('ArrowRight') - down('ArrowLeft'), down('ArrowDown') - down('ArrowUp'));
    const running = !!(movement.x || movement.y);
    let active = timeline.sample().at(-1);
    if (active.name === 'idle' || active.name === 'run') {
      if (running) hero.face = movement;
      timeline.choose(requested ?? (running ? 'run' : 'idle'));
      active = timeline.sample().at(-1);
    }
    requested = null;
    // The sidestep has a short displacement phase before recovery.
    const pace = active.name === 'run' ? runPace : active.name === 'dodge' && active.progress >= .18 && active.progress <= .56 ? 275 : 0;
    if (pace) Object.assign(hero, stepGrove(hero, hero.face, pace * step, hero.radius, [wolf]));
    const timeScale = active.name === 'dodge' ? 1.48 : active.name === 'slash' ? 1.18 : 1;
    timeline.advance(step * timeScale, running ? 'run' : 'idle');
    const goal = Math.atan2(hero.face.x, hero.face.y);
    const offset = Math.atan2(Math.sin(goal - yaw), Math.cos(goal - yaw));
    yaw += reduced ? offset : offset * .36;
    clock += step;
  }

  function danger(ctx) {
    ctx.save();
    const {travel, reach} = duelAttacks.wolfPounce;
    const heading = vector(-.72, .68);
    const point = {x: wolf.x + heading.x * travel, y: wolf.y + heading.y * travel * .72};
    duelFootprint(ctx, {point, radius: reach, shape: 'circle'});
    ctx.fillStyle = '#8f412333';
    ctx.strokeStyle = '#dca082ad';
    ctx.lineWidth = 1.5;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function render() {
    const tracks = timeline.sample();
    const active = tracks.at(-1);
    const zoom = targetHeight / 92;
    const camera = groveCamera(canvas.width, canvas.height, hero, 0, zoom, .67);
    const size = 92 / metadata.referencePixels * metadata.size;
    const source = view === 'babylon' && model ? webgl : sprite.canvas;
    if (source === webgl) {
      model.face(yaw);
      model.draw(tracks);
      cells = [];
    } else cells = sprite.draw(tracks, yaw);
    const [x, y] = metadata.anchor.map(value => value * size / metadata.size);
    drawGrove(ctx, canvas.width, canvas.height, camera, fight, appearance, [], clock, {
      full: true, animated: false, marks: danger,
      actor(context, entity, field, look, time, animated, poseTime, point) {
        if (entity !== hero) { drawDuelActor(context, entity, field, look, time, animated, poseTime, point); return; }
        shadow(context, 21, 6.5, .84);
        context.drawImage(source, -x, -y, size, size);
      }
    });
    if (actionLabel.dataset.action !== active.name) {
      actionLabel.dataset.action = active.name;
      actionLabel.textContent = actions[active.name];
    }
    return camera;
  }

  function setView(next) {
    if (next === 'babylon' && !model) return;
    view = next;
    for (const button of viewButtons) button.setAttribute('aria-pressed', String(button.dataset.view === view));
  }
  function setHeight(next) {
    targetHeight = next;
    for (const button of heightButtons) button.setAttribute('aria-pressed', String(Number(button.dataset.height) === targetHeight));
  }
  function input(code, held) {
    if (Object.hasOwn(bindings, code)) {
      if (held) keys.add(code);
      else keys.delete(code);
    }
  }
  function clear() { keys.clear(); requested = null; last = 0; }
  function choose(name) { requested = name; }
  function onClick(button, command) {
    button.addEventListener('click', event => {
      command();
      if (event.detail > 0) button.blur();
    });
  }
  for (const button of viewButtons) onClick(button, () => setView(button.dataset.view));
  for (const button of heightButtons) onClick(button, () => setHeight(Number(button.dataset.height)));
  for (const button of document.querySelectorAll('[data-move]')) onClick(button, () => choose(button.dataset.move));
  for (const button of document.querySelectorAll('[data-key]')) {
    const code = button.dataset.key;
    button.addEventListener('pointerdown', event => { button.setPointerCapture(event.pointerId); input(code, true); });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(type, () => input(code, false));
  }
  onClick(document.querySelector('#reset'), reset);
  window.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.target.closest?.('input,textarea,select,[contenteditable]')) return;
    if (Object.hasOwn(bindings, event.code)) {
      event.preventDefault();
      input(event.code, true);
    }
    if (event.code === 'KeyJ' && !event.repeat) choose('slash');
    if (event.code === 'Space' && !event.target.closest?.('button')) {
      event.preventDefault();
      if (!event.repeat) choose('dodge');
    }
  });
  window.addEventListener('keyup', event => input(event.code, false));
  window.addEventListener('blur', clear);
  document.addEventListener('visibilitychange', clear);

  function frame(time) {
    const elapsed = last ? Math.min((time - last) / 1000, .25) : 0;
    last = time;
    if (!document.hidden) {
      accumulation += elapsed;
      while (accumulation >= step) { speedTick(); accumulation -= step; }
      render();
    }
    requestAnimationFrame(frame);
  }
  render();
  notice.textContent = 'Canvas sẵn sàng · Đang nạp Babylon.js…';
  if (!manual) requestAnimationFrame(frame);
  if (manual) {
    globalThis.inspectG1c = {
      reset, setView, setHeight,
      advance(ticks = 1) { for (let i = 0; i < ticks; i++) speedTick(); return render(); },
      sample() {
        return {view, targetHeight, yaw, cells, tracks: timeline.sample(), x: hero.x, y: hero.y,
          distanceToWolf: metric(hero, wolf), model: model?.inspect(), ready: !!model};
      },
      pixelBounds() {
        const source = view === 'canvas' ? sprite.canvas : webgl;
        const read = document.createElement('canvas');
        read.width = source.width; read.height = source.height;
        const context = read.getContext('2d', {willReadFrequently: true});
        if (view === 'babylon' && model) model.draw(timeline.sample());
        context.drawImage(source, 0, 0);
        const bytes = context.getImageData(0, 0, read.width, read.height).data;
        let top = read.height, bottom = 0;
        for (let y = 0; y < read.height; y++) for (let x = 0; x < read.width; x++) {
          if (bytes[(y * read.width + x) * 4 + 3] > 24) { top = Math.min(top, y); bottom = Math.max(bottom, y + 1); }
        }
        return Math.max(0, bottom - top) * metadata.size / read.height * targetHeight / metadata.referencePixels;
      }
    };
  }
  try {
    const {createModel} = await import('../lab/model.js');
    model = await createModel(webgl, metadata, {source: new URL('samurai.glb', prefab).href, observe: false});
    viewButtons[1].disabled = false;
    notice.textContent = 'Hai trình kết xuất dùng chung địa hình, vị trí và nhịp động tác.';
  } catch (error) {
    notice.textContent = 'Canvas sẵn sàng. Babylon.js không mở được · ' + error.message;
  }
}

init().catch(error => { notice.textContent = error.message; });
