// Việc G-05: bộ 100 câu mù thứ hai đánh giá độc lập bộ đọc game/doc-viec.js sau khi sửa G-01.
// Bộ đề tests/cau-gemini-2.json được khóa và đẩy tại 64805ef7f4ae926e9e50c7e1f43ec65af37cabc6 trước khi chạy lần đầu.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseLine } from '../game/doc-viec.js';

const G1_ROWS = JSON.parse(readFileSync(new URL('./cau-gemini.json', import.meta.url), 'utf8'));
const ROWS = JSON.parse(readFileSync(new URL('./cau-gemini-2.json', import.meta.url), 'utf8'));

const norm = s => String(s ?? '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('vi');
const sameDays = (a, b) => JSON.stringify([...(a ?? [])].sort((x, y) => x - y)) === JSON.stringify([...(b ?? [])].sort((x, y) => x - y));
// Dựng Date theo giờ địa phương để kết quả đồng nhất ở mọi múi giờ (VN, UTC, New York, Kiritimati).
function parseMoc(iso) {
  const [d, t] = iso.split('T');
  const [y, mo, da] = d.split('-').map(Number);
  const [h, mi, se] = t.split(':').map(Number);
  return new Date(y, mo - 1, da, h, mi, se);
}

function checkDirect(row, got) {
  const diffs = [];
  if (norm(got.title) !== norm(row.ten)) diffs.push(`ten: ${JSON.stringify(got.title)} != ${JSON.stringify(row.ten)}`);
  const expLap = row.lap ?? 'once';
  if (got.period !== expLap) diffs.push(`lap: ${JSON.stringify(got.period)} != ${JSON.stringify(expLap)}`);
  if (row.thu !== undefined && !sameDays(got.weekdays, row.thu)) diffs.push(`thu: ${JSON.stringify(got.weekdays)} != ${JSON.stringify(row.thu)}`);
  if (row.han !== undefined) {
    if ((got.due ?? '') !== row.han) diffs.push(`han: ${JSON.stringify(got.due)} != ${JSON.stringify(row.han)}`);
  } else if (got.due) {
    diffs.push(`han: ${JSON.stringify(got.due)} != ""`);
  }
  if (row.han_gio !== undefined) {
    if (got.by !== row.han_gio) diffs.push(`han_gio: ${got.by} != ${row.han_gio}`);
  } else if (got.by !== null) {
    diffs.push(`han_gio: ${got.by} != null`);
  }
  if (row.ngay !== undefined) {
    if (got.day !== row.ngay) diffs.push(`ngay: ${JSON.stringify(got.day)} != ${JSON.stringify(row.ngay)}`);
  } else if (row.phan === 2 && !got.dayGuess && got.day) {
    diffs.push(`ngay_tu_bia: ${JSON.stringify(got.day)}`);
  }
  if (row.gio !== undefined) {
    if (got.at !== row.gio) diffs.push(`gio: ${got.at} != ${row.gio}`);
  } else if (got.at !== null) {
    diffs.push(`gio: ${got.at} != null`);
  }
  if (row.phut !== undefined) {
    if (got.minutes !== row.phut) diffs.push(`phut: ${got.minutes} != ${row.phut}`);
  } else if (got.minutes !== 0) {
    diffs.push(`phut: ${got.minutes} != 0`);
  }
  return diffs;
}

function matchMeaning(got, m) {
  const expLap = m.lap ?? 'once';
  if (got.period !== expLap) return false;
  if (m.thu !== undefined && !sameDays(got.weekdays, m.thu)) return false;
  if (m.han !== undefined) {
    if ((got.due ?? '') !== m.han) return false;
  } else if (got.due) {
    return false;
  }
  if (m.han_gio !== undefined) {
    if (got.by !== m.han_gio) return false;
  } else if (got.by !== null) {
    return false;
  }
  if (m.ngay !== undefined && got.day !== m.ngay) return false;
  if (m.gio !== undefined) {
    if (got.at !== m.gio) return false;
  } else if (got.at !== null) {
    return false;
  }
  if (m.phut !== undefined) {
    if (got.minutes !== m.phut) return false;
  } else if (got.minutes !== 0) {
    return false;
  }
  if (m.ten !== undefined && norm(got.title) !== norm(m.ten)) return false;
  return true;
}

function checkTwoMeaning(row, got) {
  const chosenIdx = row.nghia_chap_nhan.findIndex(m => matchMeaning(got, m));
  const altGot = got.alt?.set ? { ...got, ...got.alt.set } : null;
  const altIdx = altGot ? row.nghia_chap_nhan.findIndex((m, idx) => idx !== chosenIdx && matchMeaning(altGot, m)) : -1;
  const hasDoubt = Boolean(got.doubt?.length || got.inputError);
  const ok = chosenIdx >= 0 && (altIdx >= 0 || hasDoubt);
  return { ok, chosenIdx, altIdx, hasDoubt };
}

test('G-05 · cấu trúc bộ 100 câu mù thứ hai: đủ 40/30/30, >=3 mốc giờ, không trùng G-01 và không có số điện thoại', () => {
  assert.equal(ROWS.length, 100);
  const seen = new Set();
  const g1Set = new Set(G1_ROWS.map(r => norm(r.cau)));
  const byPart = { 1: 0, 2: 0, 3: 0 };
  const mocs = new Set();

  for (const row of ROWS) {
    const key = norm(row.cau);
    assert.ok(!seen.has(key), 'Trùng câu trong G-05: ' + row.cau);
    seen.add(key);
    assert.ok(!g1Set.has(key), 'Trùng câu với G-01: ' + row.cau);
    assert.ok(!/\b0\d{8,10}\b/.test(row.cau), 'Không được chứa số điện thoại: ' + row.cau);
    byPart[row.phan]++;
    mocs.add(row.moc);
    if (row.nhom_con === '1a_han_khong_tu_khoa') {
      assert.ok(!/(^|\s)(trước|truoc|trc|hạn|han)(\s|$)/i.test(row.cau), 'Nhóm 1a không được dùng "trước" hay "hạn": ' + row.cau);
    }
    if (row.phan === 3) {
      assert.equal(row.hai_nghia, true);
      assert.ok(Array.isArray(row.nghia_chap_nhan) && row.nghia_chap_nhan.length >= 2, 'Câu hai nghĩa cần >=2 nghĩa: ' + row.id);
    }
  }

  assert.deepEqual(byPart, { 1: 40, 2: 30, 3: 30 });
  assert.ok(mocs.size >= 3, 'Cần ít nhất 3 mốc giờ, hiện có ' + mocs.size);
});

test('G-05 · chấm parseLine trên 100 câu mù; dấu dang_sai phải hỏng ngay nếu câu đã đọc đúng', t => {
  const stats = {
    1: { ok: 0, warn: 0, silent: 0 },
    2: { ok: 0, warn: 0, silent: 0 },
    3: { ok: 0, warn: 0, silent: 0 }
  };

  for (const row of ROWS) {
    const got = parseLine(row.cau, parseMoc(row.moc));
    const st = stats[row.phan];
    const warned = Boolean(got.doubt?.length || got.inputError);

    if (row.phan <= 2) {
      const diffs = checkDirect(row, got);
      if (row.dang_sai) {
        assert.ok(diffs.length > 0, `${row.id} "${row.cau}" đang mang dang_sai nhưng nay đã đọc đúng — hãy gỡ dấu dang_sai!`);
        if (warned) st.warn++;
        else st.silent++;
      } else {
        assert.deepEqual(diffs, [], `${row.id} "${row.cau}" đọc sai:\n  ${diffs.join('\n  ')}`);
        st.ok++;
      }
    } else {
      const { ok, chosenIdx, altIdx } = checkTwoMeaning(row, got);
      if (row.dang_sai) {
        assert.equal(ok, false, `${row.id} "${row.cau}" đang mang dang_sai nhưng nay đã đạt (chosen=${chosenIdx}, alt=${altIdx}) — hãy gỡ dấu dang_sai!`);
        if (warned) st.warn++;
        else st.silent++;
      } else {
        assert.equal(ok, true, `${row.id} "${row.cau}" chưa đạt yêu cầu hai nghĩa (chosen=${chosenIdx}, alt=${altIdx}, doubt=${JSON.stringify(got.doubt)})`);
        st.ok++;
      }
    }
  }

  const totalOk = stats[1].ok + stats[2].ok + stats[3].ok;
  const totalWarn = stats[1].warn + stats[2].warn + stats[3].warn;
  const totalSilent = stats[1].silent + stats[2].silent + stats[3].silent;
  t.diagnostic(
    `G-05 (100 câu mù): ` +
    `Phần 1 ${stats[1].ok}/40 (báo ${stats[1].warn}, im lặng ${stats[1].silent}) · ` +
    `Phần 2 ${stats[2].ok}/30 (báo ${stats[2].warn}, im lặng ${stats[2].silent}) · ` +
    `Phần 3 ${stats[3].ok}/30 (báo ${stats[3].warn}, im lặng ${stats[3].silent}) · ` +
    `Tổng ${totalOk}/100 (báo ${totalWarn}, im lặng ${totalSilent}).`
  );
  assert.equal(totalOk + totalWarn + totalSilent, 100);
});
