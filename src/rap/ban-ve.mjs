// Từ rập (cm) ra thứ để đặt lên trang: hình từng miếng, chỗ đo nằm đâu trên miếng nào, bề ngang từng cột.
// Chạy lúc dựng trang và chạy lại trên trình duyệt khi khách ghi số của mình.
import { chua, cong, khung, lat, net, nguoc, nhip, noi, path, tai, doDai, thang, vong } from "./hinh-hoc.mjs";
import { rapAoDai } from "./ao-dai.mjs";
import { rapVeston } from "./veston.mjs";

export const RAP = { ao_dai: rapAoDai, veston: rapVeston };
/** Các miếng xếp theo cột, từ trái qua. */
export const COT = {
  ao_dai: [["than_truoc"], ["than_sau"], ["tay", "vat_con"], ["quan", "co"]],
  veston: [["than_truoc"], ["than_suon"], ["than_sau"], ["tay_lon", "tay_nho", "la_co"]],
};
const HO = 3; // cm hở giữa hai cột
const HANG_TREN = { ao_dai: 2, veston: 3 }; // điện thoại: số cột nằm hàng trên

/** Đường thước trên rập và chỗ đặt chấm số cho từng chỗ đo. */
export function choDo(mon, r) {
  if (mon === "ao_dai") {
    const t = r.than_truoc.moc, s = r.than_sau.moc, y = r.tay.moc, q = r.quan.moc, c = r.co;
    const [nx, ny] = t.dinhNguc, vai = [t.Ct[0] + 0.6, t.Ct[1] + 0.4];
    return {
      vong_co: { manh: "co", d: noi(nguoc(lat(c.duong.chan)), c.duong.chan), nut: [0, -c.moc.cao / 2] },
      vong_nguc: { manh: "than_sau", d: thang([-s.nS, s.haNach], [s.nS, s.haNach]), nut: [-s.nS * 0.52, s.haNach] },
      vong_eo: { manh: "than_sau", d: thang([-s.wS, s.eo], [s.wS, s.eo]), nut: [s.wS * 0.5, s.eo] },
      vong_mong: { manh: "than_sau", d: thang([-s.hS, s.mong], [s.hS, s.mong]), nut: [-s.hS * 0.46, s.mong] },
      cheo_nguc: { manh: "than_truoc", d: thang([0, t.haCo], [-nx, ny]), nut: nhip([0, t.haCo], [-nx, ny], 0.45) },
      dang_nguc: { manh: "than_truoc", d: thang([-nx, ny], [nx, ny]), nut: [nx + 3.4, ny] },
      ha_eo_truoc: { manh: "than_truoc", d: cong([vai, [nx, ny], [nx - 0.6, t.eo]]), nut: [nx - 0.3, ny + (t.eo - ny) * 0.86] },
      ha_eo_sau: { manh: "than_sau", d: thang([0, 0.6], [0, s.eo]), nut: [0, s.haNach * 0.42] },
      dai_ao: { manh: "than_truoc", d: cong([[-vai[0], vai[1]], [-nx, ny], [-nx - 0.4, t.eo], [-nx - 0.8, t.day]]), nut: [-nx - 0.6, t.eo + (t.day - t.eo) * 0.42] },
      vong_nach: { manh: "tay", d: thang([-y.nua, y.nach], [y.nua, y.nach]), nut: [-y.nua * 0.5, y.nach] },
      bap_tay: { manh: "tay", d: thang([-y.bap, y.yBap], [y.bap, y.yBap]), nut: [y.bap * 0.5, y.yBap] },
      cua_tay: { manh: "tay", d: thang([-y.cua, y.day], [y.cua, y.day]), nut: [-y.cua * 0.35, y.day] },
      dai_tay: { manh: "tay", d: thang([0, y.dinh + 0.7], [0, y.day]), nut: [0, y.yBap + (y.day - y.yBap) * 0.24] },
      dai_quan: { manh: "quan", d: thang([q.ong * 0.4, 0], [q.ong * 0.4, q.dai]), nut: [q.ong * 0.4, q.dai * 0.58] },
    };
  }
  const t = r.than_truoc, s = r.than_sau.moc, y = r.tay_lon, [vx, vy] = s.vaiS;
  const o = (d, k) => nhip(d[0], d.at(-1), k);
  const giuaDuong = (d, k) => tai(d, doDai(d) * k).p;
  const goc = [vx * 0.5, vy * 0.42 - 0.4];
  return {
    vong_nguc: { manh: "than_truoc", d: t.vach.nguc, nut: o(t.vach.nguc, 0.3) },
    vong_eo: { manh: "than_truoc", d: t.vach.eo, nut: o(t.vach.eo, 0.62) },
    vong_mong: { manh: "than_truoc", d: t.vach.mong, nut: o(t.vach.mong, 0.4) },
    ngang_vai: { manh: "than_sau", d: cong([[0, 0], goc, [vx, vy]]), nut: [vx * 0.42, vy * 0.36] },
    xuoi_vai: { manh: "than_sau", d: thang([vx, -2.1], [vx, vy]), them: thang([s.coS[0], -2.1], [vx - 2, -2.1]), nut: [vx - 1.6, vy + 3.4] },
    rong_lung: { manh: "than_sau", d: r.than_sau.vach.lung, nut: o(r.than_sau.vach.lung, 0.55) },
    ha_eo: { manh: "than_sau", d: cong([[-1, 0], [-2.2, s.sc], [-3.2, s.eo]]), nut: [-2.8, s.eo * 0.72] },
    dai_ao: { manh: "than_sau", d: thang([-4.6, -0.6], [-4.6, s.day]), nut: [-4.6, s.eo + (s.day - s.eo) * 0.5] },
    vong_nach: { manh: "tay_lon", d: y.duong.nach, nut: giuaDuong(y.duong.nach, 0.42) },
    bap_tay: { manh: "tay_lon", d: y.vach.bap, nut: o(y.vach.bap, 0.55) },
    co_tay: { manh: "tay_lon", d: y.duong.lai, nut: giuaDuong(y.duong.lai, 0.5) },
    dai_tay: { manh: "tay_lon", d: thang(y.moc.dinh, [y.moc.dinh[0] + 1.4, y.moc.D]), nut: [y.moc.dinh[0] + 0.9, y.moc.E + 5] },
  };
}

/** Chỗ viết tên miếng và cắm kim gút, tính theo tỉ lệ khung của miếng: [x, y] từ 0 tới 1. */
const CHU = {
  ao_dai: { than_truoc: [0.63, 0.84], than_sau: [0.5, 0.84], tay: [0.5, 0.77], vat_con: null, quan: [0.46, 0.8], co: null },
  veston: { than_truoc: [0.6, 0.9], than_suon: [0.57, 0.52, 1], than_sau: [0.4, 0.91], tay_lon: [0.52, 0.45], tay_nho: [0.52, 0.5, 1], la_co: [0.5, 0.36] },
};
const GUT = {
  ao_dai: { than_truoc: [[0.3, 0.3, 20], [0.24, 0.93, -30], [0.77, 0.93, 28]], than_sau: [[0.78, 0.36, -20], [0.24, 0.93, -30], [0.77, 0.93, 28]], tay: [[0.42, 0.13, 60], [0.68, 0.87, 70]], vat_con: [[0.42, 0.3, 48]], quan: [[0.3, 0.07, 10], [0.7, 0.93, -20]], co: [[0.2, 0.42, -14], [0.8, 0.42, 14]] },
  veston: { than_truoc: [[0.72, 0.1, 20], [0.3, 0.8, -40], [0.86, 0.8, 70]], than_suon: [[0.5, 0.2, 80], [0.5, 0.86, 80]], than_sau: [[0.55, 0.3, 30], [0.34, 0.74, 80]], tay_lon: [[0.45, 0.14, 40], [0.6, 0.86, 70]], tay_nho: [[0.5, 0.24, 80], [0.6, 0.84, 80]], la_co: [[0.16, 0.42, -20], [0.84, 0.42, 20]] },
};

export function banVe(mon, so) {
  const r = RAP[mon](so), cho = choDo(mon, r), manh = {};
  for (const [id, m] of Object.entries(r)) {
    const cat = chua(m.canh), k = khung(cat);
    for (const c of Object.values(cho)) if (c.manh === id) { const [x, y] = c.nut; k[0] = Math.min(k[0], x - 2.4); k[1] = Math.min(k[1], y - 2.4); k[2] = Math.max(k[2], x + 2.4); k[3] = Math.max(k[3], y + 2.4); }
    const vb = [k[0] - 0.4, k[1] - 0.4, k[2] - k[0] + 0.8, k[3] - k[1] + 0.8];
    const g = khung(m.canh.flatMap((c) => c.d));
    const o = ([x, y]) => [g[0] + (g[2] - g[0]) * x, g[1] + (g[3] - g[1]) * y];
    manh[id] = {
      ten: m.ten, soCat: m.cat, vb,
      phan: net(cat, true), giay: vong(m.canh),
      vach: Object.values(m.vach).map((d) => path(d)).join(""), ly: m.ly.map((d) => path(d)).join(""), net: m.net.map((d) => path(d)).join(""),
      nut: m.nut ?? [], chu: CHU[mon][id] ? o(CHU[mon][id]) : [0, 0], kieu: !CHU[mon][id] ? "duoi" : CHU[mon][id][2] ? "doc" : "", gut: GUT[mon][id].map((v) => [...o(v), v[2]]),
    };
  }
  const rong = COT[mon].map((c) => (c.length === 3 ? Math.max(manh[c[0]].vb[2] + manh[c[1]].vb[2] + 2, manh[c[2]].vb[2]) : Math.max(...c.map((i) => manh[i].vb[2]))));
  const tong = (ds) => ds.reduce((a, b) => a + b, 0) + HO * (ds.length - 1);
  return { rap: r, manh, cho, rong, tong: tong(rong), tongNho: tong(rong.slice(0, HANG_TREN[mon])), ho: HO };
}

const f = (n) => +n.toFixed(2);
/** Ruột một miếng rập: vạch phấn trên vải, giấy, nét kẻ, kim gút, đường thước từng chỗ đo. */
export function ruotManh(bv, id) {
  const m = bv.manh[id];
  const thuoc = Object.entries(bv.cho).filter(([, c]) => c.manh === id).map(([k, c]) => `<g class="thuoc" data-thuoc="${k}">${c.them ? `<path class="kem" d="${path(c.them)}"/>` : ""}<path class="vien-day" d="${path(c.d)}"/><path class="day" d="${path(c.d)}"/><path class="vach-day" d="${path(c.d)}"/></g>`).join("");
  return `<path class="phan" d="${m.phan}"/><path class="giay" d="${m.giay}"/><path class="ke" d="${m.vach}"/><path class="ke ly" d="${m.ly}"/><path class="ke soi" d="${m.net}"/>` +
    m.nut.map(([x, y]) => `<circle class="cham-nut" cx="${f(x)}" cy="${f(y)}" r=".7"/>`).join("") + thuoc +
    m.gut.map(([x, y, g]) => `<g class="gut" transform="translate(${f(x)} ${f(y)}) rotate(${g})"><path d="M-2 0H2.4"/><circle cx="-2.2" r=".62"/></g>`).join("");
}
/** Vị trí theo phần trăm của khung miếng rập. */
export const phanTram = (bv, id, [x, y]) => { const [a, b, w, h] = bv.manh[id].vb; return [f(((x - a) / w) * 100), f(((y - b) / h) * 100)]; };
