import {encounters,inheritances} from './content.js';

export function inheritanceOf(state){
  return Object.entries(state.chronicle?.events??{}).flatMap(([id,record])=>{
    const key=encounters[id]?.nodes[record.node]?.inheritance;
    return key?[inheritances[key]]:[];
  });
}

export const wardInheritanceBonus=state=>inheritanceOf(state)
  .reduce((duration,gift)=>duration+(gift.wardBonus??0),0);
