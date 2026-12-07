// The original Android 11 WebView predates a few APIs used by the game.
if(!Object.hasOwn)Object.hasOwn=(object,key)=>Object.prototype.hasOwnProperty.call(object,key);
if(!Array.prototype.at)Object.defineProperty(Array.prototype,'at',{value(index){
  return this[index<0?this.length+index:index];
},writable:true,configurable:true});
if(!Array.prototype.toSorted)Object.defineProperty(Array.prototype,'toSorted',{value(compare){
  return Array.from(this).sort(compare);
},writable:true,configurable:true});
if(!Array.prototype.toReversed)Object.defineProperty(Array.prototype,'toReversed',{value(){
  return Array.from(this).reverse();
},writable:true,configurable:true});
// The game clones only JSON-compatible records.
if(!globalThis.structuredClone)globalThis.structuredClone=record=>JSON.parse(JSON.stringify(record));
if(!crypto.randomUUID)crypto.randomUUID=()=>{
  const bytes=crypto.getRandomValues(new Uint8Array(16));
  bytes[6]=(bytes[6]&15)|64;
  bytes[8]=(bytes[8]&63)|128;
  const hex=Array.from(bytes,value=>value.toString(16).padStart(2,'0')).join('');
  return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
};
