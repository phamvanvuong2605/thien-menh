// Sổ thử thách. Thêm một sinh linh, một hiểm địa hay một cường giả là thêm một mô-đun vào danh sách này; lõi không cần biết tên chúng.
// Giao ước: tao(w)→trạng thái; buoc(w,s,dt,phím); trungDon(w,s,đòn)→đúng/sai; gio(w,s,x,y,g); nhip(w,s)→nhịp thở; luu(s)/nap(s,o); lamLai(w,s).
import {rong} from './rong.js';
import {lungRong} from './lung-rong.js';
import {soi} from './soi.js';
import {ongCau} from './ong-cau.js';
import {kheGio} from './khe-gio.js';
import {coAnh} from './co-anh.js';
export const THU_THACH=[rong,lungRong,soi,ongCau,kheGio,coAnh];
