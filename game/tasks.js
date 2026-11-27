import { difficulties, fields, periods, priorities } from './content.js';
const dateKey = d => [d.getFullYear(), d.getMonth()+1, d.getDate()].map((n,i)=>String(n).padStart(i ? 2 : 4,'0')).join('-');
export const today = (d = new Date()) => dateKey(d);
export function cycle(task, d = new Date()) {
  if (task.period === 'daily') return today(d);
  if (task.period !== 'weekly') return 'all';
  const monday = new Date(d.getFullYear(),d.getMonth(),d.getDate(),12);
  monday.setDate(monday.getDate() - (monday.getDay()+6)%7);
  return dateKey(monday);
}
export const key = (task,d) => task.id + ':' + cycle(task,d);
export const available = (task,d) => !task.start || task.start <= today(d);
export const current = (s,task,d) => s.grants[key(task,d)]?.type === 'task' ? s.grants[key(task,d)] : null;
export function taskInput(raw) {
  const title = String(raw.title ?? '').trim();
  const notes = String(raw.notes ?? '').trim();
  const {field,period,priority} = raw;
  const difficulty = Number(raw.difficulty);
  const target = period === 'long' ? Number(raw.target) : 1;
  const start = raw.start || '';
  const due = raw.due || '';
  const date = x => x === '' || (typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x) && !isNaN(Date.parse(x)) && new Date(x).toISOString().slice(0,10) === x);
  if (!title || title.length > 100 || notes.length > 1000 || !Object.hasOwn(fields,field) ||
      !Object.hasOwn(periods,period) || !priorities.includes(priority) ||
      !Number.isInteger(difficulty) || !difficulties[difficulty] ||
      !Number.isInteger(target) || target < 1 || target > 10000 ||
      !date(start) || !date(due) || (start && due && start > due)) throw Error('Kiểm tra tên, thời hạn và chỉ tiêu của mục tiêu.');
  return {title,notes,field,period,priority,difficulty,target,start,due};
}
export function dailyProgress(s,d) {
  const tasks = s.tasks.filter(t=>t.period==='daily' && available(t,d));
  return {done:tasks.filter(t=>current(s,t,d)).length,total:tasks.length};
}
