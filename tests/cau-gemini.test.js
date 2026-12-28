import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseLine} from '../game/doc-viec.js';

// Thời điểm gốc cố định theo phiếu [Việc G-01]: 07:00 sáng Thứ Hai 28/12/2026.
const NOW = new Date(2026, 11, 28, 7);
const ROWS = JSON.parse(readFileSync(new URL('./cau-gemini.json', import.meta.url), 'utf8'));

const norm = s => String(s ?? '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('vi');
const sameDays = (a, b) => JSON.stringify([...(a ?? [])].sort((x, y) => x - y)) === JSON.stringify([...(b ?? [])].sort((x, y) => x - y));
const hasDiacritic = s => /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(s);
const shorthandRe = /\b(t[2-7]|cn|hnay|ngmai|trc|dl|btvn|cty|bv|ck|cf|vs|\d+p|\d+g(?:\d+)?|\d+h\d*)\b/i;
const twoAnchorRe = /(\d{1,2}\s*[hg:]\d*\s*(?:-|tới|đến)\s*\d{1,2}\s*[hg:]\d*|từ\s+[\p{L}\d/]+\s+(?:đến|tới)|(?:ngày|thứ|t[2-7]|cn|mai|nay|mốt|ni|mơi)\b.*\b(?:trước|trc|đến|tới|cho buổi hẹn|cho kịp)\b|\b(?:trước|trc)\b.*(?:\d{1,2}\/\d{1,2}|tuần sau))/iu;

function checkRow(row) {
  const got = parseLine(row.cau, NOW);
  const diffs = [];
  if (row.ten !== undefined && norm(got.title) !== norm(row.ten)) diffs.push(`ten: ${JSON.stringify(got.title)} != ${JSON.stringify(row.ten)}`);
  if (row.ngay !== undefined && got.day !== row.ngay) diffs.push(`ngay: ${JSON.stringify(got.day)} != ${JSON.stringify(row.ngay)}`);
  if (row.gio !== undefined && got.at !== row.gio) diffs.push(`gio: ${got.at} != ${row.gio}`);
  if (row.phut !== undefined && got.minutes !== row.phut) diffs.push(`phut: ${got.minutes} != ${row.phut}`);
  if (row.han !== undefined && (got.due ?? '') !== row.han) diffs.push(`han: ${JSON.stringify(got.due)} != ${JSON.stringify(row.han)}`);
  if (row.han_gio !== undefined && got.by !== row.han_gio) diffs.push(`han_gio: ${got.by} != ${row.han_gio}`);
  if (row.bat_dau !== undefined && (got.start ?? '') !== row.bat_dau) diffs.push(`bat_dau: ${JSON.stringify(got.start)} != ${JSON.stringify(row.bat_dau)}`);
  if (row.lap !== undefined && got.period !== row.lap) diffs.push(`lap: ${JSON.stringify(got.period)} != ${JSON.stringify(row.lap)}`);
  if (row.cach !== undefined && got.repeatEvery !== row.cach) diffs.push(`cach: ${got.repeatEvery} != ${row.cach}`);
  if (row.thu !== undefined && !sameDays(got.weekdays, row.thu)) diffs.push(`thu: ${JSON.stringify(got.weekdays)} != ${JSON.stringify(row.thu)}`);
  return {got, diffs};
}

test('Bộ 120 câu độc lập của Gemini đủ chỉ tiêu phân bố, không trùng và không chứa số điện thoại', () => {
  assert.equal(ROWS.length, 120);
  assert.equal(new Set(ROWS.map(r => norm(r.cau))).size, 120, 'Không được trùng câu');
  const groups = {};
  const regions = {};
  let unaccented = 0, shorthand = 0, twoAnchors = 0, ambiguous = 0;
  for (const row of ROWS) {
    assert.ok(!/\b0\d{8,10}\b/.test(row.cau), 'Không được chứa số điện thoại: ' + row.cau);
    groups[row.nhom] = (groups[row.nhom] ?? 0) + 1;
    regions[row.vung] = (regions[row.vung] ?? 0) + 1;
    if (!hasDiacritic(row.cau)) unaccented++;
    if (shorthandRe.test(row.cau)) shorthand++;
    if (twoAnchorRe.test(row.cau)) twoAnchors++;
    if (row.mo_ho) {
      ambiguous++;
      assert.ok(Array.isArray(row.nghia_chap_nhan) && row.nghia_chap_nhan.length >= 2, 'Câu mơ hồ cần >=2 nghĩa chấp nhận được: ' + row.cau);
    }
  }
  for (const g of ['công sở', 'sinh viên', 'việc nhà và con cái', 'buôn bán', 'sức khỏe', 'hẹn hò']) {
    assert.equal(groups[g], 20, `Nhóm "${g}" phải đủ 20 câu`);
  }
  assert.ok(unaccented >= 20, `Cần >=20 câu không dấu, hiện có ${unaccented}`);
  assert.ok(shorthand >= 15, `Cần >=15 câu viết tắt, hiện có ${shorthand}`);
  assert.ok((regions.nam ?? 0) + (regions.trung ?? 0) >= 15, `Cần >=15 câu miền Nam/Trung, hiện có ${(regions.nam ?? 0) + (regions.trung ?? 0)}`);
  assert.ok(twoAnchors >= 15, `Cần >=15 câu hai mốc giờ/ngày, hiện có ${twoAnchors}`);
  assert.ok(ambiguous >= 10, `Cần >=10 câu mơ hồ, hiện có ${ambiguous}`);
});

test('Đánh giá độc lập parseLine trên 120 câu (108 câu rõ nghĩa, 12 câu mơ hồ); dấu dang_sai phải hỏng ngay nếu câu đã đọc đúng', t => {
  let ok = 0, failWarn = 0, failSilent = 0, ambiguous = 0;
  for (let i = 0; i < ROWS.length; i++) {
    const row = ROWS[i];
    const {got, diffs} = checkRow(row);
    if (row.mo_ho) {
      ambiguous++;
      assert.equal(typeof got.title, 'string');
      continue;
    }
    if (row.dang_sai) {
      assert.ok(diffs.length > 0, `Câu #${i + 1} "${row.cau}" đang mang dấu dang_sai nhưng nay đã đọc đúng — hãy gỡ dấu dang_sai!`);
      const warned = Boolean(got.doubt?.length || got.inputError);
      if (warned) failWarn++;
      else failSilent++;
    } else {
      assert.deepEqual(diffs, [], `Câu #${i + 1} "${row.cau}" đọc sai:\n  ${diffs.join('\n  ')}`);
      ok++;
    }
  }
  t.diagnostic(`Kết quả bộ 120 câu độc lập (mốc 2026-12-28 07:00): đúng ${ok}/${ok + failWarn + failSilent}, sai có báo ${failWarn}, sai im lặng ${failSilent}, mơ hồ (không tính điểm) ${ambiguous}.`);
  assert.equal(ok + failWarn + failSilent + ambiguous, 120);
});
