import {trailWaypoints as trail} from './trail-layout.js';

export const destinyItems={
  dewLeaf:{name:'Lá Ngưng Lộ',kind:'Linh dược',description:'Hồi tối đa 6 sinh mệnh hoặc dùng để chăm sóc yêu thú bị thương.',source:'Ven lối dạo Thanh Trúc Lâm',art:'dewLeaf',heal:6},
  oldIron:{name:'Kiếm sắt mẻ',kind:'Vật phẩm cơ duyên',description:'Lưỡi kiếm còn nguyên sống. Đưa tới thợ rèn Đào để kiểm tra.',source:'Dưới rễ trúc bên dốc nam',art:'oldIron'},
  tornPage:{name:'Tàn quyển vô danh',kind:'Ghi chép tu luyện',description:'Bản gốc ghi cách điều tức. Mang đến Trưởng làng An để đối chiếu.',source:'Khe đá phía đông Thanh Trúc Lâm',art:'tornPage'}
};
export const ironRepair={name:'Sửa kiếm sắt mẻ',ingredients:{oldIron:1},stone:6,product:'reedIron',quantity:1,source:'Thợ rèn Đào'};
export const dewGrowthMinutes=5;
const forest={revisit:'read',release:'0.3.7',tier:'small'};
const site=(name,point,event,art,detail,visibility={})=>({name,...point,event,art,detail,...visibility});

export const destinyPlaces={
  dewbank:site('Vạt Ngưng Lộ',trail.lowBend,'dewbank','dewLeaf','Một cụm lá nhỏ nép bên đường ngay trước dốc nam.'),
  rootblade:site('Gốc trúc bật rễ',trail.slope,'rootblade','oldIron','Có một vệt kim loại dưới rễ trúc bật lên sau mưa.'),
  bladecliff:site('Vách đá có dấu kiếm',trail.terrace,'bladecliff','stele','Vệt kiếm khắc ba nhịp trên một mặt đá phẳng.'),
  injured:site('Vết chân trên bùn',trail.bend,'injured','wolf','Dấu chân đi lệch dần tới một khoảng trúc kín.'),
  oldpage:site('Khe đá giấu giấy',trail.shelf,'oldpage','tornPage','Một góc giấy lộ ra từ đầu khe đá ở phía đông.'),
  stillbridge:site('Khoảng lặng bên cầu',{x:508,y:445},'stillbridge','quiet','Tiếng nước dội nhẹ lên một ghế đá cạnh đường.',{
    rumor:'bridge-breath',hint:'Tìm ghế đá giữa ngã rẽ và cầu đá.',when:[{clue:'bridge-breath'}]})
};
export const destinyClues={
  'bridge-breath':{title:'Đếm nhịp nước ở ghế đá',text:'Giữa ngã rẽ và cầu đá có một ghế thấp. Ngồi đó, thử chờ cho hai tiếng nước tách nhau.'},
  'old-iron-mark':{title:'Dấu lửa trên chuôi kiếm',text:'Dấu rèn có ba nét nối nhau. Thợ rèn Đào có thể nhận ra tay người làm.'},
  'slow-sword':{title:'Nhịp thu kiếm',text:'Vệt kiếm cuối ngắn hơn vì người ra đòn dùng thời gian ấy để thu thế.'}
};
export const destinyMoments={
  'iron-restored':{label:'Cùng thợ rèn Đào phục hồi thanh kiếm sắt mẻ',rank:'Quen biết'},
  'bridge-lesson':{label:'Nghe Trưởng làng An chỉ cách lắng nhịp nước',rank:'Quen biết'}
};

export const destinyEncounters={
  dewbank:{...forest,name:'Lá Ngưng Lộ ven dốc',kind:'Thiên tài địa bảo',start:'inspect',
    nodes:{
      inspect:{itemArt:'dewLeaf',text:'Một lá xanh đã mở. Nụ kế bên còn gập, nước đọng ở cuống. Có thể hái lá đã mở hoặc chờ thêm để ghi nhận nhịp lớn của cây.',
        choices:{
          pick:{label:'Hái một lá đã mở',next:'picked',reward:{find:'dewLeaf'},world:'Đã cất một Lá Ngưng Lộ. Vạt cây có thể cho thêm một lá vào ngày địa phương tiếp theo.'},
          watch:{label:'Để cây lớn thêm và quay lại',next:'wait',world:'Đã đánh dấu vạt cây. Có thể quay lại sau 5 phút.'}
        }},
      wait:{delay:dewGrowthMinutes*60000,itemArt:'dewLeaf',text:'Nụ lá cần thêm thời gian. Hãy để gió và sương làm nốt phần của chúng.',
        choices:{pick:{label:'Hái lá vừa mở',next:'picked',reward:{find:'dewLeaf'},world:'Đã thu một Lá Ngưng Lộ sau khi chờ cây mở.'}}},
      picked:{itemArt:'dewLeaf',harvest:true,text:'Gốc cây vẫn nguyên. Có thể thu một lá trong mỗi ngày địa phương, kể cả lần hái đầu.'}
    }},
  rootblade:{...forest,name:'Thanh kiếm dưới rễ trúc',kind:'Trang bị và pháp bảo',start:'inspect',
    nodes:{
      inspect:{itemArt:'oldIron',text:'Mưa làm bật rễ trúc. Một thanh sắt cong nằm bên dưới, sống kiếm vẫn liền. Chuôi có ba nét cháy nông.',
        choices:{
          carry:{label:'Mang kiếm mẻ về hỏi thợ rèn',next:'carried',reward:{find:'oldIron'},clues:['old-iron-mark'],world:'Đã nhặt kiếm sắt mẻ. Thợ rèn Đào có thể xem dấu trên chuôi.'},
          leave:{label:'Ghi dấu rễ cây và tiếp tục đi',next:'marked',world:'Để thanh kiếm tại gốc trúc. Có thể quay lại lấy.'}
        }},
      marked:{itemArt:'oldIron',text:'Chuôi kiếm vẫn nằm nơi rễ cây che khuất. Chỗ đất bạn đánh dấu đã khô.',
        choices:{carry:{label:'Mang kiếm mẻ về hỏi thợ rèn',next:'carried',reward:{find:'oldIron'},clues:['old-iron-mark'],world:'Đã nhặt kiếm sắt mẻ để mang tới lò rèn.'}}},
      carried:{itemArt:'oldIron',text:'Thanh kiếm đã rời khỏi gốc. Dấu ba nét cháy trên chuôi có thể giúp tìm người từng rèn nó.'}
    }},
  bladecliff:{...forest,name:'Dấu kiếm trên vách đá',kind:'Di tích và truyền thừa',start:'inspect',
    nodes:{
      inspect:{art:'stele',text:'Vệt cuối dừng ngay trước mép đá. Người dùng kiếm đã thu tay khi lưỡi vẫn còn đà.',
        choices:{copy:{label:'Chép lại hướng ba vệt kiếm',next:'practice',clues:['slow-sword'],world:'Đã ghi hướng thu kiếm. Tích lũy trải nghiệm rồi có thể quay lại thực hành.'}}},
      practice:{art:'stele',text:'Thử theo nhịp đã chép. Khi nhận ra vì sao người xưa dừng vệt cuối, bạn có thể tới mục Võ học để học Lạc Diệp Trảm.',
        choices:{learn:{label:'Thực hành nhịp thu kiếm',next:'understood',when:[{weapon:true,focus:600},{weapon:true,grove:'wolf'}],
          hint:'Cần trang bị kiếm và có 10 phút tập trung đã xác nhận hoặc đã thắng Thanh Lang.',
          world:'Đã hiểu nhịp thu kiếm. Có thể học Lạc Diệp Trảm từ mục Võ học.'}}},
      understood:{art:'stele',martial:true,text:'Một đường kiếm đầy đủ gồm cả lúc thu thế. Bạn có thể học và gắn Lạc Diệp Trảm tại mục Võ học.'}
    }},
  injured:{...forest,name:'Thanh Lang bị thương',kind:'Nhân quả',start:'observe',
    nodes:{
      observe:{wildArt:'wolf',text:'Con sói áp chân trước xuống bùn để giấu vết rách. Nó nhìn tay bạn thay vì nhìn thanh kiếm.',
        choices:{
          help:{label:'Để một Lá Ngưng Lộ cạnh con sói',next:'aided',uses:{dewLeaf:1},when:[{supply:'dewLeaf'}],
            hint:'Cần một Lá Ngưng Lộ trong túi. Có thể quay lại sau.',world:'Đã để lại một lá. Sói bước về phía khe đá, xa lối người qua.'},
          trace:{label:'Lùi lại và quan sát đường nó đi',next:'traced',world:'Giữ khoảng cách. Đã biết con sói thường tránh lối người qua khi có đường rút.'},
          leave:{label:'Đổi đường và để nó yên',next:'missed',world:'Đã tránh chạm trán. Dấu chân cũ sẽ phai sau mưa.'}
        }},
      aided:{text:'Dấu chân bên phải đã đỡ lê. Trưởng làng An thường ghi lại những thay đổi trên lối rừng.'},
      traced:{text:'Dấu chân vòng hẳn khỏi đường người qua. Quan sát đủ lâu đã giúp bạn tìm ra khoảng cách an toàn.'},
      missed:{missed:true,text:'Chỗ bùn đã khô. Khoảnh khắc có thể đến gần con sói đã qua.'}
    }},
  oldpage:{...forest,name:'Tàn quyển trong khe đá',kind:'Di tích và truyền thừa',start:'offer',
    nodes:{
      offer:{itemArt:'tornPage',text:'Giấy mủn ra ở nếp gấp. Phần còn đọc được lặp mấy chữ “thả hơi khi nước xuống”.',
        choices:{
          copy:{label:'Chép lại phần chữ còn rõ',next:'copied',world:'Ghi được ít chữ và để giấy ở nguyên chỗ khô.'},
          carry:{label:'Bọc lại bản gốc và đem về làng',next:'carried',reward:{find:'tornPage'},world:'Đã cất tàn quyển. Trưởng làng An có thể giúp đối chiếu văn tự.'}
        }},
      copied:{itemArt:'tornPage',text:'Bản chép nằm trong Thiên Địa Ký. Có thể hỏi Trưởng làng An về cách diễn nghĩa.'},
      carried:{itemArt:'tornPage',text:'Bản gốc đã nằm trong túi. Những chỗ rách nối với nhau như dấu đường nước.'}
    }},
  bridgeguide:{...forest,name:'Lời chỉ của Trưởng làng An',kind:'Kỳ nhân chỉ điểm',start:'talk',
    offer:{at:'elder',label:'Hỏi Trưởng làng An về điều tức',when:[
      {outcome:['injured','aided']},{outcome:['oldpage','copied']},{outcome:['oldpage','carried']}
    ]},
    nodes:{
      talk:{at:'elder',speaker:'elder',label:'Hỏi Trưởng làng An về điều tức',
        text:'“Những chữ ấy cũng có trong sổ của cha ta. Ông chẳng ghi chúng lên kinh sách. Ông chỉ chỉ một chỗ ngồi cạnh cầu.”',
        variants:[{when:[{outcome:['injured','aided']}],text:'“Ta thấy con sói chọn lối khác sáng nay. Khi có đường lui, nó cũng biết dừng. Người tập điều tức cũng nên tìm cho mình một chỗ có thể dừng.”'}],
        choices:{listen:{label:'Hỏi chỗ ngồi ông vừa nhắc',next:'spoken',clues:['bridge-breath'],bond:['elder','bridge-lesson'],
          world:'An chỉ ghế đá ở đường từ ngã rẽ ra cầu. Có thể đến đó tĩnh tâm.'}}},
      spoken:{speaker:'elder',text:'“Đến chỗ ấy, đừng cố nghe cho hết tiếng nước. Nghe vừa đủ để biết mình có thể dừng lại.”'}
    }},
  stillbridge:{...forest,name:'Tĩnh tâm bên cầu đá',kind:'Cảm ngộ',start:'sit',
    nodes:{
      sit:{text:'Tiếng nước chạm hai bờ lệch nhau một nhịp. Bạn thử đặt hơi thở vào khoảng trống ở giữa.',
        choices:{breathe:{label:'Ngồi xuống nghe nhịp nước',next:'settled',world:'Đã ghi cảm ngộ Nhịp Tĩnh Vân. Có thể dùng chỗ này cho một phiên tập trung.'}}},
      settled:{focus:true,text:'Nhịp Tĩnh Vân góp 6 tu vi sau khi bạn có ít nhất 10 phút tập trung đã xác nhận. Bạn có thể bắt đầu một phiên từ ghế đá này.'}
    }},
  ironforge:{...forest,name:'Ba nét lửa ở lò rèn',kind:'Nhân quả',start:'offer',
    offer:{at:'forge',label:'Đưa kiếm sắt mẻ cho thợ rèn Đào',when:[{outcome:['rootblade','carried']}]},
    nodes:{
      offer:{at:'forge',speaker:'forge',label:'Đưa kiếm sắt mẻ cho thợ rèn Đào',
        text:'“Ba nét này là dấu của ta hồi còn học việc. Tay non, chỉ được cái sống kiếm chắc. Nếu ngươi muốn giữ nó, ta sẽ mài lại phần lưỡi.”',
        choices:{repair:{label:'Sửa kiếm · 6 linh thạch',next:'repaired',recipe:'ironRepair',bond:['forge','iron-restored'],
          hint:'Cần kiếm sắt mẻ và 6 linh thạch. Có thể rời lò và quay lại sau.',
          world:'Đã trả 6 linh thạch và nhận Kiếm Sắt Thanh Khê từ thợ rèn Đào.'}}},
      repaired:{itemArt:'reedIron',speaker:'forge',text:'“Giữ nhịp nhẹ ở cổ tay. Lưỡi cũ này thu về nhanh nếu ngươi biết dừng đúng lúc.”'}
    }}
};
