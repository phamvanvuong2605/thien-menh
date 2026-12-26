// A small material prop on the front of the *actual* hall basket.
// Native basket is ~29 px wide world scale. Origin: same basket feet.
// No clock, label, input, recipient authorization, or stand-alone marker.
export const tagAnchor = Object.freeze({x:-3.25,y:-7.6});
let board;
export function drawJoinedBasketTag(g,night=false){
  g.save();
  // One thread loops from the red welt through the older left bore.
  // The flatter plaque follows the exact front-left face of this basket.
  g.beginPath();g.moveTo(-5.1,-12.9);g.quadraticCurveTo(-8.9,-13,-9.5,-8.4);
  g.strokeStyle=night?'#5b291c':'#663124';g.lineWidth=1.38;g.stroke();
  g.translate(tagAnchor.x,tagAnchor.y);g.rotate(-.08);
  board??=new Path2D('M-9-3.0 L-7.6-4.6 L8.9-4.5 L9.7-3.2 L9.2 3.8 L-8.6 4.3 Z');
  g.save();g.translate(.48,1.08);g.fillStyle='#2b1b12a8';g.fill(board);g.restore();
  g.fillStyle=night?'#a97848':'#d3a56d';g.fill(board);
  g.strokeStyle=night?'#533222':'#68452d';g.lineWidth=.74;g.stroke(board);
  g.save();g.clip(board);
  g.fillStyle=night?'#c49660':'#e8bf88';g.fillRect(-9,-5,9.15,10);
  g.fillStyle=night?'#b08453':'#d2a16b';g.fillRect(.23,-5,9.8,10);
  // The broken bites rejoin into the single old lotus.
  g.beginPath();g.moveTo(.1,-4.7);g.lineTo(-.33,-1.8);g.lineTo(.52,-.8);g.lineTo(-.02,1.2);g.lineTo(.31,4.45);
  g.strokeStyle=night?'#70492f':'#95653b';g.lineWidth=.65;g.stroke();
  g.beginPath();g.moveTo(.1,1.95);g.quadraticCurveTo(-2.9,.24,.08,-3.0);g.quadraticCurveTo(2.95,.17,.1,1.95);
  g.moveTo(.1,1.95);g.quadraticCurveTo(-3.4,1.83,-3.85,-1.65);g.quadraticCurveTo(-1.84,-1.22,.1,1.95);
  g.moveTo(.1,1.95);g.quadraticCurveTo(3.65,1.82,4.09,-1.74);g.quadraticCurveTo(1.96,-1.3,.1,1.95);
  g.moveTo(.1,2.0);g.quadraticCurveTo(-3.63,2.9,-5.1,.02);g.quadraticCurveTo(-3.06,-.08,.1,2.0);
  g.moveTo(.1,2.0);g.quadraticCurveTo(3.80,2.79,5.43,-.03);g.quadraticCurveTo(3.1,-.09,.1,2.0);
  g.strokeStyle=night?'#563425':'#734129';g.lineWidth=.72;g.lineJoin='round';g.stroke();
  g.restore();
  for(const x of [-6.45,7.12]){
    g.beginPath();g.arc(x,-.52,.80,0,Math.PI*2);g.fillStyle='#573625';g.fill();
    g.beginPath();g.arc(x,-.52,.80,0,Math.PI*2);g.strokeStyle='#e8bf89';g.lineWidth=.40;g.stroke();
  }
  g.restore();
}
// Record a present authored assembled prop, not an observed joining gesture.
export function canLatchJoinedBasket({deposit,anArrival,anPos,anPublic,basketOnHallGround}){
  return Boolean(deposit&&anArrival&&anPos&&anPublic&&basketOnHallGround&&
    Math.hypot(anPos.x-anArrival.x,anPos.y-anArrival.y)<.16);
}
