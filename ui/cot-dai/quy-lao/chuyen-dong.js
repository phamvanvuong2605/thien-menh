import {
  DURATION, FEET, FRAME_RATE, HEIGHT, PADDING, TRIANGLES, VERTEX_COUNT, WIDTH, fillMesh, sampleMotion,
} from './chuyen-dong-rig.js';

function shader(gl, type, source) {
  const result = gl.createShader(type);
  gl.shaderSource(result, source);
  gl.compileShader(result);
  if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(result));
  return result;
}

function makeRenderer() {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', {alpha:true, antialias:false, depth:false, premultipliedAlpha:true});
  if (!gl) return null;
  const program = gl.createProgram();
  const vertex = shader(gl, gl.VERTEX_SHADER, `
    attribute vec2 position;
    attribute vec2 uv;
    varying vec2 coord;
    void main() {
      coord = uv;
      vec2 p = (position + vec2(${PADDING}.0)) / vec2(${WIDTH+2*PADDING}.0, ${HEIGHT+2*PADDING}.0);
      gl_Position = vec4(2.0 * p.x - 1.0, 1.0 - 2.0 * p.y, 0.0, 1.0);
    }`);
  const fragment = shader(gl, gl.FRAGMENT_SHADER, `
    precision mediump float;
    uniform sampler2D art;
    varying vec2 coord;
    void main() {
      if (coord.x < 0.0 || coord.x > 1.0 || coord.y < 0.0 || coord.y > 1.0) discard;
      gl_FragColor = texture2D(art, coord);
    }`);
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  gl.useProgram(program);
  const vertices = new Float32Array(VERTEX_COUNT * 4);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, vertices.byteLength, gl.DYNAMIC_DRAW);
  for (const [name, offset] of [['position',0],['uv',8]]) {
    const index = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, 2, gl.FLOAT, false, 16, offset);
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, TRIANGLES, gl.STATIC_DRAW);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return {
    get lost() { return gl.isContextLost(); },
    draw(source, st, width) {
      const w = Math.round(width * (WIDTH + 2 * PADDING) / WIDTH);
      const h = Math.round(width * (HEIGHT + 2 * PADDING) / WIDTH);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      fillMesh(vertices, st);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertices);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, TRIANGLES.length, gl.UNSIGNED_SHORT, 0);
      return canvas;
    },
  };
}

export function createMotionLab(root) {
  const box = document.createElement('section');
  box.className = 'ql-motion';
  box.setAttribute('aria-label', 'Đối chiếu chuyển động Quy Lão');
  box.innerHTML = `
    <h2>Quy Lão chuyển động</h2>
    <div class="ql-row" role="group" aria-label="Cách dựng">
      <button data-mode="a" aria-pressed="true">A · Sinh Tức</button>
      <button data-mode="b" aria-pressed="false">B · Lưới</button>
      <button data-mode="c" aria-pressed="false">C · 12 fps</button>
    </div>
    <div class="ql-row" role="group" aria-label="Động tác">
      <button data-action="lang" aria-pressed="true">Lắng nghe</button>
      <button data-action="tua" aria-pressed="false">Đổi thế tỳ</button>
    </div>
    <div class="ql-row">
      <button type="button" data-play>Phát</button>
      <button type="button" data-replay>Phát lại</button>
      <button type="button" data-feet aria-pressed="false">Điểm tỳ</button>
      <a href="?khac=6&amp;gio=15">Nhịp tự nhiên</a>
    </div>
    <label>Thời điểm <output>0,00 s</output>
      <input type="range" aria-label="Thời điểm trong động tác" min="0" max="${DURATION}" step="0.01" value="0">
    </label>
    <p data-status role="status">Đổi A/B/C tại cùng thời điểm. C lấy khung từ B.</p>`;
  root.append(box);
  const slider = box.querySelector('input');
  const output = box.querySelector('output');
  const status = box.querySelector('[data-status]');
  const modes = [...box.querySelectorAll('[data-mode]')];
  const actions = [...box.querySelectorAll('[data-action]')];
  const play = box.querySelector('[data-play]');
  let renderer, mode = 'a', action = 'lang', time = 0, playing = false, feet = false;
  let last = null, textTime = -1, grade = '', cache = new Map(), samples = [];

  function select(buttons, key, value) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset[key] === value));
  }
  function setPlaying(value) {
    playing = value;
    last = null;
    play.textContent = value ? 'Tạm dừng' : 'Phát';
  }
  box.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.mode) {
      const next = button.dataset.mode;
      if (next !== 'a' && renderer === undefined) {
        try { renderer = makeRenderer(); } catch { renderer = null; }
      }
      if (next !== 'a' && !renderer) {
        status.textContent = 'WebGL chưa khả dụng. A vẫn phát được.';
        return;
      }
      mode = next;
      samples = [];
      select(modes, 'mode', mode);
    } else if (button.dataset.action) {
      action = button.dataset.action;
      cache.clear();
      time = 0;
      last = null;
      select(actions, 'action', action);
    } else if ('play' in button.dataset) {
      if (time >= DURATION) time = 0;
      setPlaying(!playing);
    } else if ('replay' in button.dataset) {
      time = 0;
      setPlaying(true);
    } else if ('feet' in button.dataset) {
      feet = !feet;
      button.setAttribute('aria-pressed', String(feet));
    }
  });
  slider.addEventListener('input', () => {
    time = Number(slider.value);
    setPlaying(false);
  });

  return {
    step(now, eligible) {
      if (playing && eligible && last !== null) time = Math.min(DURATION, time + (now - last));
      last = eligible ? now : null;
      if (playing && time >= DURATION) setPlaying(false);
      const nextText = Math.round(time * 100);
      if (nextText !== textTime) {
        slider.value = time;
        output.value = (nextText / 100).toFixed(2).replace('.',',') + ' s';
        textTime = nextText;
      }
      const hint = eligible ? 'Đổi A/B/C tại cùng thời điểm. C lấy khung từ B.'
        : 'Chọn giờ ban ngày và tắt Bất động để phát động tác Quan Sát.';
      if (status.textContent !== hint && renderer !== null) status.textContent = hint;
      return eligible ? sampleMotion(action, time) : null;
    },
    paint(g, p, st, frame, width, gradeKey) {
      if (mode === 'a' || renderer?.lost || !st) return false;
      if (time === 0 || time === DURATION) return false;
      if (grade !== gradeKey) {
        grade = gradeKey;
        cache.clear();
      }
      let art;
      if (mode === 'b') {
        art = renderer.draw(frame(st.lid), st, Math.min(600, width));
      } else {
        const index = Math.min(DURATION * FRAME_RATE, Math.floor(time * FRAME_RATE + 1e-6));
        art = cache.get(index);
        if (!art) {
          const pose = sampleMotion(action, index / FRAME_RATE);
          const image = renderer.draw(frame(pose.lid), pose, 300);
          art = document.createElement('canvas');
          art.width = image.width;
          art.height = image.height;
          art.getContext('2d').drawImage(image, 0, 0);
          cache.set(index, art);
        }
      }
      const dx = p.w * PADDING / WIDTH, dy = p.h * PADDING / HEIGHT;
      g.drawImage(art, p.x - dx, p.y - dy, p.w + 2 * dx, p.h + 2 * dy);
      return true;
    },
    marks(g, p) {
      if (!feet) return;
      g.save();
      g.strokeStyle = '#e3fbe5';
      g.lineWidth = 1.5;
      g.setLineDash([2, 2]);
      for (const [x,y] of FEET) {
        g.beginPath();
        g.ellipse(p.x + p.w*x/WIDTH, p.y + p.h*y/HEIGHT, 7, 3, 0, 0, Math.PI*2);
        g.stroke();
      }
      g.restore();
    },
    record(ms) {
      if (samples.length < 400) samples.push(ms);
    },
    snapshot() { return {mode, action, time, playing, frames:cache.size, samples:[...samples]}; },
  };
}
