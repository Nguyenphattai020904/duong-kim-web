// Các hình dùng nhiều lần trên trang: ma-nơ-canh, hai chiếc áo, hoa văn vải. Đặt một lần ở đầu trang rồi gọi lại bằng <use>.
import { MEM, aoDai, veston } from "./ao.mjs";
import { MA_NO_CANH } from "./ma-no-canh.mjs";
import { VAN } from "./van.mjs";

// Áo mặc kèm quần nên cây chống nằm khuất, chỉ còn bóng dưới đất
const de = (y) => `<ellipse class="bong-dat" cx="0" cy="${y - 0.6}" rx="25" ry="2.6"/>`;
const nguoi = (m) => `${de(m.dat)}<path class="than" d="${m.than}"/><path class="go" d="${m.nap}"/>`;

export const DEFS = `${MEM}${VAN}
<symbol id="nguoi-ao_dai" viewBox="-34 14 68 158">${nguoi(MA_NO_CANH.ao_dai)}</symbol>
<symbol id="nguoi-veston" viewBox="-34 14 68 162">${nguoi(MA_NO_CANH.veston)}</symbol>
<symbol id="ao-ao_dai" viewBox="-34 14 68 158">${aoDai()}</symbol>
<symbol id="ao-veston" viewBox="-34 14 68 162">${veston()}</symbol>`;
export const KHUNG = { ao_dai: "-34 14 68 158", veston: "-34 14 68 162" };
/** Phần cổ phóng to để làm nút chọn kiểu cổ. */
export const KHUNG_CO = { ao_dai: "-16 17 32 28", veston: "-22 18 44 50" };
export const oVuong = (k) => { const [x, y, w, h] = k.split(" "); return { x, y, width: w, height: h }; };
