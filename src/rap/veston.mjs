// Rập áo veston một hàng nút, vẽ từ số đo. Khung công thức: "Regular Sack Coat" và "Regular Sleeve" trong
// sách cắt may The Popular Gentleman System (đổi inch ra cm), cộng cách chia ba miếng thân và ly eo của áo ngày nay.
// x = 0 là đường sống lưng, đi dần ra trước. Rập trả về đã lật để ngực áo nằm bên trái như khi trải lên bàn.
import { cong, do0, doDai, doi, lat, nguoc, nhip, noi, tai, thang } from "./hinh-hoc.mjs";

export function rapVeston(m) {
  const b = m.vong_nguc / 2, dai = m.dai_ao, eo = m.ha_eo, mongY = eo + 19;
  const sc = m.vong_nach / 2 - 0.3 + (m.xuoi_vai - 5) * 0.75; // hạ nách, vai càng xuôi nách càng thấp
  const xS = 1.7 + m.rong_lung / 2 + 0.8; // mép lưng ở ngang nách
  const xT = xS + m.vong_nguc / 8; // mép ngực ở ngang nách, chừa đúng bề dày cánh tay
  const mep = 4.6 + b + 5.7; // mép đinh áo
  const giua = mep - 1.9; // đường giữa trước, chỗ đơm nút

  /* ---------- Bóp eo: chênh giữa bề ngang và vòng eo chia cho ba chỗ ---------- */
  const cdEo = 4.2; // nửa vòng cử động ở eo
  const bop = Math.max(2.4, Math.min(11, giua - 2.5 - (m.vong_eo / 2 + cdEo)));
  const bLung = bop * 0.4, bSuon = bop * 0.38, bLy = Math.min(1.8, bop * 0.22);
  const moMong = m.vong_mong / 2 + 3.5 - (giua - 2.4); // mông lớn hơn ngực thì mở thêm ở hai đường ráp

  /* ---------- Thân sau ---------- */
  const coS = [b / 8 + 2.5, -2.1];
  const vaiS = [m.ngang_vai / 2 + 0.8, -2.1 + m.xuoi_vai + 0.6];
  const nachDuoi = sc - 3;
  const song = cong([[0, 0], [0.45, 9], [1.5, sc], [2.5, eo], [2.2, mongY], [2.2, dai]], 90, 90);
  const lungNach = cong([vaiS, [xS + 0.15, vaiS[1] + 7.5], [xS + 0.05, sc * 0.66], [xS + 0.75, nachDuoi]], 102, 74);
  // Đường ráp lưng với sườn: nền chung rồi mỗi bên bóp vào một nửa
  const rapLung = [xS - 0.1, xS - 1.8, xS - 1.3, xS - 1];
  const lungSuon = cong([[xS + 0.75, nachDuoi], [rapLung[0] - bLung * 0.26, (nachDuoi + eo) / 2 - 2], [rapLung[1] - bLung * 0.5, eo], [rapLung[2] + moMong * 0.22, mongY], [rapLung[3] + moMong * 0.27, dai]], 118, 89);
  const xeSau = 23; // xẻ lưng
  const sauDuoi = [
    { ten: "co", d: cong([[0, 0], [coS[0] * 0.55, -0.45], coS], 0, -42), chua: 1 },
    { ten: "vai", d: cong([coS, nhip(coS, vaiS, 0.5).map((v, i) => v + (i ? 0.25 : 0)), vaiS]), chua: 1 },
    { ten: "nach", d: lungNach, chua: 1 },
    { ten: "suon", d: lungSuon, chua: 1 },
    { ten: "lai", d: thang(lungSuon.at(-1), [2.2, dai]), chua: 4 },
    { ten: "xe", d: thang([2.2, dai], [-1.8, dai], [-1.8, dai - xeSau]), chua: 0.8 },
    { ten: "xe", d: thang([-1.8, dai - xeSau], [2.2, dai - xeSau]), chua: 0.8 },
    { ten: "song", d: nguoc(cong([[0, 0], [0.45, 9], [1.5, sc], [2.5, eo], [2.2, dai - xeSau]], 90, 90)), chua: 1 },
  ];

  /* ---------- Thân trước ---------- */
  const A = [xT + (xS - 4.6) / 2, 0]; // chân cổ
  const vaiDai = Math.hypot(vaiS[0] - coS[0], vaiS[1] - coS[1]) - 0.8;
  const xuoiT = m.xuoi_vai - 1.1;
  const V = [A[0] - Math.sqrt(vaiDai ** 2 - xuoiT ** 2), xuoiT];
  const chia = [xT - 3.3, sc + 1.72]; // chỗ cắt rời miếng sườn
  const nachTruoc = cong([V, [xT - 1.35, sc * 0.55], [xT + 0.1, sc - 2.6], [xT - 1.2, sc + 0.7], chia], 62, 166);
  const nachSuon = cong([chia, [xT - 5.6, sc + 1.9], [xS + 3.1, sc - 0.2], [xS + 1.5, nachDuoi]], 166, 250);
  const tui = eo + 8.5; // miệng túi
  const lech = moMong * 0.3;
  const suonT = cong([chia, [chia[0] - 0.5 + bSuon * 0.34, (chia[1] + eo) / 2], [chia[0] - 0.9 + bSuon * 0.5, eo], [chia[0] - 1.1 - lech, mongY], [chia[0] - 1.4 - lech, dai + 0.6]], 92, 92);
  const suonS1 = cong([chia, [chia[0] - 0.5 - bSuon * 0.34, (chia[1] + eo) / 2], [chia[0] - 0.9 - bSuon * 0.5, eo], [chia[0] - 1.1 + lech, mongY], [chia[0] - 1.2 + lech, dai + 0.6]], 100, 89);
  const suonS2 = cong([[xS + 1.5, nachDuoi], [rapLung[0] + bLung * 0.26, (nachDuoi + eo) / 2 - 2], [rapLung[1] + bLung * 0.5, eo], [rapLung[2] - moMong * 0.22, mongY], [rapLung[3] - moMong * 0.27, dai + 0.2]], 114, 92);

  // Ve: đường bẻ chạy từ nút trên lên cạnh chân cổ
  const nut1 = eo - 1.5, nut2 = nut1 + 10.5;
  const be = [mep, nut1 - 1.6];
  const beTren = [A[0] + 3.2, 0];
  const goc = [A[0] + 2.1, 6.6]; // chỗ vòng cổ quẹo thành đường ráp ve
  const muiVe = [mep + 0.1, 8.9];
  const khuyet = nhip(goc, muiVe, 0.62); // lá cổ ráp tới đây, phần còn lại là khuyết ve
  const laiT = dai + 3; // vạt trước dài hơn lưng
  const vatTron = suonT.at(-1);
  const truoc = [
    { ten: "co", d: noi(cong([A, [A[0] + 0.7, 3.8], goc], 84, 72), thang(goc, khuyet)), chua: 1 },
    { ten: "khuyet", d: thang(khuyet, muiVe), chua: 1 },
    { ten: "ve", d: cong([muiVe, [mep + 0.85, (muiVe[1] + be[1]) / 2 - 4], be], 80, 96), chua: 1 },
    { ten: "dinh", d: noi(thang(be, [mep - 0.15, nut2 + 1]), cong([[mep - 0.15, nut2 + 1], [mep - 2.6, laiT - 6.2], [mep - 9.6, laiT - 0.35], [mep - 14.5, laiT]], 90, 180)), chua: 1 },
    { ten: "lai", d: cong([[mep - 14.5, laiT], vatTron], 180), chua: 4 },
    { ten: "suon", d: nguoc(suonT), chua: 1 },
    { ten: "nach", d: nguoc(nachTruoc), chua: 1 },
    { ten: "vai", d: cong([V, nhip(V, A, 0.5).map((v, i) => v - (i ? 0.3 : 0)), A]), chua: 1 },
  ];
  const suon = [
    { ten: "nach", d: nguoc(nachSuon), chua: 1 },
    { ten: "suon", d: suonS1, chua: 1 },
    { ten: "lai", d: thang(suonS1.at(-1), suonS2.at(-1)), chua: 4 },
    { ten: "suon", d: nguoc(suonS2), chua: 1 },
  ];
  const xLy = xT + 7.2;
  const tuiX = [chia[0] + 3.4, xLy + 5.2];
  const nguc = [[xT + 3.2, sc - 1.6], [xT + 13.6, sc + 0.1]]; // túi ngực, đầu trong thấp hơn

  /* ---------- Tay hai mang ---------- */
  const vongNach = doDai(lungNach) + doDai(nachTruoc) + doDai(nachSuon);
  const be1 = 3.2, Ax = (m.bap_tay + 9) / 2; // rộng tay lấy theo bắp tay, cộng cử động
  const mangTren = (H) => cong([[-be1, 0.714 * H], [-0.4, 0.55 * H], [Ax * 0.2, 0.02 * H], [Ax * 0.52, -0.286 * H], [Ax, 0]], -30, 56);
  const mangDuoi = (H) => cong([[be1, 0.714 * H], [Ax * 0.48, 0.67 * H], [Ax - 5, 0.36 * H], [Ax - 2.5, 0.3]], 12, -62);
  const H = do0((h) => doDai(mangTren(h)) + doDai(mangDuoi(h)) - vongNach * 1.075, 8, 24); // đầu tay dài hơn vòng nách 7,5% để rút cho tròn vai
  const q = 0.714 * H, X2 = [Ax * 0.52, -0.286 * H], A1 = [Ax, 0];
  const D = X2[1] + m.dai_tay, E = q + (D - q) / 2 - 2, cua = (m.co_tay + 10) / 2;
  const mang = (B, k0) => cong([[B, q], [B + k0, E], [B, D]]);
  const duoi = [cua, D + 2.6];
  const lonTrong = mang(-be1, 1.5), nhoTrong = mang(be1, 1.5);
  const khuyu = [Ax * 0.93 + 0.9, E];
  const lonNgoai = cong([A1, [Ax + 1.3, E * 0.45], khuyu, duoi], 72);
  const nhoNgoai = cong([[Ax - 2.5, 0.3], [Ax - 0.1, E * 0.5], khuyu, duoi], 76);
  const nutTay = [0.6, 2.4, 4.2, 6].map((s) => { const n = doDai(lonNgoai) - 3 - s; const t = tai(lonNgoai, n); return [t.p[0] - 1.6 * Math.sin(t.h), t.p[1] + 1.6 * Math.cos(t.h)]; });
  const tayLon = [
    { ten: "nach", d: mangTren(H), chua: 1 },
    { ten: "ngoai", d: lonNgoai, chua: 1 },
    { ten: "lai", d: cong([duoi, [cua * 0.45, D + 0.55], [-be1, D]]), chua: 4 },
    { ten: "trong", d: nguoc(lonTrong), chua: 1 },
  ];
  const tayNho = [
    { ten: "nach", d: mangDuoi(H), chua: 1 },
    { ten: "ngoai", d: nhoNgoai, chua: 1 },
    { ten: "lai", d: cong([duoi, [(cua + be1) / 2, D + 1.05], [be1, D]]), chua: 4 },
    { ten: "trong", d: nguoc(nhoTrong), chua: 1 },
  ];

  /* ---------- Lá cổ, vẽ cả vòng ---------- */
  const chan = doDai(sauDuoi[0].d) + doDai(cong([A, [A[0] + 0.7, 3.8], goc], 84, 72)) + Math.hypot(khuyet[0] - goc[0], khuyet[1] - goc[1]);
  const chanCo = cong([[0, 0], [chan * 0.42, 0.5], [chan, 4.9]], 0);
  const muiCo = [chan + 1.6, 0.6];
  const mepCo = cong([[0, -7.6], [chan * 0.5, -6.7], muiCo], 0);
  const gapCo = cong([[0, -3.2], [chan * 0.42, -2.5], [chan * 0.86, 3.1]], 0);
  const laCo = [
    { ten: "mep", d: noi(nguoc(lat(mepCo)), mepCo), chua: 1 },
    { ten: "mui", d: thang(muiCo, chanCo.at(-1)), chua: 1 },
    { ten: "chan", d: noi(nguoc(chanCo), lat(chanCo)), chua: 1 },
    { ten: "mui", d: thang(lat([chanCo.at(-1)])[0], lat([muiCo])[0]), chua: 1 },
  ];

  /* ---------- Lật cho ngực áo nằm bên trái ---------- */
  const L = (o) => ({ ...o, canh: o.canh.map((c) => ({ ...c, d: nguoc(lat(c.d)) })).reverse(), net: o.net.map(lat), ly: o.ly.map(lat), vach: Object.fromEntries(Object.entries(o.vach).map(([a, d]) => [a, lat(d)])), duong: Object.fromEntries(Object.entries(o.duong).map(([a, d]) => [a, lat(d)])), nut: (o.nut ?? []).map(([x, y]) => [-x, y]), moc: Object.fromEntries(Object.entries(o.moc).map(([a, v]) => [a, Array.isArray(v) ? [-v[0], v[1]] : v])) });
  const cat = (d, x) => thang([x[0], d], [x[1], d]);
  const oX = (d, y) => tai(d, do0((s) => tai(d, s).p[1] - y, 0, doDai(d))).p[0]; // x của đường tại độ cao y
  return {
    than_truoc: L({
      ten: "Thân trước", cat: "cắt 2", canh: truoc,
      net: [thang(be, beTren), thang([giua, 22], [giua, nut2 + 8])],
      ly: [
        noi(cong([[xLy, sc + 6], [xLy + bLy / 2, eo], [xLy + 0.1, tui]], 88), nguoc(cong([[xLy, sc + 6], [xLy - bLy / 2, eo], [xLy + 0.1, tui]], 92))),
        thang(nguc[0], nguc[1], [nguc[1][0] - 0.1, nguc[1][1] - 2.5], [nguc[0][0] - 0.1, nguc[0][1] - 2.5], nguc[0]),
        noi(thang([tuiX[1], tui - 0.6], [tuiX[0], tui + 0.4]), cong([[tuiX[0], tui + 0.4], [tuiX[0] + 0.35, tui + 5]]), cong([[tuiX[0] + 0.35, tui + 5], [tuiX[0] + 1.4, tui + 5.8]]), thang([tuiX[0] + 1.4, tui + 5.8], [tuiX[1] - 1.4, tui + 5]), cong([[tuiX[1] - 1.4, tui + 5], [tuiX[1] - 0.1, tui + 3.8]], 0, -86), thang([tuiX[1] - 0.1, tui + 3.8], [tuiX[1], tui - 0.6])),
      ],
      nut: [[giua, nut1], [giua, nut2]],
      vach: { nguc: cat(sc + 0.2, [xT + 0.1, mep + 0.4]), eo: cat(eo, [oX(suonT, eo), mep]), mong: cat(mongY, [oX(suonT, mongY), mep - 1.2]) },
      moc: { A, V, goc, muiVe, be, eo, mong: mongY, nguc: sc, xT, mep, giua, day: laiT, tui, chia },
      duong: { nach: nachTruoc, suon: suonT, ve: truoc[2].d, dinh: truoc[3].d, vai: nguoc(truoc[7].d), lai: truoc[4].d },
    }),
    than_suon: L({
      ten: "Thân sườn", cat: "cắt 2", canh: suon, net: [], ly: [], vach: { eo: cat(eo, [oX(suonS2, eo), oX(suonS1, eo)]) },
      moc: { chia, S6: [xS + 1.5, nachDuoi], day: dai }, duong: { nach: nachSuon, truoc: suonS1, sau: suonS2 },
    }),
    than_sau: L({
      ten: "Thân sau", cat: "cắt 2", canh: sauDuoi, net: [], ly: [],
      vach: { nguc: cat(sc, [1.5, oX(lungSuon, sc)]), eo: cat(eo, [2.5, lungSuon[6][0]]), mong: cat(mongY, [2.2, lungSuon[9][0]]), lung: cat(sc * 0.56, [0.6, xS + 0.1]) },
      moc: { G: [0, 0], coS, vaiS, nachDuoi: [xS + 0.75, nachDuoi], eo, sc, day: dai, xS }, duong: { nach: lungNach, suon: lungSuon, vai: sauDuoi[1].d, song },
    }),
    tay_lon: L({
      ten: "Mang tay lớn", cat: "cắt 2", canh: tayLon, net: [], ly: [], nut: nutTay,
      vach: { bap: cat(q, [-be1, oX(lonNgoai, q)]), khuyu: cat(E, [-be1 + 1.5, khuyu[0]]) },
      moc: { vongNach, dinh: X2, q, E, D, be1, Ax, duoi, bapX: oX(lonNgoai, q) }, duong: { nach: tayLon[0].d, ngoai: lonNgoai, trong: lonTrong, lai: tayLon[2].d },
    }),
    tay_nho: L({
      ten: "Mang tay nhỏ", cat: "cắt 2", canh: tayNho, net: [], ly: [], vach: { bap: cat(q, [be1, oX(nhoNgoai, q)]), khuyu: cat(E, [be1 + 1.5, khuyu[0]]) },
      moc: {}, duong: { nach: tayNho[0].d, ngoai: nhoNgoai, trong: nhoTrong },
    }),
    la_co: { ten: "Lá cổ", cat: "cắt 1", canh: laCo, net: [thang([0, -7.6], [0, 0]), noi(nguoc(lat(gapCo)), gapCo)], ly: [], vach: {}, moc: {}, duong: { chan: chanCo } },
  };
}
