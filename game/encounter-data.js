import {trailWaypoints} from './trail-layout.js';

// Canonical IDs are part of the save format. Keep old choices readable when extending the story.
export const explorationPlaces={
  stream:{name:'Suối Thanh Trúc',...trailWaypoints.bank,hint:'Theo tiếng nước qua lối đá phía tây.',
    detail:'Nước từ Tây Lĩnh đổ qua một doi đá cạnh lối rừng.',event:'stream',art:'hermit-bank'},
  stele:{name:'Di tích bia vô danh',...trailWaypoints.stele,hint:'Xem triền phía bắc, nơi dấu nước cũ khuất nắng.',rumor:'water-path',
    detail:'Một tấm bia và nền máng xây thấp còn sót lại dưới vách đá phía bắc.',event:'stele',art:'stele'},
  herbs:{name:'Vạt Linh Thảo',...trailWaypoints.herbs,hint:'Sương đọng dọc mé đông của bãi trúc.',
    detail:'Cụm cây kết nụ trong bóng trúc ở mé đông.',event:'herbs',art:'mist-herbs',
    when:[{focus:900},{milestone:true},{realm:'qi'}]},
  quiet:{name:'Hõm Tĩnh Vân',...trailWaypoints.quiet,hint:'Một hõm đất kín gió phía sau vạt thảo mộc.',rumor:'quiet-niche',
    detail:'Tiếng nước dịu lại sau vách đá. Có thể ngồi xuống dành một phiên tập trung.',
    when:[{clue:'quiet-niche'}],art:'quiet'}
};

export const encounterResidents={
  hermit:{name:'Tạ Vân',role:'Tu sĩ du phương',portrait:'hermit',
    nature:'Kín tiếng và quan sát kỹ. Có thói quen ghi cả những lối đi bị bỏ quên.',
    purpose:'Vẽ lại lối nước cũ để người qua Tây Lĩnh có đường về.',
    village:{first:'Ngươi đến trước ta thật. Ta mượn được một chiếc ghế ở gốc hoa. Ta sẽ vẽ lại chỗ nước xiết để người sau khỏi trượt như ta.',
      later:'Mép bản đồ này vẫn còn trống. Ta chừa chỗ cho những lối người trong thôn nhớ mà ta chưa biết.'}},
  elder:{name:'Trưởng làng An',role:'Người gìn giữ văn khế của thôn',portrait:'elder',
    nature:'Kiên nhẫn, coi trọng lời hứa đã làm hơn lời hứa đã nói.',
    purpose:'Giữ tên những người từng chăm nom dòng nước Tây Lĩnh.',
    village:{
      first:'Hồi nhỏ, ta từng xóa tên mình khỏi sổ chia nước vì ngại trực phiên sớm. Cha ta bảo: con có thể bỏ phiên, nhưng đừng để người khác phải đoán ai sẽ đến.',
      later:'Ta vừa chép lại sổ chia nước. Chữ nào chưa chắc, ta để trống cho người còn nhớ bổ sung.',
      realm:'Ngươi đã bước vào Luyện Khí. Ta từng mong mình có căn cơ ấy. Còn bây giờ, điều ta muốn nhất là có người nhớ vì sao con suối chảy qua cả hai xóm.',
      milestone:'Nghe nói ngươi vừa giữ được một cột mốc quan trọng. Trong sổ của ta, một lời hứa lớn luôn có nhiều dòng để ghi từng việc nhỏ.'
    }},
  market:{name:'Thương nhân Lâm',role:'Người coi sạp hàng và đường buôn',portrait:'merchant',
    nature:'Thẳng thắn, nhớ xuất xứ của từng món hàng.',
    purpose:'Gây lại sạp hàng bằng những thứ dân thôn có thể giữ và dùng lâu dài.',
    village:{
      first:'Ta từng bán sạch hạt giống dự phòng để có vốn qua đèo. Mùa sau thôn không còn giống để gieo. Giờ ta giữ lại phần để trồng trước khi tính phần đem bán.',
      later:'Thấy món hàng bọc vải kia không? Ta ghi cả nơi nhặt được nó. Một món đồ đi qua nhiều tay quá dễ mất tên.',
      realm:'Đã Luyện Khí rồi à? Ta chỉ biết cân thảo mộc. Nếu ngươi luyện được cách phân biệt cây non và cây già, cho ta theo học một buổi.',
      milestone:'Ngươi theo đuổi được một việc dài hơi đấy. Ta mất cả một mùa mới học được cách để dành giống thay vì bán cho hết phiên chợ.'
    }},
  shrine:{name:'Người giữ đèn',role:'Người chăm đèn và nơi tĩnh tu',portrait:'keeper',
    nature:'Điềm đạm, để người đối diện tự chọn nhịp của mình.',purpose:'Giữ nơi tĩnh tu mở cửa cho dân làng.'},
  forge:{name:'Thợ rèn Đào',role:'Thợ rèn Thôn Khởi Nguyên',portrait:'smith',
    nature:'Ít lời, nhớ từng vết mẻ trên chuôi kiếm.',purpose:'Giữ công cụ và trang bị của dân làng dùng được lâu hơn.'}
};

export const encounterClues={
  'water-path':{title:'Đường người giữ nước',text:'Dọc triền trúc nhìn lên đồi có dấu tích một người giữ dòng nước cũ.'},
  'safe-crossing':{title:'Lối qua nước cạn',text:'Giữ thượng nguồn bên tay trái và theo doi đá về cổng thôn.'},
  'water-oath':{title:'Lời ước chia nước',text:'Ba vạch khắc ghi ba lượt mở máng. Dòng cuối dành lượt đầu cho ruộng vừa gieo.'},
  'lost-keeper':{title:'Người sửa máng vô danh',text:'Trưởng làng An nhớ người sửa máng theo cách họ để lại lượt nước cho xóm dưới. Tên người đã mất khỏi sổ.'},
  'quiet-niche':{title:'Nơi sương ngừng trôi',text:'Sau vạt thảo mộc có một hõm đất khuất gió, nơi tiếng suối nghe nhỏ đến mức có thể tĩnh tu.'},
  'seed-reserve':{title:'Giữ mùa giống ở bìa rừng',text:'Thương nhân Lâm để nguyên vạt cây và ghi nơi hái giống sau khi quả chín.'}
};

export const encounters={
  stream:{name:'Gặp gỡ bên dòng suối',kind:'Nhân duyên',start:'bank',revisit:'read',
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
  stele:{name:'Bia đá vô danh',kind:'Truyền thừa',start:'inscription',revisit:'read',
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
        text:'“Ba vạch này là ba lượt mở máng. Ta đã chép một vạch thành dấu ngắt câu. Đưa ta xem dòng cuối, lần này mình đọc cùng nhau.”',
        choices:{compare:{label:'Cùng đối chiếu sổ chia nước',next:'read',clues:['water-oath'],bond:['elder','water-record'],
          world:'Cùng Trưởng làng An khôi phục dòng cuối của lời ước.'}}},
      question:{at:'elder',speaker:'elder',label:'Hỏi về người dựng bia',away:'Trưởng làng An có thể biết chuyện của người dựng bia và đoạn máng vỡ dưới chân đá.',
        text:'“Người sửa máng đến trước mùa hạn. Khi người ấy đi, xóm dưới vẫn có nước. Ta còn nhớ các ruộng mình đã cứu. Tên thì ta tìm mãi chưa ra.”',
        choices:{listen:{label:'Ghi lại chuyện người sửa máng',next:'history',clues:['lost-keeper'],bond:['elder','water-memory'],
          world:'Ghi lại câu chuyện được Trưởng làng An kể.'}}},
      read:{art:'stele',text:'Dòng cuối dành lượt nước sớm nhất cho ruộng mới gieo. Người khắc để phần dành cho mình trống.'},
      history:{art:'stele',text:'Tên người sửa máng vẫn chưa tìm thấy. Lời kể đã được ghi vào Thiên Địa Ký.'}
    }},
  herbs:{name:'Linh thảo trong sương',kind:'Thiên địa cơ duyên',start:'dew',revisit:'read',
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
        text:'“Nụ còn ngậm sương thì quả chưa già. Để ta đánh dấu tới mùa thu giống. Ngươi có thể chỉ chỗ này trên bản đồ cho ta được chứ?”',
        choices:{share:{label:'Chỉ lối và cùng ghi mùa lấy giống',next:'reserved',clues:['seed-reserve'],bond:['market','seed-keeping'],
          world:'Đã lập dấu giữ giống với Thương nhân Lâm.'}}},
      harvested:{art:'mist-herbs',text:'Một nhánh cho 3 linh lực. Gió đã hong khô vết ngắt, những chồi non vẫn nguyên.'},
      sheltered:{art:'mist-herbs',text:'Khi dừng chân đủ lâu, ngươi nghe tiếng nước tắt dần sau mô đá. Có một chỗ ngồi khô ráo ngay bên kia.'},
      reserved:{art:'mist-herbs',text:'Tấm dấu gỗ của Thương nhân Lâm ghi “Chờ quả chín”. Vạt cây được để lại cho mùa giống.'}
    }}
};


export const relationshipMoments={
  'river-care':{label:'Dìu Tạ Vân khỏi mép nước',rank:'Quen biết'},
  'river-talk':{label:'Nghe Tạ Vân kể về người giữ nước',rank:'Sơ giao'},
  'village-return':{label:'Gặp lại Tạ Vân cạnh Linh Thụ Bạch Hoa',rank:'Thiện hữu'},
  'water-record':{label:'Đối chiếu lời ước chia nước với Trưởng làng An',rank:'Quen biết'},
  'water-memory':{label:'Nghe Trưởng làng An kể về người sửa máng cũ',rank:'Quen biết'},
  'seed-keeping':{label:'Ghi mùa lấy giống cùng Thương nhân Lâm',rank:'Quen biết'}
};
