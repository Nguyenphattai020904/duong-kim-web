// Tính tiền, ngày lấy áo và soạn tin nhắn hẹn. Không đụng tới trang nên thử được bằng Node.
import { SO_DO, vietSo } from "./so-do.mjs";
import { MON, TIEM } from "./tiem.mjs";

export const tien = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ".") + "đ";
export const so = (sdt) => sdt.replace(/^(\d{4})(\d{3})(\d{3})$/, "$1 $2 $3");
const tim = (ds, id) => ds.find((x) => x.id === id) ?? ds[0];

/** chon = { vai, mau, co, quan } của một món. */
export function doc(mon, chon) {
  const m = MON[mon], vai = tim(m.vai, chon.vai);
  return { m, vai, mau: tim(vai.mau, chon.mau), co: tim(m.co, chon.co), quan: !!(m.them && chon.quan) };
}
export function tinhTien(mon, chon) {
  const { m, vai, co, quan } = doc(mon, chon);
  const dong = [[m.cong.ten, m.cong.gia], vai.gia ? [`Vải ${thuong(vai.ten)}`, vai.gia] : ["Vải của bạn", 0]];
  if (co.gia) dong.push([co.ten, co.gia]);
  if (quan) dong.push([m.them.ten, m.them.gia]);
  return { dong, tong: dong.reduce((t, d) => t + d[1], 0) };
}
/** Giá thấp nhất có kèm vải của tiệm, để ghi ở đầu trang. */
export const tuGia = (mon) => MON[mon].cong.gia + Math.min(...MON[mon].vai.filter((v) => v.gia).map((v) => v.gia));
export const thuong = (s) => s[0].toLowerCase() + s.slice(1);

const THU = ["Chủ nhật", "thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy"];
const ngayTu = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
export const vietNgay = (d) => `${THU[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
export function loiNgay(s, nay = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return "Bạn chọn ngày tới đo giùm.";
  const d = ngayTu(s), h = new Date(nay.getFullYear(), nay.getMonth(), nay.getDate());
  if (d < h) return "Ngày này qua rồi, bạn chọn ngày khác.";
  if (d.getDay() === 0) return "Chủ nhật tiệm nghỉ, bạn chọn ngày khác.";
  if (d - h > 366 * 864e5) return "Xa quá, bạn chọn ngày trong vòng một năm.";
  return "";
}
/** Ngày lấy áo: cộng số ngày làm, rơi vào Chủ nhật thì qua thứ Hai. */
export function ngayLay(s, mon) {
  const d = ngayTu(s);
  d.setDate(d.getDate() + Math.max(...mon.map((m) => MON[m].ngay)));
  if (d.getDay() === 0) d.setDate(d.getDate() + 1);
  return d;
}
export const dt = (s) => s.replace(/[\s.()-]/g, "").replace(/^\+?84(?=\d{9}$)/, "0");
export const loiDt = (s) => (/^0\d{9}$/.test(dt(s)) ? "" : "Số điện thoại có 10 số, bắt đầu bằng số 0.");

const noi = (ds) => ds.join(", ");
/** Câu kể số đo của một món. biet = { id: số | true }, true là biết mà không nhớ số. */
export function cauSoDo(mon, biet) {
  const ds = SO_DO[mon], co = ds.filter((s) => biet[s.id]);
  const conSo = co.filter((s) => biet[s.id] !== true), quen = co.filter((s) => biet[s.id] === true);
  const thieu = ds.length - co.length;
  const ra = [];
  if (conSo.length) ra.push(`Số mình biết: ${noi(conSo.map((s) => `${thuong(s.ten)} ${vietSo(biet[s.id])}`))} (cm).`);
  if (quen.length) ra.push(`Có số ở nhà, bữa đó đem theo: ${noi(quen.map((s) => thuong(s.ten)))}.`);
  ra.push(!co.length ? `Chưa có số nào, nhờ thợ đo cả ${ds.length} chỗ.` : thieu ? `Còn ${thieu} chỗ nhờ thợ đo.` : `Đủ ${ds.length} số, nhờ thợ đo lại cho chắc.`);
  return ra;
}

/** don = { mon: ["ao_dai"], chon: {ao_dai, veston}, biet: {ao_dai, veston}, ngay, buoi, ten, dt, dan } */
export function tinNhan(don) {
  const ra = [`Chào nhà may ${TIEM.ten}, mình muốn hẹn tới đo.`];
  let tong = 0;
  for (const mon of don.mon) {
    const { m, vai, mau, co, quan } = doc(mon, don.chon[mon]);
    tong += tinhTien(mon, don.chon[mon]).tong;
    ra.push(`${m.ten}: ${vai.gia ? `${thuong(vai.ten)} ${mau.ten}` : "mình đem vải tới"}, ${thuong(co.ten)}${quan ? ", may luôn quần tây" : ""}.`);
    ra.push(...cauSoDo(mon, don.biet[mon]));
  }
  ra.push(`Tạm tính ${tien(tong)}.`);
  const ngayOk = don.ngay && !loiNgay(don.ngay, don.nay);
  ra.push(`Ngày tới đo: ${ngayOk ? vietNgay(ngayTu(don.ngay)) : "(chưa chọn)"}, ${don.buoi}.`);
  if (don.dan?.trim()) ra.push(`Dặn thêm: ${don.dan.trim().replace(/\s+/g, " ")}`);
  const s = dt(don.dt ?? "");
  ra.push(`Mình tên ${don.ten?.trim() || "(tên bạn)"}, số ${/^0\d{9}$/.test(s) ? so(s) : don.dt?.trim() || "(số điện thoại)"}.`);
  return ra;
}
