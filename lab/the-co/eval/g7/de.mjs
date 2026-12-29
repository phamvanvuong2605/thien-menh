// Dựng đề cho phép thử mù G7: lời kể đời thường, con số nói bằng miệng, sự thật giữ riêng.
//   node de.mjs <số mỗi loại> <hạt đầu> <thư mục ra>
import { writeFileSync, mkdirSync } from 'node:fs';
import { LOAI, sinh, hat } from '../sinh.js';
export const CHU = {
  'Chờ người khác': [['Mở quán ăn nhỏ', 'tuần', ['giấy chứng nhận an toàn thực phẩm', 'hợp đồng thuê mặt bằng có chữ ký chủ nhà', 'bộ thực đơn đã nấu thử', 'bếp và bàn ghế lắp xong']], ['Hồ sơ đi học nước ngoài', 'ngày', ['thư giới thiệu của thầy hướng dẫn', 'bảng điểm có dấu dịch thuật', 'bài luận cá nhân', 'bản kế hoạch học tập']], ['Đưa mẹ đi mổ theo lịch', 'ngày', ['giấy chuyển viện', 'kết quả hội chẩn của bác sĩ tim mạch', 'phòng trọ gần viện dọn sẵn', 'tiền và giấy tờ bảo hiểm sắp đủ']], ['Chuyển nhà trả mặt bằng', 'ngày', ['xác nhận nhận cọc của chủ mới', 'giấy cho phép xe tải vào ngõ', 'đồ đạc đóng thùng xong', 'nhà cũ sơn sửa trả nguyên trạng']]],
  'Nhiều ngả': [['Có tiền xoay vốn trước kỳ trả nợ', 'tuần', ['sổ sách thu chi rõ ràng', 'ngân hàng duyệt hạn mức', 'khách lớn trả trước', 'người anh họ cho vay']], ['Có chỗ thực tập mùa hè', 'tuần', ['bộ hồ sơ xin việc hoàn chỉnh', 'công ty A nhận', 'phòng nghiên cứu của trường nhận', 'chỗ quen của cô giáo nhận']], ['Có người trông con khi đi làm lại', 'ngày', ['góc trẻ con trong nhà an toàn', 'nhà trẻ gần nhà còn chỗ', 'bà ngoại lên ở cùng', 'thuê được cô giúp việc']], ['Có chỗ diễn cho nhóm kịch', 'tuần', ['vở diễn ráp xong', 'nhà văn hóa quận cho mượn sân khấu', 'quán cà phê sách nhận', 'trường cũ cho dùng hội trường']]],
  'Chưa rõ': [['Ra mắt lớp dạy vẽ', 'ngày', ['phụ huynh thật sự muốn khung giờ tối', 'phòng học đạt yêu cầu phòng cháy', 'giáo trình tám buổi', 'tài liệu quảng bá']], ['Bán lô hàng thủ công trước Tết', 'ngày', ['màu men hợp ý khách', 'thùng xốp chịu được vận chuyển', 'đủ số lượng', 'gian hàng dựng xong']], ['Bảo vệ luận văn đúng hạn', 'tuần', ['bộ số liệu cũ còn dùng được', 'hội đồng chấp nhận phương pháp đo', 'chương kết quả viết xong', 'bản in và trình chiếu']], ['Ngày hội làng', 'ngày', ['sân đình không vướng lịch khác', 'hệ thống loa cũ còn chạy tốt', 'đội múa tập xong', 'mâm cỗ đặt đủ']]],
  'Cửa sổ': [['Nhập học lại sau bảo lưu', 'ngày', ['đơn xin học lại', 'xếp được lớp', 'chỗ ở ký túc xá', 'học phí đóng xong']], ['Trồng vụ rau bán Tết', 'ngày', ['giống tốt', 'đất lên luống', 'giàn che', 'mối thu mua']], ['Đi hội chợ nghề', 'ngày', ['suất gian hàng', 'mẫu trưng bày', 'giấy phép bán lẻ', 'xe chở hàng']], ['Xin tài trợ cho thư viện xã', 'tuần', ['đơn đề nghị', 'xác nhận của xã', 'bản dự toán', 'thư ủng hộ của trường học']]],
  'Thử nhiều lần': [['Lập nhóm ba người khởi sự', 'tuần', ['một người biết kỹ thuật', 'một khách hàng dùng thử', 'một cố vấn trong ngành']], ['Làm phim ngắn dự thi', 'tuần', ['diễn viên chính', 'bối cảnh chủ nhà cho quay', 'nhạc nền được phép dùng']], ['Tổ chức buổi nói chuyện nghề', 'ngày', ['diễn giả nhận lời', 'địa điểm nhận', 'đơn vị đồng tổ chức nhận']], ['Phục hồi món gốm men cổ', 'ngày', ['mẻ đất không nứt', 'men ra đúng màu', 'lò nung đủ nhiệt']]],
  'Rộng rãi': [['Dọn lại góc làm việc', 'ngày', ['bàn ghế', 'kệ sách', 'dây điện gọn']], ['Chuẩn bị chuyến dã ngoại gần', 'ngày', ['đồ ăn', 'xe', 'danh sách người đi']], ['In tập ảnh gia đình', 'ngày', ['chọn ảnh', 'bản dàn trang', 'chỗ in']], ['Sửa xe đạp cho con', 'ngày', ['lốp', 'phanh', 'yên xe']]],
};
export const chac = (q) => (q >= 0.9 ? 'gần như chắc được' : q >= 0.78 ? 'khá chắc được, đôi khi vẫn hỏng' : q >= 0.62 ? 'nhiều khả năng được nhưng không dám nói chắc' : q >= 0.48 ? 'năm ăn năm thua' : 'khó, phần trượt nhiều hơn phần được');
export const san = (p) => (p < 0.03 ? 'Để yên thì chắc chắn không có.' : p < 0.13 ? 'Để yên thì hầu như không tự có.' : p < 0.3 ? 'Cũng có khi tự ổn mà không cần làm gì, nhưng ít.' : p < 0.55 ? 'Có thể nó vốn đã ổn sẵn rồi, cỡ một nửa.' : p < 0.72 ? 'Nhiều khả năng nó vốn đã ổn sẵn, nhưng tôi chưa kiểm.' : 'Tôi nghĩ nó vốn đã ổn sẵn, khá tin, nhưng chưa kiểm.');
const RAC = ['Hàng xóm bảo tôi cứ bình tĩnh.', 'Dạo này trời hay mưa.', 'Năm ngoái tôi từng làm một việc na ná và khá mệt.', 'Tôi hơi lo nhưng cũng háo hức.', 'Bạn tôi khuyên việc nào khó thì làm trước.', 'Có người nói cứ việc dễ mà làm cho có đà.'];
export function lamDe(n, s0) {
  const DE = [], THAT = {};
  LOAI.forEach((loai, li) => { for (let i = 0; i < n; i++) {
    const seed = s0 + i, tt = sinh(loai, seed), r = hat(seed * 31 + li), [ten, dv, dk] = CHU[loai][i % 4];
    const ma = `${'ABCDEF'[li]}${i + 1}`, K = Object.fromEntries(tt.dk.map((d, k) => [d.id, `K${k + 1}`])), viecTen = Object.fromEntries(tt.viec.map((v, k) => [v.id, `V${k + 1}`]));
    THAT[ma] = { loai, seed, tt: { ...tt, dk: tt.dk.map((d) => ({ ...d, id: K[d.id] })), viec: tt.viec.map((v) => ({ ...v, id: viecTen[v.id], dk: K[v.dk] })), nga: tt.nga.map((x) => x.map((d) => K[d])) } };
    const cau = tt.dk.map((d, k) => `${K[d.id]} = ${dk[k]}. ${san(d.p)} ` + tt.viec.filter((v) => v.dk === d.id).map((v) => {
      const cho = v.tre[1] === 0 ? 'xong là biết ngay' : `rồi phải đợi, thường khoảng ${v.tre[1]} ${dv}, có khi lâu hơn hẳn`;
      const tay = v.cong ? `mất ${v.cong} ${dv} bận tay` : 'chỉ tốn vài phút';
      const cua = v.khep != null ? ` Chỉ khởi được từ ${dv} ${v.mo} tới hết ${dv} ${v.khep}.` : '';
      if (v.loai === 'do') return `${viecTen[v.id]}: kiểm xem ${dk[k]} có ổn sẵn chưa, ${tay}, ${cho}. Việc này chỉ cho biết, không làm cho nó thành.`;
      return `${viecTen[v.id]}: lo cho có ${dk[k]}, ${tay}, ${cho}; ${chac(v.q)}.${v.lan > 1 ? ` Hỏng thì làm lại được, tối đa ${v.lan} lần.` : ' Chỉ có một lần.'}${cua}`;
    }).join(' '));
    for (let k = cau.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [cau[k], cau[j]] = [cau[j], cau[k]]; }
    cau.splice(Math.floor(r() * cau.length), 0, RAC[Math.floor(r() * RAC.length)]);
    const can = tt.nga.length === 1 ? `Phải đủ cả ${tt.nga[0].map((d) => K[d]).join(', ')} thì mới thành.` : `Chỉ cần một trong các đường sau: ${tt.nga.map((x) => '(' + x.map((d) => K[d]).join(' và ') + ')').join(' hoặc ')}.`;
    DE.push(`### ${ma} · ${ten}\nCòn đúng ${tt.T} ${dv} (từ ${dv} 0 tới ${dv} ${tt.T}), tới ${dv} ${tt.T} mà chưa có đủ là hỏng. ${can}\n${cau.join('\n')}`);
  } });
  return { DE, THAT };
}
if (process.argv[1].endsWith('de.mjs')) {
  const [n, s0, ra] = [+process.argv[2], +process.argv[3], process.argv[4]], { DE, THAT } = lamDe(n, s0); mkdirSync(ra, { recursive: true });
  writeFileSync(`${ra}/de.md`, DE.join('\n\n')); writeFileSync(`${ra}/that.json`, JSON.stringify(THAT));
}
