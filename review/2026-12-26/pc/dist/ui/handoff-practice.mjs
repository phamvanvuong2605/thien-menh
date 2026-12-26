// Research-only: explicitly chosen material facts. No diary, inference,
// save mutation, scores, send operation or presumed recipient consent.
const text=(s,n=200)=>typeof s==='string'&&s.trim().length>0&&s.trim().length<=n?s.trim():null;
const tri=v=>['yes','no','unknown'].includes(v);
export function handoff(c){
 const title=text(c?.title,100),recipient=text(c?.recipient,60),part=text(c?.readyPart,200),next=text(c?.nextUpdate,80);
 if(!title||!tri(c?.someoneWaiting)||!tri(c?.shareable))return {kind:'hold',why:'Chưa đủ dữ kiện về việc và người đang đợi.'};
 if(c.someoneWaiting==='no')return {kind:'solo',why:'Không có người nào đang đợi theo dữ kiện bạn nêu. Không cần soạn lời báo cho người khác.',options:[]};
 if(c.someoneWaiting!=='yes')return {kind:'ask',why:'Chưa biết có người đang đợi. Không đoán ai cần nhận thông tin.',options:[]};
 const hi=recipient?recipient+', mình':'Mình';
 const when=next?' Mình sẽ cập nhật lại vào '+next+'.':'';
 const status={id:'status',label:'Báo tình trạng, không hứa điều chưa chắc',draft:hi+' chưa hoàn tất “'+title+'”.'+(part?' Phần đã sẵn sàng: '+part+'.':'')+when};
 if(!part||c.shareable==='no')return {kind:'status',why:part?'Bạn cho biết phần đã xong không thể chia sẻ riêng.':'Chưa có một phần dùng được để bàn giao.',options:[status]};
 if(c.shareable==='unknown')return {kind:'ask-portion',why:'Có phần đã xong nhưng chưa biết người nhận dùng riêng được không. Hỏi trước có thể giúp họ bắt đầu sớm mà không gửi nhầm bản chưa hoàn chỉnh.',options:[{id:'check',label:'Hỏi phần đã xong có giúp được không',draft:hi+' chưa hoàn tất “'+title+'”. Đã có '+part+'. Bạn dùng riêng phần này được không, hay cần bản đầy đủ?'+when},status]};
 return {kind:'ready',why:'Bạn xác nhận phần này dùng riêng được. Có thể để người sau bắt đầu, thay vì buộc họ chờ cả việc.',options:[{id:'offer',label:'Báo phần dùng được, chưa gọi cả việc đã xong',draft:hi+' chưa hoàn tất “'+title+'”. Phần '+part+' đã dùng riêng được. Mình có thể chuyển trước phần này để bạn bắt đầu.'+when},status]};
}
