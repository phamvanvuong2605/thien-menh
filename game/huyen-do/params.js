// Đọc tham số URL cho TL2: ?gio=0..23, ?den=N, ?mua=1 hoặc ?thoitiet=..., ?nhe=1, ?tinh=1, ?vung=..., ?nv=teal|ink|amber
import {currentHour,parseDen,parseHour} from '../tay-linh/params.js';
import {ZONES} from './zones.js';

const WEATHERS=new Set(['clear','cloudy','drizzle','rain','fog']);
const HEROES=new Set(['teal','ink','amber']);
const ALIASES={'duong-len':'c1-thon-suoi'};

export function parseJourneyParams(search='',now=new Date()) {
  const q=new URLSearchParams(search);
  const hourOverride=parseHour(q.get('gio'));
  const rawWeather=q.get('thoitiet');
  const rainFlag=q.get('mua')==='1';
  const weather=rainFlag?'rain':(rawWeather&&WEATHERS.has(rawWeather)?rawWeather:'clear');
  const rawZone=q.get('vung');
  const mapped=rawZone&&(ALIASES[rawZone]||rawZone);
  const startZone=mapped&&Object.hasOwn(ZONES,mapped)?mapped:'c1-thon-suoi';
  const rawHero=q.get('nv');
  const heroOverride=rawHero&&HEROES.has(rawHero)?rawHero:null;
  return {
    hour:hourOverride??currentHour(now),
    hourOverride,
    denOverride:parseDen(q.get('den')),
    weather,
    light:q.get('nhe')==='1',
    reduced:q.get('tinh')==='1',
    startZone,
    heroOverride
  };
}
