// Bộ điều khiển mở đầu: giữ đồng hồ, tạo khung máy quay, bỏ qua được. Không dính DOM.
import {INTRO_SECONDS,introCamera} from '../../game/tay-linh/camera.js';

// Chế độ giảm chuyển động: không có máy quay trôi. Bốn cảnh tĩnh nối nhau bằng làn tối mờ.
export const STILL_STAGES=[2.5,9,17,22.5];
export const STILL_SECONDS=3;

export function createIntro({reduced=false}={}) {
  let elapsed=0,running=false,finished=false;
  const total=()=>reduced?STILL_STAGES.length*STILL_SECONDS:INTRO_SECONDS;
  const api={
    start(isReduced=reduced){reduced=isReduced;elapsed=0;running=true;finished=false;},
    skip(){if(!running)return false;running=false;finished=true;return true;},
    update(dt){
      if(!running)return;
      elapsed+=dt;
      if(elapsed>=total()){running=false;finished=true;}
    },
    get running(){return running;},
    get finished(){return finished;},
    get elapsed(){return elapsed;},
    sample() {
      if(!reduced){
        const c=introCamera(elapsed);
        return {...c,fade:0};
      }
      const stage=Math.min(STILL_STAGES.length-1,Math.floor(elapsed/STILL_SECONDS)),local=elapsed-stage*STILL_SECONDS;
      const fadeIn=Math.max(0,1-local/.6),fadeOut=Math.max(0,(local-(STILL_SECONDS-.6))/.6);
      const c=introCamera(STILL_STAGES[stage]);
      return {...c,fade:Math.min(1,Math.max(fadeIn,fadeOut)),captionAlpha:1-Math.max(fadeIn,fadeOut)};
    }
  };
  return api;
}
