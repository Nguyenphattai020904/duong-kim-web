// Rập áo dài tay raglan, vẽ từ số đo. Công thức gốc: giáo trình Thiết kế trang phục IV, ĐH Sư phạm Kỹ thuật TP.HCM
// và bài học cắt áo dài raglan trên diendanmay.com. Chỗ nào chỉnh thêm thì có ghi. Đơn vị cm, y đi xuống, x = 0 là giữa thân.
import { cong, do0, doDai, doi, lat, nguoc, nhip, noi, tai, thang } from "./hinh-hoc.mjs";

const toi = (canh) => canh.map((c) => ({ ...c, d: nguoc(lat(c.d)), ...(c.cat && { cat: nguoc(lat(c.cat)) }) })).reverse(); // nửa bên kia, đi ngược chiều
const ngang = (y, a, b = -a) => thang([a, y], [b, y]);

export function rapAoDai(m) {
  const cd = 1.5; // cử động vòng cổ, đo sát chân cổ rồi cộng thêm
  const nguc4 = m.vong_nguc / 4, eo4 = m.vong_eo / 4, mong4 = m.vong_mong / 4;
  const haNach = m.vong_nach / 2 + 2;
  const chiet = m.ha_eo_truoc - m.ha_eo_sau; // phần dài hơn của thân trước, xếp hết vào ly ngực
  const eoT = m.ha_eo_truoc, eoS = m.ha_eo_sau;
  const mongT = eoT + 19, mongS = eoS + 19;
  const xe = 2.5; // xẻ tà trên eo 2 tới 3 phân
  const haCo = m.vong_co / 5;

  /* ---------- Thân trước, nửa bên phải hình ---------- */
  const nT = nguc4 + 1.5, wT = eo4 + 3, hT = mong4 + 0.5, tT = hT + 2.5;
  const vaoT = m.vong_co / 8 + 1;
  const coTruocDu = cong([[0, haCo], [m.vong_co / 5, 0]], 0, -82);
  // Vòng cổ thật đi tới sống vai, đường raglan cắt ngang nó ở chỗ cách giữa cổ một đoạn "vào cổ"
  const sCo = do0((s) => tai(coTruocDu, s).p[0] - vaoT, 0, doDai(coTruocDu));
  const Ct = tai(coTruocDu, sCo).p;
  const coT = cong([[0, haCo], tai(coTruocDu, sCo / 2).p, Ct], 0);
  const Nt = [nT, haNach];
  const nachT = duongRaglan(Ct, Nt, 0.95);
  const dinhNguc = [m.dang_nguc / 2, haCo + Math.sqrt(Math.max(m.cheo_nguc ** 2 - (m.dang_nguc / 2) ** 2, 100))];
  // Sườn trên: nách xuống eo, đi ngang ly ngực
  const Et = [wT, eoT];
  const suonDu = cong([Nt, [nT - 0.55, haNach + 5], Et], 97, 90);
  const lyTren = tai(suonDu, 6).p;
  const lyDuoi = tai(suonDu, 6 + chiet).p;
  const muiLy = nhip(dinhNguc, nhip(lyTren, lyDuoi, 0.5), 2.5 / Math.hypot(dinhNguc[0] - lyTren[0], dinhNguc[1] - lyTren[1]));
  const mai = nhip(lyTren, lyDuoi, 0.5); // chỗ ly gấp lại, mép vải phải nhô ra một chút
  mai[0] += 0.7;
  const suonTren = [Nt, ...catDoan(suonDu, 0, 6).slice(1)];
  const suonDuoi = catDoan(suonDu, 6 + chiet, doDai(suonDu));
  const dT = m.dai_ao;
  const suonDuoiXe = catDoan(suonDu, 6 + chiet, do0((s) => tai(suonDu, s).p[1] - (eoT - xe), 6 + chiet, doDai(suonDu)));
  const laiT = cong([[tT, dT - 1], [tT * 0.5, dT + 0.75], [0, dT + 1]], undefined, 180); // sa vạt 1 phân ở giữa
  const nuaT = [
    { ten: "co", d: coT, chua: 0.7 },
    { ten: "nach", d: nachT, chua: 1.5 },
    { ten: "suon", d: suonTren, cat: cong([Nt, lyTren, [mai[0] - 0.2, mai[1]], [lyDuoi[0] - 0.1, lyDuoi[1] + 0.6], tai(suonDuoiXe, doDai(suonDuoiXe) * 0.5).p, suonDuoiXe.at(-1)], 96, (cuoi(suonDuoiXe).h * 180) / Math.PI), chua: 2 },
    { ten: "ly", d: thang(lyTren, mai, lyDuoi), cat: null },
    { ten: "suon", d: suonDuoiXe, cat: null },
    { ten: "ta", d: duongTa(cuoi(suonDuoiXe), [wT, eoT], [hT, mongT], [tT, dT - 1]), chua: 2 },
    { ten: "lai", d: laiT, chua: 2 },
  ];
  const penT = { x: m.dang_nguc / 2 - 0.4, tren: dinhNguc[1] + 3, giua: eoT, duoi: eoT + 13, w: 2.5 };

  /* ---------- Thân sau, nửa bên phải hình ---------- */
  const nS = nguc4 - 0.5, wS = eo4 + 3.5, hS = mong4 + 0.5, tS = hS + 2.5;
  const vaoS = m.vong_co / 8;
  const dS = m.dai_ao - chiet;
  const coS = cong([[0, 0.6], [vaoS, 0]], 0, -16);
  const Ns = [nS, haNach];
  const nachS = duongRaglan([vaoS, 0], Ns, 0.6);
  const suonSdu = cong([Ns, [nS - 0.75, haNach + 6], [wS, eoS]], 98, 90);
  const suonS = catDoan(suonSdu, 0, do0((s) => tai(suonSdu, s).p[1] - (eoS - xe), 0, doDai(suonSdu)));
  const taS = duongTa(cuoi(suonS), [wS, eoS], [hS, mongS], [tS, dS - 1]);
  const laiS = cong([[tS, dS - 1], [tS * 0.5, dS - 0.15], [0, dS]], undefined, 180);
  const nuaS = [
    { ten: "co", d: coS, chua: 0.7 },
    { ten: "nach", d: nachS, chua: 1.5 },
    { ten: "suon", d: suonS, chua: 2 },
    { ten: "ta", d: taS, chua: 2 },
    { ten: "lai", d: laiS, chua: 2 },
  ];
  const penS = { x: wS * 0.47, tren: haNach + 0.5, giua: eoS, duoi: eoS + 14, w: 3 };

  /* ---------- Tay raglan: đường ráp dài bằng đúng đường ráp trên thân ---------- */
  const nachTay = haNach + 0.5, nua = m.vong_nach / 2;
  const coTay = m.vong_co / 2 + cd / 2 - doDai(coT) - doDai(coS); // phần vòng cổ còn lại nằm trên đầu tay
  const L = { t: doDai(nachT), s: doDai(nachS) };
  const benTay = (x, dai, lom) => {
    const y = do0((v) => doDai(duongRaglan([x, v], [nua, nachTay], lom)) - dai, -14, 14);
    return duongRaglan([x, y], [nua, nachTay], lom);
  };
  const dauTay = (w) => {
    const truoc = benTay(w * 0.56, L.t, 0.9), sau = benTay(w * 0.44, L.s, 0.6);
    const S = lat(sau);
    return { truoc, S, co: cong([S[0], [0, (S[0][1] + truoc[0][1]) / 2 + 0.75], truoc[0]]) };
  };
  const w = do0((v) => doDai(dauTay(v).co) - coTay, 2.5, 12);
  const { truoc: rapT, S: rapS, co: coT2 } = dauTay(w);
  const dinhTay = (rapT[0][1] + rapS[0][1]) / 2;
  const daiTay = m.dai_tay - 5; // số đo tính từ đốt cổ, bỏ khúc nằm trên cổ và thân sau
  const cua = m.cua_tay / 2, bap = m.bap_tay / 2 + 1.5, yBap = nachTay + 10;
  const dayTay = dinhTay + daiTay;
  const suonTay = cong([[nua, nachTay], [Math.min(bap, nua - 1), yBap], [(bap + cua) / 2 - 0.4, (yBap + dayTay) / 2 + 2], [cua, dayTay]]);
  const tay = [
    { ten: "co", d: coT2, chua: 0.7 },
    { ten: "nach", d: rapT, chua: 1.5 },
    { ten: "suon", d: suonTay, chua: 1.5 },
    { ten: "lai", d: cong([[cua, dayTay], [0, dayTay + 0.4], [-cua, dayTay]]), chua: 2 },
    { ten: "suon", d: nguoc(lat(suonTay)), chua: 1.5 },
    { ten: "nach", d: nguoc(rapS), chua: 1.5 },
  ];

  /* ---------- Vạt con: chép lại dải thân trước nằm dưới hàng nút ---------- */
  const tuCo = 0.45;
  const Vc = tai(coT, doDai(coT) * tuCo).p;
  const Vd = [suonDuoiXe.at(-1)[0] - 0.05, suonDuoiXe.at(-1)[1] + 4];
  const vat = [
    { ten: "co", d: catDoan(coT, doDai(coT) * tuCo, doDai(coT)), chua: 0.7 },
    { ten: "nach", d: nachT, chua: 1.5 },
    { ten: "suon", d: noi(cong([Nt, [nT - 0.55, haNach + 5], [suonDuoiXe.at(-1)[0], suonDuoiXe.at(-1)[1]]], 97, 90), thang(suonDuoiXe.at(-1), Vd)), chua: 2 },
    { ten: "day", d: thang(Vd, [Vd[0] - 6.5, Vd[1] - 0.6]), chua: 1 },
    { ten: "trong", d: cong([[Vd[0] - 6.5, Vd[1] - 0.6], [nT - 10.5, haNach + 5], [Vc[0] + 2.6, haNach * 0.66], Vc], -84, -92), chua: 1 },
  ];

  /* ---------- Cổ đứng, vẽ cả vòng ---------- */
  const cao = m.cao_co ?? 4, veChan = (x) => cong([[0, 0], [x * 0.45, -0.25], [x, -2.6]], 0);
  const nuaCo = do0((x) => doDai(veChan(x)) - m.vong_co / 2 - cd / 2, 8, 40), chanCo = veChan(nuaCo);
  const mepCo = cong([[nuaCo - 0.55, -2.6 - cao * 0.62], [nuaCo * 0.45, -0.1 - cao], [0, -cao]], undefined, 180);
  const dauCo = cong([[nuaCo, -2.6], [nuaCo + 0.1, -2.6 - cao * 0.3], [nuaCo - 0.55, -2.6 - cao * 0.62]], -78, -140);
  const mepPhai = nguoc(mepCo); // từ giữa ra đầu cổ
  const co = [
    { ten: "mep", d: noi(nguoc(lat(mepPhai)), mepPhai), chua: 0.7 },
    { ten: "dau", d: nguoc(dauCo), chua: 0.7 },
    { ten: "chan", d: noi(nguoc(chanCo), lat(chanCo)), chua: 0.7 },
    { ten: "dau", d: lat(dauCo), chua: 0.7 },
  ];

  /* ---------- Quần ống rộng: bốn miếng giống nhau, x = 0 là mép hông ---------- */
  const haDay = mong4 + 7, day = mong4 + m.vong_mong / 10, mQ = mong4 + 2, eoQ = Math.min(eo4 + 6, mQ - 0.5), ong = Math.max(28, mong4 + 7.5);
  const dQ = m.dai_quan;
  const quan = [
    { ten: "lung", d: thang([0.6, 0], [eoQ + 0.6, 0]), chua: 4 },
    { ten: "day", d: cong([[eoQ + 0.6, 0], [mQ + 0.1, haDay * 0.62], [day, haDay]], 86, 12), chua: 1.5 },
    { ten: "ong", d: cong([[day, haDay], [day - 1.7, haDay + 14], [ong, dQ]], 104), chua: 1.5 },
    { ten: "lai", d: thang([ong, dQ], [0, dQ]), chua: 2 },
    { ten: "hong", d: cong([[0, dQ], [0, haDay], [0.6, 0]], -90), chua: 1.5 },
  ];

  const hai = (nua0) => [...nua0, ...toi(nua0)];
  return {
    than_truoc: {
      ten: "Thân trước", cat: "cắt 1", canh: hai(nuaT),
      net: [thang([0, haCo], [0, dT + 1])],
      ly: doiXung([...ly([[lyTren, lyDuoi], muiLy]), ...pen(penT)]),
      vach: { nguc: ngang(haNach, nT), eo: ngang(eoT, wT), mong: ngang(mongT, hT) },
      moc: { haCo, haNach, eo: eoT, mong: mongT, day: dT, nT, wT, hT, tT, dinhNguc, Ct, Nt, xe: suonDuoiXe.at(-1) },
      duong: { nach: nachT, suon: noi(suonTren, thang(lyTren, lyDuoi), suonDuoiXe), ta: nuaT[5].d, lai: laiT, co: coT },
    },
    than_sau: {
      ten: "Thân sau", cat: "cắt 1", canh: hai(nuaS),
      net: [thang([0, 0.6], [0, dS])],
      ly: doiXung(pen(penS)),
      vach: { nguc: ngang(haNach, nS), eo: ngang(eoS, wS), mong: ngang(mongS, hS) },
      moc: { haCo: 0.6, haNach, eo: eoS, mong: mongS, day: dS, nS, wS, hS, tS, Ns, Cs: [vaoS, 0], xe: suonS.at(-1) },
      duong: { nach: nachS, suon: suonS, ta: taS, lai: laiS, co: coS },
    },
    tay: {
      ten: "Tay", cat: "cắt 2", canh: tay,
      net: [thang([0, dinhTay + 0.75], [0, dayTay + 0.4])], ly: [],
      vach: { nach: ngang(nachTay, nua), bap: ngang(yBap, Math.min(bap, nua - 1)) },
      moc: { dinh: dinhTay, nach: nachTay, nua, bap: Math.min(bap, nua - 1), yBap, cua, day: dayTay },
      duong: { nachTruoc: rapT, nachSau: rapS, suon: suonTay, co: coT2 },
    },
    vat_con: { ten: "Vạt con", cat: "cắt 1", canh: vat, net: [], ly: [], vach: {}, moc: {}, duong: { nach: nachT } },
    co: { ten: "Cổ", cat: "cắt 2", canh: co, net: [thang([0, -cao], [0, 0])], ly: [], vach: {}, moc: { nuaCo, cao }, duong: { chan: chanCo } },
    quan: {
      ten: "Quần", cat: "cắt 4", canh: quan, net: [], ly: [],
      vach: { mong: thang([0.1, haDay * 0.62], [mQ + 0.1, haDay * 0.62]), day: thang([0, haDay], [day, haDay]) },
      moc: { haDay, day, eoQ, ong, dai: dQ }, duong: {},
    },
  };
}

/** Đường ráp raglan: nửa trên hơi phồng, gần nách khoét vào lom cm rồi ra ngang. */
function duongRaglan(tu, den, lom) {
  const v = [den[0] - tu[0], den[1] - tu[1]], l = Math.hypot(...v);
  const n = [v[1] / l, -v[0] / l]; // phía ngoài (phải, trên)
  const o = (t, k) => [tu[0] + v[0] * t + n[0] * k, tu[1] + v[1] * t + n[1] * k];
  return cong([tu, o(0.34, 0.3), o(0.78, -lom), den]);
}

/** Mép tà: lượn từ eo ra mông rồi đi thẳng xuống lai, xòe ra 2 phân rưỡi. */
function duongTa({ p: xe, h }, eo, mong, lai) {
  const g0 = (h * 180) / Math.PI;
  const g = (Math.atan2(lai[1] - mong[1], lai[0] - mong[0]) * 180) / Math.PI;
  return noi(cong([xe, [eo[0] + 0.25, eo[1] + 2], mong], g0, g), thang(mong, lai));
}

/** Cắt lấy khúc từ s0 tới s1 của một đường. */
function catDoan(d, s0, s1) {
  const n = 5;
  const ds = Array.from({ length: n + 1 }, (_, i) => tai(d, s0 + ((s1 - s0) * i) / n));
  const g = (h) => (h * 180) / Math.PI;
  return cong(ds.map((x) => x.p), g(ds[0].h), g(ds[n].h));
}
const ly = ([[a, b], mui]) => [thang(a, mui, b)];
const cuoi = (d) => ({ ...tai(d, doDai(d) - 0.01), p: d.at(-1) });
const doiXung = (ds) => [...ds, ...ds.map(lat)];
const pen = ({ x, tren, giua, duoi, w }) => [
  noi(cong([[x, tren], [x + w / 2, giua], [x, duoi]], 88, 92), nguoc(cong([[x, tren], [x - w / 2, giua], [x, duoi]], 92, 88))),
];
