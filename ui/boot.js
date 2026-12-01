// Điểm vào: ?md=1 mở bài thử Ma đạo độc lập (không nạp ứng dụng chính, không chạm bản lưu).
if(new URLSearchParams(location.search).get('md')==='1'){
  const {startMD1}=await import('./ma-dao/md1.js');
  startMD1().catch(error=>{document.body.textContent='Không mở được bài thử MD1: '+error.message;});
} else await import('./app.js');
