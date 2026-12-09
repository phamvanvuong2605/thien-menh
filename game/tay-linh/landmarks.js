// Sáu điểm trên đường lên đền, từ chân núi lên đỉnh. Nội dung theo TL1_HAC_VU_DEN_CO.md (mục 3.5).
// Đoạn kể dựa vào môi trường, không đưa lời khuyên, không giải thích thân thế hay sức mạnh của ánh sáng.
export const MAX_STORY_WORDS=60;

export const LANDMARKS=[
  {id:'thon-khoi-nguyen',name:'Thôn Khởi Nguyên',elevation:'Chân núi',x:.34,y:.935,
    art:{src:'/assets/art/khoi-nguyen-small.webp',size:'cover',pos:'50% 62%'},
    story:'Mái ngói thấp chen nhau trên một gờ đất cao hơn lòng suối. Hai xóm chia nhau một dòng nước, mỗi lượt mở máng được khắc thành một vạch trên đá. Sương bò dọc lòng suối từ chiều, còn trong sân vẫn nghe rõ tiếng gáo chạm thành chum.'},
  {id:'suoi-thanh-truc',name:'Suối Thanh Trúc',elevation:'Doi đá phía tây',x:.60,y:.745,
    art:{src:'/assets/valley.webp',size:'260%',pos:'46% 78%'},
    story:'Nước ở doi đá chảy chậm, ít bọt và lạnh tay quanh năm. Trên phiến đá thấp bên bờ, vạch cũ và vạch mới nằm chồng lên nhau. Trúc mọc dày đến sát mép sương thì dừng, như có người kẻ ranh.'},
  {id:'loi-nuoc-cu',name:'Lối Nước Cũ',elevation:'Triền bắc',x:.36,y:.50,
    art:{src:'/assets/cinematic/stele.webp',size:'contain',pos:'50% 50%'},
    story:'Máng đá vỡ thành từng bậc, rêu phủ kín phần còn nguyên. Giữa đoạn gãy, một tấm bia đứng nghiêng, khắc ba gợn nước sâu hơn các chữ quanh nó. Mùa mưa, nước vẫn chảy qua đây theo lối đã nhớ chứ không theo máng.'},
  {id:'them-quan-suong',name:'Thềm Quán Sương',elevation:'Sườn cao, ngang biển mây',x:.69,y:.19,
    art:{src:'/assets/art/tay-linh.webp',size:'330%',pos:'78% 42%'},
    story:'Một gờ đá phẳng trên mép vực, mái đình gãy mất một góc. Cột đá giữa thềm có vạch mòn từ gốc lên ngọn. Ba rãnh xòe như nan quạt chạy ra mép vực; rãnh nào sương đi qua nhiều thì nhẵn hơn.'},
  {id:'bac-thach-ve',name:'Bậc Thạch Vệ',elevation:'Chân đền cổ',x:.775,y:.15,
    art:{src:'/assets/art/guard.webp',size:'contain',pos:'50% 50%'},
    story:'Những pho tượng đá đứng hai bên bậc, vai đã mọc cây. Vòng đồng treo trước ngực kêu khẽ mỗi khi sương lướt qua. Vân xanh trong đá lúc sáng lúc tắt, và bậc thang mòn lõm ở những chỗ người ta không còn đặt chân.'},
  {id:'cong-huyen-do',name:'Cổng Huyền Độ',elevation:'Đỉnh Tây Lĩnh',x:.905,y:.09,
    art:{src:'/assets/art/tay-linh.webp',size:'520%',pos:'93% 14%'},
    story:'Cổng nhiều tầng mái, tấm biển mòn đến chỉ còn nét. Sau cổng, sương đặc chảy ra từ một miệng giếng đá rồi rẽ theo các rãnh xuống sườn. Xa hơn, một con kênh đá chạy tiếp về phía tây, tới nơi chưa ai đặt tên.'}
];

export function wordCount(text) {
  return String(text).split(/\s+/).filter(w=>/[\p{L}\p{N}]/u.test(w)).length;
}
export const landmarkById=id=>LANDMARKS.find(l=>l.id===id);
