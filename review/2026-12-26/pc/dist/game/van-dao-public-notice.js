// Boundary for the voluntary, public-world notices (not task guidance).
// Each route receives only the world records it needs. Do not pass the
// entire save or the player's profile metadata into a future projector.
// The policy still checks consent BEFORE this function is called.
import {waterFollowView} from './van-dao-water.js';
import {stoneFollowView} from './van-dao-stone.js';
import {forgeFollowView} from './vd-forge-native.js';

export function nativeFollowProjection(s,route,d=new Date()){
 if(route==='bridge')return stoneFollowView({vdStone:s.vdStone});
 if(route!=='water'&&route!=='forge')throw Error('Không có nơi nhận tin ấy.');
 const water={vdWater:s.vdWater,restoreEpoch:s.restoreEpoch,
  chronicle:{places:{vdWaterBank:s.chronicle?.places?.vdWaterBank}}};
 if(route==='water')return waterFollowView(water,d);
 if(route==='forge'){
  const world={...water,profile:s.profile?true:null,vdCultureOrigin:s.vdCultureOrigin,
   vdStone:s.vdStone,vdForge:s.vdForge};
  world.chronicle.npcs={forge:{first:s.chronicle?.npcs?.forge?.first}};
  return forgeFollowView(world,d);
 }
}
