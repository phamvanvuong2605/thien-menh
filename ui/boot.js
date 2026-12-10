// Điểm vào tối giản: ?khac=3 mở Cốt Đài MD3a.2 "Linh Cảnh Hóa Hình" (mặc định dùng dữ liệu mẫu riêng).
// Không có tham số thì nạp ứng dụng chính như cũ.
const route=new URLSearchParams(location.search);
if(route.get('khac')==='3'){
  const {startLinhCanh}=await import('./cot-dai/linh-canh/page.js');
  startLinhCanh({variant:'md3a2'}).catch(error=>{document.body.textContent='Không mở được Linh Cảnh Hóa Hình: '+error.message;});
} else await import('./app.js');
