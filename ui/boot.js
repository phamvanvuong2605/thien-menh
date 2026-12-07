// Điểm vào: ?md=1 mở bài thử Ma đạo độc lập (không nạp ứng dụng chính, không chạm bản lưu).
// ?khac=1 mở nguyên mẫu Cốt Đài MD3a, ?khac=2 mở Cốt Đài Linh Cảnh MD3a.1, ?khac=3 mở Linh Cảnh Hóa Hình MD3a.2 (cả ba mặc định dùng dữ liệu mẫu riêng).
const route=new URLSearchParams(location.search);
if(route.get('md')==='1'){
  const {startMD1}=await import('./ma-dao/md1.js');
  startMD1().catch(error=>{document.body.textContent='Không mở được bài thử MD1: '+error.message;});
} else if(route.get('khac')==='1'){
  const {startCotDai}=await import('./cot-dai/page.js');
  startCotDai().catch(error=>{document.body.textContent='Không mở được Cốt Đài: '+error.message;});
} else if(route.get('khac')==='2'){
  const {startLinhCanh}=await import('./cot-dai/linh-canh/page.js');
  startLinhCanh().catch(error=>{document.body.textContent='Không mở được Cốt Đài Linh Cảnh: '+error.message;});
} else if(route.get('khac')==='3'){
  const {startLinhCanh}=await import('./cot-dai/linh-canh/page.js');
  startLinhCanh({variant:'md3a2'}).catch(error=>{document.body.textContent='Không mở được Linh Cảnh Hóa Hình: '+error.message;});
} else if(route.get('khac')==='6'){
  // ART LAB 3.1 · Quy Lão Hiện Hình: Linh Cảnh Hóa Hình MD3a.2 nguyên bản + một lớp sinh linh. Chỉ dùng dữ liệu mẫu.
  const {startLinhCanh}=await import('./cot-dai/linh-canh/page.js');
  const {extendQuyLao}=await import('./cot-dai/quy-lao/hien-hinh.js');
  startLinhCanh({variant:'md3a2',label:'Quy Lão Hiện Hình · ART LAB 3.1',extend:extendQuyLao,sampleOnly:true}).catch(error=>{document.body.textContent='Không mở được Quy Lão Hiện Hình: '+error.message;});
} else await import('./app.js');
