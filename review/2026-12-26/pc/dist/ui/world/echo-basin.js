// Máng Vọng: a village prop, not an NPC, quest or save flag.
export const ECHO_SPOT={x:9.85,y:12.8};
export const ECHO_STAND={x:10.72,y:12.95};
export const ECHO_PAPER={x:95,y:-43};
export function createEchoBasin(){
  let picked=null, since=0, witness=false, read=false;
  const valid=side=>side==='water'||side==='bank';
  return {
    hit(q,p,zoom,near=false,hint=false){
      const localX=q.x-p.x,localY=q.y-p.y;
      if(hint&&!near&&Math.abs(localY+54)<12&&Math.abs(localX)<77)return 'bank';
      if(near&&Math.abs(q.y-p.y-33)<14){
        if(Math.abs(q.x-p.x+47)<31)return 'water';
        if(Math.abs(q.x-p.x-48)<31)return 'bank';
      }
      const dx=(q.x-p.x)*zoom,dy=(q.y-p.y)*zoom;
      if(dy<-30||dy>26||Math.abs(dx)>52)return null;
      return dx<0?'water':'bank';
    },
    touch(side,t){if(valid(side)){picked=side;since=t;witness=false;read=false;return true}return false},
    trace(t){const state=this.state(t);return state?.side==='bank'&&state.age>=1.8;},
    inspect(t){if(!this.trace(t))return false;witness=true;return true;},
    paperVisible(t){return witness&&this.trace(t);},
    unfold(t){if(!this.paperVisible(t)||read)return false;read=true;return true;},
    paperLabelHit(q,p,t){
      return this.paperVisible(t)&&!read&&Math.abs(q.x-p.x-65)<55&&Math.abs(q.y-p.y+59)<9;
    },
    paperHit(q,p,t,zoom){
      return this.paperVisible(t)&&Math.abs(q.x-p.x-ECHO_PAPER.x)*zoom<18&&
        Math.abs(q.y-p.y-ECHO_PAPER.y)*zoom<13;
    },
    traceHit(q,p,t,zoom){
      return this.trace(t)&&Math.abs(q.x-p.x-67)*zoom<22&&Math.abs(q.y-p.y+31)*zoom<19;
    },
    state(t){return picked&&(picked==='bank'||t-since<13)?{side:picked,age:Math.max(0,t-since)}:null},
    draw(ctx,p,clock,motion=true){
      const state=this.state(clock), t=motion?clock:0;
      ctx.save();ctx.translate(p.x,p.y);
      const ellipse=(x,y,a,b,fill,stroke)=>{ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}};
      const line=(x,y,a,b,color,width=1)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()};
      ellipse(0,9,36,14,'#080e188c');
      ellipse(0,8,34,13,'#243536');
      const stone=ctx.createLinearGradient(-19,-8,18,18);
      stone.addColorStop(0,'#819486');stone.addColorStop(.34,'#62766d');stone.addColorStop(.7,'#394c48');stone.addColorStop(1,'#243538');
      ellipse(0,4,33,13,stone,'#778877');
      ellipse(0,0,29,10,'#162c33','#87998b');
      const water=ctx.createLinearGradient(-17,-8,18,8);
      water.addColorStop(0,'#122a37');water.addColorStop(.55,'#385c62');water.addColorStop(1,'#101f29');
      ellipse(0,-1,26,7.7,water,'#3a5a5d');
      for(let j=0;j<14;j++){
        const x=(j*19%58)-29,y=8.5+Math.sin(j*2.3)*4;
        ellipse(x,y,1.3+j%3*.32,.5+j%2*.18,j%3?'#111d2566':'#a7af8577');
      }
      line(-30,5,-15,8,'#8d9a745e',1.3);
      line(16,9,27,7,'#91a07b65',1.1);
      line(6,10,13,13,'#23323a',1.7);
      const spark=(x,y,s=1)=>{line(x-s*3,y,x+s*3,y,'#badcc4');line(x,y-s*3,x,y+s*3,'#e7f4d1')};
      // A short ribbon ends in the water rather than hovering like other motes.
      const glow=ctx.createLinearGradient(16,-30,-8,6);
      glow.addColorStop(0,'#b4e8dd00');glow.addColorStop(.52,'#d8fff1a8');glow.addColorStop(1,'#b8e7cce5');
      ctx.beginPath();ctx.moveTo(20,-28);ctx.quadraticCurveTo(15,-10,-11,2);
      ctx.lineWidth=1.6;ctx.strokeStyle=glow;ctx.stroke();
      // Silver beads, visible before anybody approaches; no quest pin.
      for(let j=0;j<4;j++){const f=(t*.29+j*.24)%1;ctx.globalAlpha=.35+f*.56;spark(18-f*34,-23+f*20,.75+f*.15)}
      ctx.globalAlpha=1;
      ellipse(-29,5,5,3,'#b4dccb','#375c54');
      ellipse(29,5,5,3,'#dbbb84','#65523a');
      if(state?.side==='water'){
        const u=motion?Math.min(1,state.age/3.4):.85,x=-18*u,y=6+18*u;
        ellipse(x,y,23,9,'#164644aa','#a2d5bd');
        ellipse(x+5,y,11,5,'#cae6c0');
        ctx.fillStyle='#cae6c0';ctx.beginPath();ctx.moveTo(x-3,y);ctx.lineTo(x-13,y-6);ctx.lineTo(x-13,y+5);ctx.fill();
        ellipse(x+11,y-1,1.2,1.2,'#255257');ellipse(x,y+1,29,11,null,'#9dcba78a');spark(x+22,y-4);
      }else if(state?.side==='bank'){
        const u=motion?Math.min(1,state.age/2.7):1;
        line(15,5,15+u*51,5-u*26,'#edce87',1.7);
        for(let j=0;j<4;j++)if(u*4>j){const x=23+j*12,y=-3-j*8+(j%2)*6;
          ellipse(x,y,5,2.6,'#574831','#e1c783');ellipse(x+5,y-2,2.4,1.5,'#caa86b');
        }
        if(this.trace(clock)){
          ellipse(67,-31,witness?5.6:3.5,witness?2.7:1.9,'#e8e3b3','#9bd0bc');
          if(witness){line(63,-32,70,-31,'#54776c',1.1);line(64,-30,69,-32,'#808947',1);
            const {x,y}=ECHO_PAPER;
            // A wet paper boat caught by a pebble. The red running stitch is
            // ink, not a light or a marker. It remains after the player reads.
            ellipse(x+1,y+5,12,4,'#111e1cac');
            ellipse(x+9,y+3,4,2.7,'#536459','#8e9480');
            const shape=(points,fill,stroke)=>{ctx.beginPath();ctx.moveTo(x+points[0][0],y+points[0][1]);
              for(const [a,b] of points.slice(1))ctx.lineTo(x+a,y+b);
              ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.stroke();}};
            if(!read){
              shape([[-11,-2],[-2,2],[10,-1],[6,5],[-7,5]],'#c2b37e','#746748');
              shape([[-2,2],[0,-7],[7,-1],[2,3]],'#e0cfa2','#807550');
              line(x-6,y+2,x-2,y+3,'#884b42');
            }else{
              shape([[-11,-1],[-5,-5],[12,-4],[8,5],[-6,5]],'#d4c192','#79694f');
              line(x-6,y+1,x+7,y,'#705444');line(x-4,y+3,x+4,y+2,'#995e4c');
            }
          }
          else if(t>0&&Math.sin(t*5)>.35)spark(67,-32,.65);
        }
      }
      ctx.restore();
    },
    labels(ctx,p,clock,near){
      const state=this.state(clock);ctx.save();ctx.translate(p.x,p.y);
        const caption=state?.side==='water'?'Cá lội ngược trong bóng nước.':state?.side==='bank'?'Dấu chân ướt dừng giữa đất khô.':'Hai mép máng, một vệt sáng.';
        ctx.font='600 11px system-ui, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
        const label=(str,x,y)=>{const w=ctx.measureText(str).width+10;ctx.fillStyle='#132529ec';ctx.beginPath();ctx.roundRect(x-w/2,y-8,w,16,4);ctx.fill();ctx.fillStyle='#f2e8cb';ctx.fillText(str,x,y)};
        const visible=this.paperVisible(clock);
        if(near){
          if(!visible)label(caption,0,-54);
          label('Hạ nước · 1',-47,33);label('Rọi bờ · 2',48,33);
        }else if(!visible)label('Vệt sáng vướng ở máng đá',0,-54);
        if(visible){
          if(read){
            // Two ink lines on a single card; no tutorial or narration over
            // the note. Keep it legible without covering the villager label.
            const lines=['Chị treo đèn thấp thôi.','Ở dưới nước em cũng thấy.'];
            const x=52,y=-91,w=Math.max(...lines.map(v=>ctx.measureText(v).width))+23;
            ctx.fillStyle='#3327194f';ctx.fillRect(x-w/2+2,y+3,w,43);
            const paper=ctx.createLinearGradient(x-w/2,y,x+w/2,y+43);
            paper.addColorStop(0,'#e9d6a5');paper.addColorStop(1,'#c3a779');
            ctx.fillStyle=paper;ctx.beginPath();ctx.roundRect(x-w/2,y,w,43,3);ctx.fill();
            ctx.strokeStyle='#836747';ctx.lineWidth=.7;ctx.stroke();
            ctx.fillStyle='#342a20';ctx.fillText(lines[0],x,y+14);ctx.fillText(lines[1],x,y+29);
          }else{
            label('Một vảy cá nằm trong dấu chân trần.',58,-77);
            label('Mở nếp giấy · E',65,-59);
          }
        }
      ctx.restore();
    }
  };
}
