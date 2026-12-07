export const DURATION = 8;
export const FRAME_RATE = 12;
export const WIDTH = 600;
export const HEIGHT = 370;
export const FEET = [[34, 264], [350, 297], [548, 287]];

// t, shift towards the forefeet, sink, neck pitch, neck reach, eyelid
const SCORES = {
  lang: [
    [0,0,0,0,0,0], [0.65,0,0,0,0,0], [0.87,0,0,-0.5,0,0.8],
    [1.03,0,0,-1,0,0], [1.55,-3,2,1.5,-2,0.04], [2.35,8,3,-5.4,8,0.04],
    [3.25,9,4,-5.9,9,0.06], [4.2,9,4,-5.6,9,0.08], [4.85,6,3,-3,7,0.16],
    [5.65,2,1,0.8,2,0.12], [6.25,-0.6,0,0.5,0,0],
    [6.9,0,0,0,0,0], [8,0,0,0,0,0],
  ],
  tua: [
    [0,0,0,0,0,0], [0.8,0,0,0,0,0], [1.45,-5,5,3,-4,0.32],
    [2.65,14,9,5,6,0.37], [3.25,16,7,2.5,8,0.16], [4.25,16,7,1.6,8,0.08],
    [5,13,9,2,5,0.15], [6.15,1,1,-1.5,1,0.05], [6.65,-1,-1,-0.35,0,0],
    [7.15,0,0,0,0,0], [8,0,0,0,0,0],
  ],
};

function smooth(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function channel(score, t, i) {
  if (t <= 0) return score[0][i];
  const end = score.findIndex(key => key[0] >= t);
  if (end < 1) return score.at(-1)[i];
  const a = score[end - 1], b = score[end];
  return a[i] + (b[i] - a[i]) * smooth(a[0], b[0], t);
}

export function sampleMotion(action, time) {
  const score = SCORES[action] ?? SCORES.lang;
  const breath = Math.sin(Math.PI * Math.max(0, Math.min(DURATION, time)) / DURATION) ** 2;
  return {
    shift: channel(score, time, 1), sink: channel(score, time, 2),
    pitch: channel(score, time, 3), reach: channel(score, time, 4),
    lid: channel(score, time, 5), breath,
    follow: channel(score, time - 0.27, 4) - channel(score, time, 4),
  };
}

const COLS = 40, ROWS = 25, PAD = 24;
const mesh = [];
const indices = [];
for (let row = 0; row <= ROWS; row++) {
  for (let col = 0; col <= COLS; col++) {
    const x = -PAD + (WIDTH + 2 * PAD) * col / COLS;
    const y = -PAD + (HEIGHT + 2 * PAD) * row / ROWS;
    // Each foot keeps a rigid contact patch and blends into its loaded shoulder.
    const plant = FEET.reduce((weight, [fx, fy]) => {
      const distance = Math.hypot((x - fx) / (fx === 350 ? 78 : 71), (y - fy) / 46);
      return Math.min(weight, smooth(0.58, 1.31, distance));
    }, 1);
    const body = (1 - smooth(170, 313, y)) * plant;
    const head = smooth(376, 442, x) * (1 - smooth(127, 245, y)) * plant;
    const beard = smooth(442, 485, x) * smooth(158, 242, y) * (1 - smooth(245, 298, y)) * plant;
    const cloth = (1 - smooth(142, 206, x)) * smooth(255, 348, y) * plant;
    mesh.push({x, y, body, head, beard, cloth});
    if (row < ROWS && col < COLS) {
      const i = row * (COLS + 1) + col;
      indices.push(i, i + 1, i + COLS + 1, i + 1, i + COLS + 2, i + COLS + 1);
    }
  }
}

export const TRIANGLES = new Uint16Array(indices);
export const VERTEX_COUNT = mesh.length;
export const PADDING = PAD;

export function fillMesh(output, st) {
  const rad = st.pitch * Math.PI / 180;
  const cos = Math.cos(rad), sin = Math.sin(rad);
  for (let i = 0; i < mesh.length; i++) {
    const {x,y,body,head,beard,cloth} = mesh[i];
    const dx = x - 425, dy = y - 165;
    const shift = body * st.shift + head * (dx * (cos - 1) - dy * sin + st.reach);
    const sink = body * (st.sink + st.shift * (x - 230) / 930 - 2.5 * st.breath);
    const tilt = head * (dx * sin + dy * (cos - 1));
    output[i * 4] = x + shift + st.follow * (beard * 0.69 + cloth * 0.42);
    output[i * 4 + 1] = y + sink + tilt + st.follow * cloth * 0.32;
    output[i * 4 + 2] = x / WIDTH;
    output[i * 4 + 3] = y / HEIGHT;
  }
}
