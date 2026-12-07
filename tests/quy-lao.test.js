// ART LAB 3.1 · Quy Lão Hiện Hình: tư thế theo giờ, tỷ lệ mai giữa hai tư thế, neo trong khung.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {poseAt,placement,POSES,SCALES} from '../ui/cot-dai/quy-lao/hien-hinh.js';
import {layout} from '../ui/cot-dai/linh-canh/scene-hoa-hinh.js';

test('Quy Lão ngủ từ 20h đến trước 5h, thức phần còn lại', () => {
  for (const h of [20, 22, 23.9, 0, 3, 4.99]) assert.equal(poseAt(h), 'an-mien', String(h));
  for (const h of [5, 6, 12, 17, 18.5, 19.99]) assert.equal(poseAt(h), 'quan-sat', String(h));
});

test('mai giữ cùng bề ngang giữa Quan Sát và An Miên ở mọi tỷ lệ', () => {
  const L = layout(1440, 900, {w: 434, h: 0});
  for (const k of Object.keys(SCALES)) {
    const a = placement(L, 'quan-sat', k), b = placement(L, 'an-mien', k);
    assert.ok(Math.abs(a.shellPx - b.shellPx) < 0.01);
    assert.ok(Math.abs(a.w / L.stage.w - SCALES[k]) < 0.002, `${k}: ${a.w / L.stage.w}`);
  }
});

test('Quy Lão đứng trong vùng cảnh, không lọt sau Linh Quyển, ở desktop và điện thoại', () => {
  for (const [w, h, panel] of [[1440, 900, {w: 434, h: 0}], [1280, 720, {w: 434, h: 0}], [1920, 1080, {w: 434, h: 0}], [390, 844, {w: 0, h: 404}], [360, 740, {w: 0, h: 355}]]) {
    const L = layout(w, h, panel);
    for (const pose of Object.keys(POSES)) for (const k of Object.keys(SCALES)) {
      const p = placement(L, pose, k), P = POSES[pose];
      const shellLeft = p.x + P.shell[0] * p.w, shellRight = p.x + P.shell[1] * p.w;
      assert.ok(shellLeft >= -0.06 * p.w, `${w}x${h} ${pose} ${k} mai lệch trái ${shellLeft}`);
      assert.ok(shellRight <= L.stage.w, `${w}x${h} ${pose} ${k} mai vượt vùng cảnh`);
      assert.ok(p.ay <= L.stage.h, `${w}x${h} ${pose} ${k} chân dưới mép cảnh`);
    }
  }
});

test('tài sản chạy dùng nguyên byte dẫn xuất ART LAB 01 và nguyên bản khớp MANIFEST', () => {
  const sha = f => createHash('sha256').update(readFileSync(new URL('../assets/quy-lao/' + f, import.meta.url))).digest('hex');
  assert.equal(sha('hien-hinh/quan-sat.png'), sha('originals/04-kiem-chung-tam/QL-T03-Quan-Sat-alpha-tam.png'));
  assert.equal(sha('hien-hinh/an-mien.png'), sha('originals/04-kiem-chung-tam/QL-T02-An-Mien-alpha-tam.png'));
  const rows = readFileSync(new URL('../assets/quy-lao/originals/MANIFEST.tsv', import.meta.url), 'utf8').trim().split('\n').slice(1);
  assert.equal(rows.length, 16);
  for (const row of rows) {
    const [file, , , hash] = row.split('\t');
    assert.equal(sha('originals/' + file), hash, file);
  }
});
