// HÀNH — hợp đồng lệnh. Phương án được chọn được biên dịch thành lệnh có phiên bản.
// Lệnh chạm dữ liệu nền (Chấp Mệnh / Thiên Mệnh) đi qua một "cổng" (port) do nền cung cấp;
// lệnh chỉ thuộc kế hoạch ngày được giữ trong Tri Nhân Lục. Áp dụng theo lô, nguyên tử,
// không nhân đôi khi bấm lại, hoàn tác được.
export const COMMAND_VERSION = 1;

const hash = s => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  return h.toString(36);
};

export function compile(day, option) {
  const commands = [];
  for (const d of option.decisions) {
    if (d.action === 'defer') commands.push({op: 'defer', taskId: d.itemId, day, toDay: d.toDay});
    if (d.action === 'skip') commands.push({op: 'skip-today', taskId: d.itemId, day});
    if (d.action === 'minimal') commands.push({op: 'minimal', taskId: d.itemId, day, minutes: d.minutes});
    if (d.action === 'add-block') commands.push({op: 'protect-block', goalId: d.goalId, day, minutes: d.minutes, when: d.when});
    if (d.action === 'negotiate') commands.push({op: 'negotiate', taskId: d.itemId, day, proposeDue: d.toDay, external: true});
    // TN2: giảm cam kết — chỉ ghi vào kế hoạch; người chơi tự thực hiện trên nền (xóa/sửa việc) sau khi đồng ý từng việc.
    if (d.action === 'release') commands.push({op: 'release', taskId: d.itemId, day, kind: d.release, toDay: d.toDay ?? null, minutes: d.shrinkTo ?? 0, external: d.external});
  }
  const batchId = 'b-' + day + '-' + hash(option.id + JSON.stringify(commands));
  return {v: COMMAND_VERSION, batchId, day, optionId: option.id, commands};
}

// port.translate(cmd, snapshot) -> {action, inverse} | {planOnly: true, why}
// port.run(action) chạy một thao tác nền (ném lỗi nếu không hợp lệ). port.snapshot() đọc trạng thái nền.
export function applyBatch(port, ledger, batch, decisions, reading = null) {
  const active = ledger.decisions.find(b => b.batchId === batch.batchId && !b.undone);
  if (active) return {ledger, already: true, batch: active};
  const other = ledger.decisions.find(b => b.day === batch.day && !b.undone);
  if (other) throw Error('Hôm nay đã áp dụng một phương án. Hãy hoàn tác phương án đó trước khi chọn phương án khác.');
  const done = [];
  const before = port.snapshot();
  try {
    for (const cmd of batch.commands) {
      const t = port.translate(cmd, port.snapshot());
      if (t.planOnly) { done.push({cmd, planOnly: true, why: t.why}); continue; }
      port.run(t.action);
      done.push({cmd, action: t.action, inverse: t.inverse});
    }
  } catch (error) {
    port.restore(before);
    throw Error('Chưa áp dụng được phương án, mọi thay đổi đã được hoàn lại. Lý do: ' + error.message);
  }
  const l = structuredClone(ledger);
  const record = {batchId: batch.batchId, day: batch.day, optionId: batch.optionId, steps: done, undone: false};
  l.decisions.push(record);
  l.plans[batch.day] = {batchId: batch.batchId, optionId: batch.optionId, decisions};
  if (reading) l.days[batch.day] = {state: reading.state, load: reading.load, cap: reading.capacity.minutes};
  for (const c of batch.commands) if (c.op === 'defer') l.deferCount[c.taskId] = (l.deferCount[c.taskId] ?? 0) + 1;
  return {ledger: l, batch: record};
}

export function undoBatch(port, ledger, batchId) {
  const idx = ledger.decisions.findIndex(b => b.batchId === batchId && !b.undone);
  if (idx < 0) return {ledger, already: true};
  const record = ledger.decisions[idx];
  // Hoàn tác nguyên tử: lỗi ở một bước thì trả nền về như trước khi bấm hoàn tác, và báo lý do.
  const before = port.snapshot();
  try {
    for (const d of record.steps.slice().reverse()) if (d.inverse) port.run(d.inverse);
  } catch (error) {
    port.restore(before);
    throw Error('Chưa hoàn tác được, dữ liệu giữ nguyên. Lý do: ' + error.message);
  }
  const l = structuredClone(ledger);
  l.decisions[idx].undone = true;
  if (l.plans[record.day]?.batchId === batchId) delete l.plans[record.day];
  delete l.days[record.day];
  for (const d of record.steps) if (d.cmd.op === 'defer') l.deferCount[d.cmd.taskId] = Math.max(0, (l.deferCount[d.cmd.taskId] ?? 1) - 1);
  return {ledger: l};
}
