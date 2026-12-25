// Đường chỉ: rút từ cuộn chỉ ở màn đầu, khâu dọc mép vải, đi theo đường ráp thật trên hai bàn rập, tới chân trang thì thắt gút.
// Cây kim chạy theo tay cuộn. Mức Tắt: đường chỉ hiện đủ và đứng yên.
import { cong, diem, lat, nguoc, noi, thang } from "./rap/hinh-hoc.mjs";

const NS = "http://www.w3.org/2000/svg";
const MUI = 20, KHUC = 600; // một mũi 13 nét 7 hở, mỗi khúc 30 mũi
const muc = () => document.documentElement.dataset.motion;

/** rap = { ao_dai: () => bản vẽ, veston: () => bản vẽ } để biết đường ráp đang nằm đâu. */
export function batChi(rap) {
  const lop = document.createElementNS(NS, "svg");
  lop.setAttribute("class", "duong-chi");
  const kim = document.createElementNS(NS, "svg");
  kim.setAttribute("class", "kim");
  kim.setAttribute("viewBox", "0 0 78 20");
  kim.innerHTML = '<path d="M3 10C3 6.6 8 6.4 14 7L60 8.9L77 10L60 11.1L14 13C8 13.6 3 13.4 3 10Z" fill="#e9edf0" stroke="#59636c" stroke-width=".9"/><path d="M6 10H17" stroke="#3a4249" stroke-width="2.4" stroke-linecap="round"/><path d="M20 9.1L70 10" stroke="#fff" stroke-width="1"/>';
  const bao = Object.assign(document.createElement("div"), { className: "bao-chi", ariaHidden: "true" });
  bao.append(lop, kim);
  document.body.append(bao);

  let di = null; // { x, y, k, dai, khuc }
  let nay = 0, dich = 0, truoc = 0, chay = 0;

  /* ---------- Vẽ đường đi từ những gì đang nằm trên trang ---------- */
  const o = (e) => { const r = e.getBoundingClientRect(); return { l: r.left + scrollX, t: r.top + scrollY, r: r.right + scrollX, b: r.bottom + scrollY, w: r.width, h: r.height }; };
  const $ = (s, g = document) => g.querySelector(s);

  function lapDuong() {
    const W = document.documentElement.clientWidth;
    const hop = o($(".hop"));
    const trai = hop.l - Math.min(36, hop.l * 0.56), phai = W - trai, R = Math.min(26, W * 0.05);
    let d = [], ben = phai; // ben: đang đi dọc mép nào
    const them = (...ds) => (d = noi(d, ...ds));
    const cuoi = () => d.at(-1);

    // Từ cuộn chỉ thả xuống, lượn một vòng rồi ra mép phải
    const c = o($("[data-cuon]")), yDau = [c.l + c.w * 0.8, c.t + c.h * 0.4];
    const phan = [...document.querySelectorAll("[data-khau]")].slice(1);
    const y1 = o(phan[0]).t;
    const sau = Math.min(c.b + 26, y1 - 30);
    them(cong([yDau, [c.r + 34, c.t + c.h * 0.72], [c.l + c.w * 0.2, sau], [c.l - 54, (c.t + sau) / 2 + 12], [c.r - 6, sau - 4], [Math.min(phai - 60, c.r + (phai - c.r) * 0.7), y1 - 34], [phai, y1 + 17 - R]], 4, 90));
    let lien = 0; // khúc chỉ thả lỏng, chưa thành mũi
    phan.forEach((s, i) => {
      const k = o(s), y = k.t + 17, kia = ben === phai ? trai : phai, h = ben === phai ? 180 : 0, q = ben === phai ? -1 : 1;
      if (cuoi()[1] < y - R - 1) them(thang(cuoi(), [ben, y - R]));
      them(cong([cuoi(), [ben + q * R, y]], 90, h));
      if (i === 0) lien = d.length;
      them(thang(cuoi(), [kia - q * R, y]), cong([[kia - q * R, y], [kia, y + R]], h, 90));
      ben = kia;
      if (s.dataset.rap) ben = quaRap(s, k) ?? ben;
      if (s.dataset.khau === "chan") {
        const t = o($(".ten-chan"));
        const yT = t.b + 9;
        const x0 = ben === trai ? t.l : t.r, x1 = ben === trai ? t.r : t.l, g = ben === trai ? 0 : 180;
        them(cong([cuoi(), [ben + (x0 - ben) * 0.35, yT - 30], [x0 + (x1 - x0) * 0.08, yT + 2], [x0 + (x1 - x0) * 0.55, yT - 3], [x1 - (x1 - x0) * 0.12, yT + 3]], 90, g + 4));
      }
    });

    function quaRap(s, k) {
      const mon = s.dataset.rap, bv = rap[mon](), r = bv.rap;
      const mien = (id) => o($(`[data-manh="${id}"] > svg`, s));
      const P = (id, ds) => { const b = mien(id), [x, y, w, h] = bv.manh[id].vb; return ds.map((p) => [b.l + ((p[0] - x) / w) * b.w, b.t + ((p[1] - y) / h) * b.h]); };
      const ban = o($(".ban", s)), tayO = mien(mon === "ao_dai" ? "tay" : "tay_lon");
      const hep = Math.abs(tayO.t - mien("than_truoc").t) > 60; // điện thoại: tay áo nằm hàng dưới
      const vao = (den, goc) => {
        const q = ben === phai ? -1 : 1;
        if (hep) { // điện thoại: đi sát phía trên miếng rập cho khỏi đè lên chữ
          const y = ban.t - 13, x = den[0] - q * 24;
          them(thang(cuoi(), [ben, y - R]), cong([[ben, y - R], [ben + q * R, y]], 90, q > 0 ? 0 : 180), thang([ben + q * R, y], [x, y]), cong([[x, y], den], q > 0 ? 0 : 180, 90));
          return;
        }
        them(thang(cuoi(), [ben, ban.t - 86]));
        them(cong([cuoi(), [ben + (den[0] - ben) * 0.4, ban.t - 22], den], 90, goc));
      };
      const nhay = (den, tu, goc, giua) => them(cong(giua ? [cuoi(), giua, den] : [cuoi(), den], tu, goc));
      const ra = (kia, khe) => { // rời bàn rập, đi xuống mép kia; khe: lách xuống chỗ hở này trước
        const b = o($(".lam", s)).b + 30;
        const q = kia === phai ? 1 : -1;
        if (hep) { them(cong([cuoi(), [kia, cuoi()[1] + 74]], 100, 90)); return kia; }
        them(cong([cuoi(), ...(khe ? [khe] : []), ...(khe && b - ban.b > 200 ? [[khe[0] + 26, ban.b + 84]] : []), [(khe ?? cuoi())[0] + q * (khe ? 70 : 26), b - 8], [kia - q * 90, b + 10], [kia, b + 90]], 92, 90));
        return kia;
      };
      const g = (a, b) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
      if (mon === "ao_dai") {
        const t = r.than_truoc.duong, u = r.than_sau.duong, v = r.tay.duong;
        const truocA = P("than_truoc", noi(t.nach, t.suon, t.ta)), sauA = P("than_sau", nguoc(lat(noi(u.nach, u.suon, u.ta))));
        vao(truocA[0], 60);
        them(truocA);
        const tayA = P("tay", noi(v.co, v.nachTruoc, v.suon));
        if (!hep) {
          const [a, b] = [cuoi(), sauA[0]];
          nhay(b, 88, -88, [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 15]);
          them(sauA, P("than_sau", noi(lat(nguoc(u.co)), u.co)).slice(0));
          nhay(tayA[0], -30, 40, [(cuoi()[0] + tayA[0][0]) / 2, Math.min(cuoi()[1], tayA[0][1]) + 26]);
          them(tayA);
          return ra(phai, [mien("quan").l - W * 0.026, ban.b - 12]);
        }
        const tayB = P("tay", noi(v.nachSau, lat(v.suon)));
        nhay(tayB[0], 90, 110, [(cuoi()[0] + tayB[0][0]) / 2 + 10, (cuoi()[1] + tayB[0][1]) / 2]);
        them(tayB);
        return ra(trai);
      }
      const t = r.than_truoc.duong, u = r.than_suon.duong, w = r.than_sau.duong, v = r.tay_lon.duong;
      const A = P("than_truoc", noi(t.vai, t.nach, t.suon));
      vao(A[0], 40);
      them(A);
      const B = P("than_suon", noi(nguoc(u.truoc), u.nach, u.sau));
      nhay(B[0], 90, -90, [(cuoi()[0] + B[0][0]) / 2, Math.max(cuoi()[1], B[0][1]) + 13]);
      them(B);
      const D = P("tay_lon", v.ngoai);
      if (!hep) {
        const C = P("than_sau", noi(nguoc(w.suon), nguoc(w.nach), nguoc(w.vai)));
        nhay(C[0], 90, -90, [(cuoi()[0] + C[0][0]) / 2, Math.max(cuoi()[1], C[0][1]) + 13]);
        them(C);
        nhay(D[0], g(C.at(-4), C.at(-1)), 100, [(cuoi()[0] + D[0][0]) / 2 + 20, Math.min(cuoi()[1], D[0][1]) + 6]);
        them(D);
        const l = mien("la_co");
        return ra(phai, [l.l - 7, l.t + l.h * 0.55]);
      }
      nhay(D[0], 90, 110, [(cuoi()[0] + D[0][0]) / 2, (cuoi()[1] + D[0][1]) / 2 - 10]);
      them(D);
      return ra(trai);
    }
    return { d, lien, H: document.documentElement.scrollHeight, W };
  }

  /* ---------- Chia đường ra điểm cách đều, rồi ra từng khúc ---------- */
  function lapLai() {
    const { d, lien, H, W } = lapDuong();
    const tho = diem(d, 24).map(([a, b]) => [Math.min(W - 4, Math.max(4, a)), b]), sLien = lien ? doDaiTho(diem(d.slice(0, lien), 24)) : 0;
    const x = [], y = [], buoc = 5;
    let du = 0;
    for (let i = 1; i < tho.length; i++) {
      const [a, b] = [tho[i - 1], tho[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (!l) continue;
      for (; du <= l; du += buoc) x.push(a[0] + ((b[0] - a[0]) * du) / l), y.push(a[1] + ((b[1] - a[1]) * du) / l);
      du -= l;
    }
    // k: cuộn tới đâu thì kim tới đó. Khúc đi ngang hay đi lên cũng phải tốn chút tay cuộn.
    const k = [y[0]];
    for (let i = 1; i < x.length; i++) k[i] = Math.max(k[i - 1] + buoc * 0.09, y[i]);
    const mau = [...document.querySelectorAll("[data-khau], .chan")].map((s) => ({ t: s.getBoundingClientRect().top + scrollY - 4, m: getComputedStyle(s).getPropertyValue("--chi") }));
    const moi = KHUC / buoc, mui = MUI / buoc, khuc = [], f = (n) => n.toFixed(1);
    const oDau = (i) => mau.findLastIndex((m) => m.t <= y[i]);
    lop.setAttribute("width", W), lop.setAttribute("height", H), lop.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const manh = document.createDocumentFragment();
    const nLien = Math.round(sLien / buoc);
    for (let i = 0; i < x.length - 1; ) {
      let j = Math.min(i < nLien ? nLien : i + moi, x.length - 1);
      const phan = oDau(i < nLien ? i : Math.min(i + mui, x.length - 1));
      if (i >= nLien) for (let n = i + mui; n < j; n += mui) if (oDau(n) !== phan) j = n; // qua khúc vải khác thì thay màu chỉ
      let s = `M${f(x[i])} ${f(y[i])}`;
      for (let n = i + 1; n <= j; n++) s += `L${f(x[n])} ${f(y[n])}`;
      const g = document.createElementNS(NS, "g");
      g.style.setProperty("--chi", mau[phan]?.m ?? "");
      if (i < nLien) g.setAttribute("class", "lien");
      g.innerHTML = `<path class="b" d="${s}"/><path class="t" d="${s}"/><path class="s" d="${s}"/>`;
      manh.append(g);
      khuc.push({ g, a: i * buoc, z: j * buoc, lien: i < nLien, the: "" });
      i = j;
    }
    lop.replaceChildren(manh);
    const tiLe = di ? nay / di.dai : 0;
    di = { x, y, k, buoc, dai: (x.length - 1) * buoc, khuc, H };
    nay = tiLe * di.dai;
    tinhDich();
    nay = dich; // vẽ lại vì đổi cỡ thì đặt kim đúng chỗ luôn
    ve();
  }
  const doDaiTho = (ds) => ds.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - ds[i - 1][0], p[1] - ds[i - 1][1]) : 0), 0);

  /* ---------- Theo tay cuộn ---------- */
  function tinhDich() {
    if (!di) return;
    if (muc() === "off") return void (dich = di.dai);
    const vh = innerHeight, cao = Math.max(1, di.H - vh), S = Math.min(cao, Math.max(0, scrollY));
    const vach = vh * (innerWidth < 1100 ? 0.56 : 0.68);
    const v = S + vach + (S / cao) ** 6 * (vh - vach) + (S >= cao - 2 ? 1e6 : 0);
    let a = 0, b = di.k.length - 1;
    while (a < b) { const m = (a + b + 1) >> 1; if (di.k[m] <= v) a = m; else b = m - 1; }
    dich = Math.min(di.dai, Math.max(110, a * di.buoc));
  }
  const cho = (s) => { const i = Math.min(di.x.length - 1, Math.max(0, Math.round(s / di.buoc))); return [di.x[i], di.y[i]]; };
  function ve() {
    for (const c of di.khuc) {
      const the = nay >= c.z ? "du" : nay <= c.a ? "an" : "dang";
      if (the !== c.the) {
        c.the = the;
        c.g.style.display = the === "an" ? "none" : "";
        if (the === "du") for (const p of c.g.children) p.style.strokeDasharray = "";
      }
      if (the !== "dang") continue;
      const l = nay - c.a;
      const net = c.lien ? `${l} 99999` : "13 7 ".repeat(Math.floor(l / MUI)) + `${Math.min(13, l % MUI).toFixed(1)} 99999`;
      for (const p of c.g.children) p.style.strokeDasharray = net;
    }
    const [x, y] = cho(nay), het = nay >= di.dai - 1;
    const [x2, y2] = het ? [x, y] : cho(nay + 36), [x0, y0] = cho(nay - 20);
    let goc = Math.atan2(y2 - (het ? y0 : y), x2 - (het ? x0 : x)) * 57.2958;
    if (het) goc += Math.cos(goc / 57.2958) < 0 ? 22 : -22; // xong việc, ghim kim xéo lên vải
    const nhun = muc() === "full" && !het ? Math.sin((nay / MUI) * Math.PI * 2) * 9 : 0;
    kim.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(goc + nhun).toFixed(1)}deg)`;
  }
  function nhip(t) {
    const dt = Math.min(0.05, (t - truoc) / 1000 || 0.016);
    truoc = t;
    const xa = dich - nay;
    if (Math.abs(xa) > 3200) nay = dich - Math.sign(xa) * 1500; // bấm menu nhảy xa thì bỏ qua đoạn giữa
    const buoc = xa * (1 - Math.exp(-dt * 7)), tran = (2400 + Math.max(0, Math.abs(xa) - 800) * 6) * dt; // đi thong thả, tụt lại xa thì chạy theo cho kịp
    nay += Math.max(-tran * 2, Math.min(tran, buoc));
    if (Math.abs(dich - nay) < 1.5) nay = dich;
    ve();
    chay = nay === dich ? 0 : requestAnimationFrame(nhip);
  }
  const goi = () => {
    if (!di) return;
    tinhDich();
    if (muc() === "off") { nay = dich; ve(); return; }
    if (!chay && nay !== dich) (truoc = performance.now()), (chay = requestAnimationFrame(nhip));
  };
  addEventListener("scroll", goi, { passive: true });
  addEventListener("motion", goi);
  let hen = 0;
  const xepLai = () => { clearTimeout(hen); hen = setTimeout(lapLai, 90); };
  addEventListener("rap-moi", xepLai);
  new ResizeObserver(xepLai).observe(document.body);
  document.fonts.ready.then(xepLai);
  lapLai();
  return { trang: () => ({ nay, dich, dai: di.dai }), diem: () => di.x.map((x, i) => [x, di.y[i]]) };
}
