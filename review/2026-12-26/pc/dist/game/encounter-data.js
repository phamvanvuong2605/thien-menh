import {trailWaypoints} from './trail-layout.js';
import {destinyClues,destinyEncounters,destinyMoments,destinyPlaces} from './destiny-content.js';

// Canonical IDs are part of the save format. Keep old choices readable when extending the story.
export const explorationPlaces={
  ...destinyPlaces,
  vdWaterBank:{name:'Máng đá dưới chân cầu',x:248,y:428,art:'vd-water',
    hint:'Bên chân cầu có một máng đá thấp.',detail:'Một khúc máng nhỏ dẫn nước qua hai luống đất cạnh bờ.'},
  stream:{name:'Suối Thanh Trúc',...trailWaypoints.bank,hint:'Theo tiếng nước qua lối đá phía tây.',
    detail:'Nước từ Tây Lĩnh đổ qua một doi đá cạnh lối rừng.',event:'stream',art:'hermit-bank'},
  stele:{name:'Di tích bia vô danh',...trailWaypoints.stele,hint:'Xem triền phía bắc, nơi dấu nước cũ khuất nắng.',rumor:'water-path',
    detail:'Một tấm bia và nền máng xây thấp còn sót lại dưới vách đá phía bắc.',event:'stele',art:'stele'},
  herbs:{name:'Vạt Linh Thảo',...trailWaypoints.herbs,hint:'Sương đọng dọc mé đông của bãi trúc.',
    detail:'Cụm cây kết nụ trong bóng trúc ở mé đông.',event:'herbs',art:'mist-herbs',
    when:[{focus:900},{milestone:true},{realm:'qi'}]},
  quiet:{name:'Hõm Tĩnh Vân',...trailWaypoints.quiet,hint:'Một hõm đất kín gió phía sau vạt thảo mộc.',rumor:'quiet-niche',
    detail:'Tiếng nước dịu lại sau vách đá. Có thể ngồi xuống dành một phiên tập trung.',
    when:[{clue:'quiet-niche'}],art:'quiet'},
  sluice:{name:'Phiến đá giữ dòng',x:410,y:446,hint:'Tìm một phiến đá thấp trên bờ đông, giữa cầu và ngã rẽ.',
    rumor:'water-measure',detail:'Một phiến đá có rãnh dẫn vào lòng máng cũ ở phía đông cầu.',
    when:[{clue:'water-measure'}],event:'inheritance',art:'stele'}
};

// A memory volunteered only in answer to a question. It does not alter the record.
const elderMemoryTail=' Hồi bé ta ngại dậy sớm, cứ tưởng xóa đi là khỏi trực phiên chia nước. Cha ta hỏi: “Con nghỉ cũng được. Thế người bên máng biết đợi ai?”';
export const elderMemory='Trang này mỏng vì ta xóa tên mình đấy.'+elderMemoryTail;
export const elderMemoryAtShop='Trong sổ chia nước có một trang mỏng lắm. Ta từng xóa tên mình ở đấy.'+elderMemoryTail;

export const encounterResidents={
  hermit:{name:'Tạ Vân',role:'Tu sĩ du phương',portrait:'hermit',
    nature:'Kín tiếng và quan sát kỹ. Có thói quen ghi cả những lối đi bị bỏ quên.',
    purpose:'Vẽ lại lối nước cũ để người qua Tây Lĩnh có đường về.',
    village:{first:'Ngươi đến trước ta thật. Ta sẽ vẽ lại chỗ nước xiết để người sau khỏi trượt như ta.',
      later:'Mép bản đồ này ta để trắng. Có khi hỏi đường về, người trong thôn lại chỉ một lối ta chưa từng đi.'}},
  elder:{name:'Trưởng làng An',role:'Người gìn giữ văn khế của thôn',portrait:'elder',
    nature:'Kiên nhẫn, coi trọng lời hứa đã làm hơn lời hứa đã nói.',
    purpose:'Giữ tên những người từng chăm nom dòng nước Tây Lĩnh.',
    village:{
      first:'Sổ chia nước của thôn đấy. Trang cũ đã mỏng lắm.',
      later:'Ta chép lại sổ chia nước. Tên nào đọc chưa chắc, cứ để trống đấy đã. Còn người ở xóm dưới để hỏi.',
      realm:'Luyện Khí rồi ư? Ta cũng từng mong có căn cơ ấy. Có một việc lật hết mấy hòm sổ vẫn chẳng ra. Vì sao nước về được cả hai xóm?',
      milestone:'Nghe nói ngươi vừa giữ được một cột mốc quan trọng. Trong sổ của ta, một lời hứa lớn luôn có nhiều dòng để ghi từng việc nhỏ.'
    }},
  market:{name:'Thương nhân Lâm',role:'Người coi sạp hàng và đường buôn',portrait:'merchant',
    nature:'Thẳng thắn, nhớ xuất xứ của từng món hàng.',
    purpose:'Gây lại sạp hàng bằng những thứ dân thôn có thể giữ và dùng lâu dài.',
    village:{
      first:'Thúng buộc lạt đỏ ấy à? Không bán đâu. Hạt giống của xóm dưới, lát họ đến lấy.',
      later:'Bọc vải kia à? Ngoài giá tiền, ta ghi cả chỗ nhặt được. Qua vài tay, người ta còn nhớ mỗi cái giá.',
      realm:'Luyện Khí rồi à? Cân linh thảo thì ta cân được. Nhìn cả vạt mà biết cây nào đã già, ta chịu. Ngươi biết thì cho ta học với.',
      milestone:'Có khách hỏi mua cả thúng giống. Ta để riêng cho xóm dưới, không tính vào hàng đi đèo.'
    }},
  shrine:{name:'Người giữ đèn',role:'Người chăm đèn và nơi tĩnh tu',portrait:'keeper',
    nature:'Điềm đạm, để người đối diện tự chọn nhịp của mình.',purpose:'Giữ nơi tĩnh tu mở cửa cho dân làng.'},
  forge:{name:'Thợ rèn Đào',role:'Thợ rèn Thôn Khởi Nguyên',portrait:'smith',
    nature:'Ít lời, nhớ từng vết mẻ trên chuôi kiếm.',purpose:'Giữ công cụ và trang bị của dân làng dùng được lâu hơn.'}
};

export const encounterClues={
  ...destinyClues,
  'water-path':{title:'Đường người giữ nước',text:'Dọc triền trúc nhìn lên đồi có dấu tích một người giữ dòng nước cũ.'},
  'safe-crossing':{title:'Lối qua nước cạn',text:'Giữ thượng nguồn bên tay trái và theo doi đá về cổng thôn.'},
  'water-oath':{title:'Lời ước chia nước',text:'Ba vạch khắc ghi ba lượt mở máng. Dòng cuối dành lượt đầu cho ruộng vừa gieo.'},
  'lost-keeper':{title:'Người sửa máng vô danh',text:'Trưởng làng An nhớ người sửa máng theo cách họ để lại lượt nước cho xóm dưới. Tên người đã mất khỏi sổ.'},
  'quiet-niche':{title:'Nơi sương ngừng trôi',text:'Sau vạt thảo mộc có một hõm đất khuất gió, nơi tiếng suối nghe nhỏ đến mức có thể tĩnh tu.'},
  'water-measure':{title:'Chỗ ba rãnh gặp nhau',text:'An đối chiếu ba vạch với sổ chia nước. Trên bờ đông cầu còn một phiến đá có ba rãnh thấp.'},
  'water-study':{title:'Mở lượt nước đầu',text:'Ruộng vừa gieo nhận lượt đầu, rồi tới xóm dưới. Người giữ nước để phần của mình sau cùng.'},
  'water-guardian':{title:'Dấu chân người canh lối',text:'Vết thú quanh bãi trúc cho biết Tinh Anh từng canh đường đi tới máng hạ nguồn.'},
  'seed-reserve':{title:'Giữ mùa giống ở bìa rừng',text:'Thương nhân Lâm để nguyên vạt cây và ghi nơi hái giống sau khi quả chín.'}
};

export const encounters={
  ...destinyEncounters,
  stream:{name:'Gặp gỡ bên dòng suối',kind:'Nhân duyên',tier:'small',start:'bank',revisit:'read',
    nodes:{
      bank:{speaker:'hermit',text:'Có người ngồi sát mép nước, tay ép lên vết thương, cuốn sổ đặt trên tảng đá. “Ngươi đứng đó được rồi. Tảng đá dưới chân ta trơn lắm.”',
        choices:{
          help:{label:'Băng vết thương và dìu lên bờ',next:'helped',clues:['safe-crossing'],bond:['hermit','river-care'],world:'Tạ Vân nhận lời về thôn nghỉ.'},
          ask:{label:'Hỏi vì sao ông ở đây',next:'heard',clues:['water-path'],bond:['hermit','river-talk'],world:'Ghi lại lời kể về người giữ nước.'},
          guide:{label:'Chỉ đường về làng',next:'guided',clues:['safe-crossing'],world:'Tạ Vân đánh dấu lối cạn theo lời chỉ của bạn.'},
          decline:{label:'Để ông nghỉ và rời đi',next:'left',world:'Giữ yên bờ suối để Tạ Vân tự nghỉ.'}
        }},
      helped:{speaker:'hermit',text:'“Ta nợ ngươi một chỗ trên bản đồ. Nếu vào thôn trước, cứ để mắt tới khoảng đất cạnh Linh Thụ. Ta sẽ tìm đến đó.”'},
      heard:{speaker:'hermit',text:'“Người xưa đặt đá dọc dòng để nhớ cách chia nước. Lên triền trúc mà tìm, nhìn phía khuất nắng.”'},
      guided:{speaker:'hermit',text:'“Vệt nước cạn, rồi theo lối đất lên cổng. Được rồi. Chờ nước xuống, ta tự đi được.”'},
      left:{speaker:'hermit',text:'Tạ Vân gật nhẹ, kéo cuốn sổ lại gần. Bên doi đá chỉ còn tiếng nước.'}
    }},
  stele:{name:'Bia đá vô danh',kind:'Truyền thừa',tier:'small',start:'inscription',revisit:'read',
    nodes:{
      inscription:{art:'stele',text:'Dưới chân bia là đoạn máng vỡ. Trên mặt đá, ba gợn nước được khắc sâu hơn những chữ còn lại.',
        choices:{
          study:{label:'Nghiên cứu văn tự',next:'read',when:[{focus:600},{realm:'qi'},{wisdom:2}],
            hint:'Cần 10 phút tập trung đã xác nhận, Luyện Khí hoặc Trí tuệ từ 2.',
            clues:['water-oath'],world:'Đọc được lời ước khắc trên bia.'},
          copy:{label:'Sao lại những nét còn rõ',next:'rubbing',world:'Giữ bản sao để đối chiếu với sổ của Trưởng làng An.'},
          ask:{label:'Về làng hỏi Trưởng làng An',next:'question',world:'Ghi câu hỏi về máng nước và người dựng bia.'}
        }},
      rubbing:{at:'elder',speaker:'elder',label:'Đối chiếu bản sao bia đá',away:'Mực đã khô trên bản sao. Mang những nét này đến Trưởng làng An để đối chiếu sổ chia nước.',
        text:'“Ba vạch này là ba lượt mở máng. Thế mà trong sổ… Khoan, ta đã ngắt câu ở vạch thứ ba. Đọc dòng cuối với ta xem.”',
        choices:{compare:{label:'Cùng đối chiếu sổ chia nước',next:'read',clues:['water-oath'],bond:['elder','water-record'],
          world:'Cùng Trưởng làng An khôi phục dòng cuối của lời ước.'}}},
      question:{at:'elder',speaker:'elder',label:'Hỏi về người dựng bia',away:'Trưởng làng An có thể biết chuyện của người dựng bia và đoạn máng vỡ dưới chân đá.',
        text:'“Người sửa máng đến trước mùa hạn. Khi người ấy đi, xóm dưới vẫn có nước. Ta còn nhớ từng thửa ruộng được cứu. Tên thì tìm mãi chưa ra.”',
        choices:{listen:{label:'Ghi lại chuyện người sửa máng',next:'history',clues:['lost-keeper'],bond:['elder','water-memory'],
          world:'Ghi lại câu chuyện được Trưởng làng An kể.'}}},
      read:{art:'stele',text:'Dòng cuối dành lượt nước sớm nhất cho ruộng mới gieo. Người khắc để phần dành cho mình trống.'},
      history:{art:'stele',text:'Tên người sửa máng vẫn chưa tìm thấy. Lời kể đã được ghi vào Thiên Địa Ký.'}
    }},
  herbs:{name:'Linh thảo trong sương',kind:'Thiên địa cơ duyên',tier:'small',start:'dew',revisit:'read',
    nodes:{
      dew:{art:'mist-herbs',text:'Những giọt sương đọng yên trên đầu nụ dù gió làm trúc lay. Dưới cụm cây vẫn còn vài chồi chưa mở.',
        choices:{
          harvest:{label:'Thu hái một nhánh đã trưởng thành',next:'harvested',reward:{spirit:3},
            world:'Thu một nhánh, hấp thu 3 linh lực và giữ nguyên các chồi non.'},
          protect:{label:'Để cây sinh trưởng và quan sát quanh vạt cỏ',next:'sheltered',clues:['quiet-niche'],
            world:'Giữ nguyên vạt thảo mộc và tìm ra lối tĩnh tu ở Hõm Tĩnh Vân.'},
          report:{label:'Ghi đường đi rồi báo Thương nhân Lâm',next:'reporting',
            world:'Sẽ kể cho Thương nhân Lâm về nơi tìm thấy vạt cây.'}
        }},
      reporting:{at:'market',speaker:'market',label:'Kể về vạt linh thảo',away:'Vạt cây vẫn nguyên. Đến sạp hàng và cho Thương nhân Lâm xem đường đi.',
        text:'“Còn nụ thì khoan. Chỉ ta lối tới vạt ấy. Đợi quả chín, ta sang lấy giống.”',
        choices:{share:{label:'Chỉ lối và cùng ghi mùa lấy giống',next:'reserved',clues:['seed-reserve'],bond:['market','seed-keeping'],
          world:'Đã lập dấu giữ giống với Thương nhân Lâm.'}}},
      harvested:{art:'mist-herbs',text:'Một nhánh cho 3 linh lực. Gió đã hong khô vết ngắt, những chồi non vẫn nguyên.'},
      sheltered:{art:'mist-herbs',text:'Khi dừng chân đủ lâu, ngươi nghe tiếng nước tắt dần sau mô đá. Có một chỗ ngồi khô ráo ngay bên kia.'},
      reserved:{art:'mist-herbs',text:'Tấm dấu gỗ của Thương nhân Lâm ghi “Chờ quả chín”. Vạt cây được để lại cho mùa giống.'}
    }},
  inheritance:{name:'Truyền thừa của Người giữ nước',kind:'Truyền thừa',tier:'medium',place:'sluice',start:'council',revisit:'read',
    offer:{at:'elder',label:'Đối chiếu dấu vết người giữ nước',when:[
      {place:'stream',clues:['water-oath','lost-keeper'],growth:true},
      {place:'stream',waterWitness:true}
    ]},
    nodes:{
      council:{at:'elder',speaker:'elder',lead:'Đối chiếu sổ chia nước với Trưởng làng An.',label:'Đối chiếu dấu vết người giữ nước',
        text:'“Sổ thôn chép ba lượt mở máng. Bên suối còn hòn đá để đặt tay theo nhịp nước. Ai giữ được nhịp thì nghe ra lúc cần nhường lượt.”',
        variants:[
          {when:[{clue:'water-path'}],text:'An trải ghi chép của Tạ Vân cạnh sổ thôn. “Vệt ông ấy lần theo đúng lối người mở máng ngày trước. Họ để lại ba dấu ở chỗ hạ nguồn đổi bờ.”'},
          {when:[{clue:'safe-crossing'}],text:'“Ngươi biết doi đá nước cạn rồi. Khi trở qua cầu, cứ theo bờ hướng về ngã rẽ. Dấu xưa ở đó thấp đến mức phải dừng chân mới thấy.”'}
        ],
        choices:{correlate:{label:'Đối chiếu lời kể với đường bờ suối',next:'seal',clues:['water-measure'],
          world:'An chỉ chỗ phiến đá thấp bên bờ đông cầu.'}}},
      seal:{art:'stele',lead:'Theo manh mối bên cầu. Phiến đá có hai cách tiếp cận.',text:'Nước lướt qua ba rãnh. Dấu tay mòn nằm cạnh rãnh đầu. Một vạch nhỏ khắc tên bãi trúc nơi thú canh lối đi tuần.',
        challenge:'elite',
        choices:{
          read:{label:'Đọc dấu rãnh và thử dẫn nước',next:'channel',world:'Theo dấu vết cũ để hiểu lượt nước đầu.'},
          prove:{label:'Ghi chứng tích đã vượt thử thách Tinh Anh',next:'guardian',
            when:[{grove:'elite'}],proof:'grove:elite',hint:'Cần thắng Thanh Lang Tinh Anh. Chiến thắng đã ghi trước đây cũng được tính.',
            clues:['water-guardian'],bond:['elder','guardian-current'],
            world:'Đặt chứng tích bãi trúc cạnh phiến đá và lĩnh ngộ Thủy Tức.'}
        }},
      channel:{art:'stele',lead:'Trở lại phiến đá và chọn thứ tự đưa nước vào ruộng.',text:'Vạt đất khô cuối máng vừa được gieo lại. Vạch đầu trên bia dành cho ruộng mới gieo. Hai vạch sau chia phần còn lại cho xóm dưới và người giữ máng.',
        choices:{water:{label:'Mở rãnh đầu cho ruộng vừa gieo',next:'observed',when:[{waterWitnessRoute:true}],hideWhenUnavailable:true,
          clues:['water-study'],world:'Nước chạm luống vừa gieo. Đây là lượt mở máng, không phải lĩnh ngộ Thủy Tức.'},
          release:{label:'Chọn cho ruộng vừa gieo nhận nước trước',next:'steward',when:[{waterWitnessRoute:false}],hideWhenUnavailable:true,
          clues:['water-study'],bond:['elder','steward-current'],
          world:'Dẫn lượt nước đầu tới ruộng vừa gieo và lĩnh ngộ Thủy Tức.'}}},
      observed:{art:'stele',lead:'Lượt nước đầu đã tới ruộng. Việc mở máng đã xong; thử sức là một con đường riêng.',
        text:'Mép luống vừa gieo sẫm lại. Trong rãnh xuống xóm dưới, một chiếc lá còn nằm yên trên đá.',
        note:'Đã thử lượt nước đầu. Chưa học Thủy Tức.',
        choices:{practice:{label:'Tập chuyển nhịp chia nước vào Hộ Thể',next:'steward',when:[{growth:true}],
          hint:'Luyện khí khi đã hoàn thành một mục tiêu, xác nhận 10 phút tập trung hoặc bước vào Luyện Khí.',
          bond:['elder','steward-current'],
          world:'Tập đổi nhịp thở theo ba lượt mở máng và lĩnh ngộ Thủy Tức.'},prove:{label:'Đặt chứng tích bãi trúc cạnh ba rãnh',next:'guardian',
          when:[{grove:'elite'}],proof:'grove:elite',hideWhenUnavailable:true,
          clues:['water-guardian'],bond:['elder','guardian-current'],
          world:'Đặt chứng tích bãi trúc cạnh phiến đá và lĩnh ngộ Thủy Tức.'}},challenge:'elite'},
      steward:{art:'stele',inheritance:'water-breath',
        text:'Nước khẽ dâng tới đúng vạch đầu. Lữ khách nhớ nhịp mở máng và đem nhịp thở ấy vào Linh Khí Hộ Thể.'},
      guardian:{art:'stele',inheritance:'water-breath',
        text:'Nhịp thở sau trận đánh chậm dần theo nước chảy. Người canh lối và người mở máng đều học cách vững lòng trước khi hành động.'}
    }}
};


export const relationshipMoments={
  ...destinyMoments,
  'river-care':{label:'Dìu Tạ Vân khỏi mép nước',rank:'Quen biết'},
  'river-talk':{label:'Nghe Tạ Vân kể về người giữ nước',rank:'Sơ giao'},
  'village-return':{label:'Gặp lại Tạ Vân cạnh Linh Thụ Bạch Hoa',rank:'Thiện hữu'},
  'water-record':{label:'Đối chiếu lời ước chia nước với Trưởng làng An',rank:'Quen biết'},
  'water-memory':{label:'Nghe Trưởng làng An kể về người sửa máng cũ',rank:'Quen biết'},
  'seed-keeping':{label:'Ghi mùa lấy giống cùng Thương nhân Lâm',rank:'Quen biết'},
  'guardian-current':{label:'Ghi chứng tích người canh lối',rank:'Quen biết'},
  'steward-current':{label:'Phục hồi thứ tự mở máng',rank:'Quen biết'}
};


export const cultivationPaths={
  sword:'Kiếm đạo',spell:'Pháp đạo',body:'Thể đạo',soul:'Hồn đạo',formation:'Trận đạo',beast:'Ngự thú đạo'
};
export const inheritances={
  'water-breath':{name:'Thủy Tức',path:'body',tier:'medium',wardBonus:.45,
    effect:'Linh Khí Hộ Thể kéo dài thêm 0,45 giây, từ 1,35 lên 1,80 giây.'}
};
