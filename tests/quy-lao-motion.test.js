import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DURATION, FEET, TRIANGLES, VERTEX_COUNT, WIDTH, HEIGHT, fillMesh, sampleMotion,
} from '../ui/cot-dai/quy-lao/chuyen-dong-rig.js';

const rest = new Float32Array(VERTEX_COUNT * 4);
fillMesh(rest, sampleMotion('lang', 0));
const area = (mesh, a, b, c) => (mesh[b] - mesh[a]) * (mesh[c+1] - mesh[a+1])
  - (mesh[c] - mesh[a]) * (mesh[b+1] - mesh[a+1]);

test('hai động tác về đúng dáng Quan Sát khi hết lượt', () => {
  const mesh = new Float32Array(rest.length);
  for (const action of ['lang','tua']) {
    fillMesh(mesh, sampleMotion(action, DURATION));
    assert.deepEqual(mesh, rest);
  }
});

test('ba bàn chân giữ điểm tỳ và lưới không đảo trong hai động tác', () => {
  const mesh = new Float32Array(rest.length);
  const planted = FEET.map(([x,y]) => {
    let closest = 0;
    for (let i = 4; i < rest.length; i += 4) {
      if (Math.hypot(rest[i]-x,rest[i+1]-y) < Math.hypot(rest[closest]-x,rest[closest+1]-y)) closest = i;
    }
    return closest;
  });
  for (const action of ['lang','tua']) {
    for (let frame = 0; frame <= DURATION*120; frame++) {
      fillMesh(mesh, sampleMotion(action, frame/120));
      for (const i of planted) {
        assert.equal(mesh[i],rest[i]);
        assert.equal(mesh[i+1],rest[i+1]);
      }
      for (let i = 0; i < TRIANGLES.length; i += 3) {
        const [a,b,c] = [TRIANGLES[i]*4,TRIANGLES[i+1]*4,TRIANGLES[i+2]*4];
        assert(area(mesh,a,b,c) / area(rest,a,b,c) > 0.45);
      }
    }
  }
});

test('đổi thế tỳ dời mai rõ hơn nhịp thở mà giữ mã tọa độ ảnh', () => {
  const mesh = new Float32Array(rest.length);
  fillMesh(mesh, sampleMotion('tua',3.25));
  let changed = 0;
  for (let i = 0; i < mesh.length; i += 4) {
    assert(Math.abs(mesh[i+2]-rest[i]/WIDTH) < 1e-6);
    assert(Math.abs(mesh[i+3]-rest[i+1]/HEIGHT) < 1e-6);
    changed = Math.max(changed,mesh[i]-rest[i]);
  }
  assert(changed > 15 && changed < 35);
});
