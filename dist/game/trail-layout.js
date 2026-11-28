// Ground contact coordinates on the 1280 × 824 lối dạo painting.
// Widths are ground-space radii and include the soft margins of the paths.
export const trailWaypoints={
  entry:{x:646,y:778}, lowBend:{x:648,y:719}, slope:{x:662,y:650},
  crest:{x:696,y:584}, turn:{x:678,y:551}, south:{x:615,y:504},
  fork:{x:578,y:459},
  west:{x:484,y:443}, bridgeEast:{x:376,y:448}, bridge:{x:323,y:443},
  bridgeWest:{x:277,y:436}, brook:{x:226,y:423}, bank:{x:166,y:394},
  rise:{x:557,y:390}, north:{x:589,y:322},
  terrace:{x:633,y:276}, wall:{x:699,y:242}, stele:{x:766,y:178},
  east:{x:665,y:455}, bend:{x:748,y:437}, bamboo:{x:849,y:470},
  outer:{x:903,y:472}, shelf:{x:971,y:433}, herbs:{x:1009,y:420},
  elbow:{x:1051,y:390}, quiet:{x:1056,y:352}
};
export const trailEntry=trailWaypoints.entry;
export const trailLinks=[
  ['entry','lowBend',34],['lowBend','slope',33],['slope','crest',38],
  ['crest','turn',33],['turn','south',36],['south','fork',35],
  ['fork','west',37],['west','bridgeEast',37],['bridgeEast','bridge',28],
  ['bridge','bridgeWest',28],['bridgeWest','brook',29],['brook','bank',37],
  ['fork','rise',32],['rise','north',29],['north','terrace',29],
  ['terrace','wall',33],['wall','stele',36],
  ['fork','east',35],['east','bend',34],['bend','bamboo',33],
  ['bamboo','outer',33],['outer','shelf',34],['shelf','herbs',39],
  ['herbs','elbow',34],['elbow','quiet',31]
];
export const trailClearings=[
  ['fork',51],['bank',48],['stele',55],['herbs',55],['quiet',38]
];
// Banks close to the route are traced around the visible bridge deck.
export const trailWater=[
  [315,60],[378,68],[396,150],[363,224],[350,295],[333,333],[341,395],[359,443],[366,512],
  [316,573],[305,614],[293,692],[253,744],[246,797],[179,821],[182,735],[227,673],[218,615],
  [237,566],[275,521],[274,462],[258,404],[270,331],[279,268],[305,203],[323,159],[307,109]
];
export const trailCrossing=[[247,420],[378,421],[397,465],[260,462]];

// Foreground silhouettes sit on the banks, berms and root clusters of the painting.
export const trailProps=[
  {art:'bamboo',x:583,y:662,w:152,solid:16,opacity:.91},
  {art:'rock',x:737,y:700,w:92,solid:20,opacity:.91,flip:true},
  {art:'bamboo',x:700,y:812,w:157,solid:17,opacity:.92,flip:true},
  {art:'bamboo',x:494,y:500,w:133,solid:16,opacity:.89},
  {art:'bamboo',x:208,y:473,w:117,solid:14,opacity:.86,flip:true},
  {art:'bamboo',x:661,y:398,w:139,solid:17,opacity:.89,flip:true},
  {art:'rock',x:698,y:183,w:63,solid:15,opacity:.83},
  {art:'bamboo',x:852,y:529,w:155,solid:16,opacity:.93,flip:true},
  {art:'bamboo',x:1096,y:468,w:141,solid:16,opacity:.89},
  {art:'bamboo',x:1135,y:360,w:106,solid:14,opacity:.82,flip:true}
];
