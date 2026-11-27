export const fields = {
  'Học tập':'Trí tuệ', 'Công việc':'Năng lực', 'Sức khỏe':'Thể chất',
  'Tài chính':'Tài phú', 'Kỷ luật':'Ý chí', 'Tinh thần':'Tâm cảnh',
  'Quan hệ xã hội':'Tâm cảnh', 'Nghỉ ngơi':'Tâm cảnh', 'Tùy chỉnh':'Năng lực'
};
export const difficulties = ['Rất dễ','Dễ','Trung bình','Khó','Rất khó'];
export const priorities = ['Thấp','Vừa','Cao'];
export const periods = {daily:'Hằng ngày', weekdays:'Theo thứ trong tuần', weekly:'Hằng tuần', monthly:'Hằng tháng', interval:'Mỗi N ngày', long:'Dài hạn', once:'Một lần'};
export const avatars = ['Thanh Vân','Mặc Vũ','Kim Diệp'];
export const items = {
  sword:{name:'Mộc Kiếm',slot:'weapon',stat:'Công kích',power:6,quality:'Phàm phẩm',source:'Mục tiêu đầu tiên'},
  charm:{name:'Ngọc Trúc',slot:'charm',stat:'Phòng ngự',power:2,quality:'Phàm phẩm',source:'Ảnh Nha'},
  armor:{name:'Áo Huyền Lâm',slot:'armor',stat:'Phòng ngự',power:4,quality:'Linh phẩm',source:'Thạch Vệ'},
  blade:{name:'Kiếm Trấn Vụ',slot:'weapon',stat:'Công kích',power:12,quality:'Linh phẩm',source:'Vụ Linh'}
};
export const enemies = [
  {name:'Vụ Hồ',detail:'Linh hồ bị Hắc Vụ lôi kéo quanh cổng làng.',icon:'fox',hp:22,attack:5,defense:1,cost:3,level:1,xp:20,stone:8},
  {name:'Ảnh Nha',detail:'Bầy quạ ẩn giữa những ngọn trúc ven thôn.',icon:'crow',hp:39,attack:10,defense:2,cost:5,level:2,xp:35,stone:14,loot:'charm'},
  {name:'Thạch Vệ',detail:'Tượng đá canh giữ chân đền cổ.',icon:'guard',hp:58,attack:14,defense:4,cost:7,level:3,xp:55,stone:22,loot:'armor'},
  {name:'Vụ Linh',detail:'Chủ nhân của màn sương trên đỉnh đền.',icon:'boss',hp:90,attack:19,defense:5,cost:10,level:4,xp:100,stone:40,loot:'blade'}
];

export const focusPresets=[15,25,45,60,90];
export const cultivationMethods=[
  {name:'Bế quan',icon:'focus',detail:'Làm việc hoặc học tập theo phiên. Thời gian đã xác nhận nuôi dưỡng linh lực.'},
  {name:'Ngộ đạo',icon:'tasks',detail:'Ghi việc đọc và nghiên cứu trong nhóm Học tập để rèn Trí tuệ.'},
  {name:'Luyện thể',icon:'slot-armor',detail:'Ghi buổi vận động trong nhóm Sức khỏe để rèn Thể chất.'},
  {name:'Dưỡng tâm',icon:'crest',detail:'Ghi thiền hoặc chăm sóc tinh thần trong nhóm Tinh thần để rèn Tâm cảnh.'},
  {name:'Tĩnh dưỡng',icon:'moon',detail:'Dành một khoảng nghỉ. Tổng thời gian tập trung và thành quả đã nhận vẫn được giữ.'}
];
export const focusMilestones=[
  [1,'Tĩnh Tâm Sơ Nhập'],[5,'Bền Tâm'],[10,'Ngưng Thần'],[25,'Trúc Tâm'],
  [50,'Tĩnh Hải'],[100,'Vân Tâm'],[250,'Thiền Nguyệt'],[500,'Minh Tâm'],[1000,'Thiên Tâm']
];
