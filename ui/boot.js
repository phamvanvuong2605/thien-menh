// Điểm vào: ?md=1 mở bài thử Ma đạo độc lập (không nạp ứng dụng chính, không chạm bản lưu).
// ?khac=1 mở nguyên mẫu Cốt Đài MD3a, ?khac=2 mở Cốt Đài Linh Cảnh MD3a.1, ?khac=3 mở Linh Cảnh Hóa Hình MD3a.2, ?khac=4 mở Cốt Đài Ngộ Đạo MD3a.3 (cả bốn mặc định dùng dữ liệu mẫu riêng).
// ?khac=5 mở nguyên mẫu Lab01 · Ba mươi ngày (Cửa Hạ chạy trong bộ nhớ; Cửa riêng chỉ dùng khóa thien-menh.lab01).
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
} else if(route.get('khac')==='4'){
  const {startNgoDao}=await import('./cot-dai/ngo-dao/page.js');
  startNgoDao().catch(error=>{document.body.textContent='Không mở được Cốt Đài Ngộ Đạo: '+error.message;});
} else if(route.get('khac')==='5'){
  const {startLab01}=await import('./cot-dai/lab01/page.js');
  startLab01().catch(error=>{document.body.textContent='Không mở được Lab01: '+error.message;});
} else await import('./app.js');
