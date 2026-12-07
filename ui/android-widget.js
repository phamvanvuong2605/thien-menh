import {SAVE_KEY} from '../game/storage.js';
import {widgetSnapshot} from '../game/widget-state.js';

export const android=globalThis.ThienMenhAndroid;

// The Android store commits the save and widget snapshot before showing success.
export const saveStorage={
  getItem(key){return android&&key===SAVE_KEY?android.readSave():localStorage.getItem(key);},
  setItem(key,raw){
    if(!android||key!==SAVE_KEY){localStorage.setItem(key,raw);return;}
    if(!android.writeSave(raw,JSON.stringify(widgetSnapshot(JSON.parse(raw))))){
      throw Error('Không thể lưu vào bộ nhớ Thiên Mệnh. Hãy thử lại.');
    }
  }
};
