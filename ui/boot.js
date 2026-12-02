// Điểm vào: ?md=1 mở bài thử Ma đạo độc lập (không nạp ứng dụng chính, không chạm bản lưu).
// ?khac=1 mở nguyên mẫu Cốt Đài MD3a (mặc định dùng dữ liệu mẫu riêng).
const route=new URLSearchParams(location.search);
if(route.get('md')==='1'){
  const {startMD1}=await import('./ma-dao/md1.js');
  startMD1().catch(error=>{document.body.textContent='Không mở được bài thử MD1: '+error.message;});
} else if(route.get('khac')==='1'){
  const {startCotDai}=await import('./cot-dai/page.js');
  startCotDai().catch(error=>{document.body.textContent='Không mở được Cốt Đài: '+error.message;});
} else await import('./app.js');
