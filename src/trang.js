import { DAU } from "./chon.mjs";
import { COT, banVe, phanTram, ruotManh } from "./rap/ban-ve.mjs";
import { MAC_DINH, SO_DO, docSo, duSo } from "./so-do.mjs";
import { MON } from "./tiem.mjs";
import { doc, loiDt, loiNgay, ngayLay, tien, tinNhan, tinhTien, vietNgay } from "./tin-nhan.mjs";
import { batChi } from "./chi.js";

const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
const dungYen = () => document.documentElement.dataset.motion === "off";
const danh = (ds, dung) => { for (const e of ds) e.toggleAttribute("data-dang", dung(e)); };

const biet = { ao_dai: {}, veston: {} }; // số khách biết: số đo, hoặc true khi biết mà chưa ghi số
const chon = structuredClone(DAU);
const ban = {};

/* ---------- Bàn rập và phiếu đo ---------- */
for (const s of $$("[data-rap]")) {
  const mon = s.dataset.rap, ds = SO_DO[mon], phieu = $(".phieu", s);
  let dang = $("[data-do][data-dang]", s).dataset.do, bv = banVe(mon, MAC_DINH[mon]);
  ban[mon] = () => bv;
  const cham = (id) => $(`[data-cho="${id}"]`, s);

  /** Kéo thước ra dần, trên rập lẫn trên ma-nơ-canh. */
  const keoThuoc = () => {
    if (dungYen()) return;
    for (const g of $$(".thuoc[data-dang]", s)) {
      const tiLe = g.ownerSVGElement.getBoundingClientRect().width / g.ownerSVGElement.viewBox.baseVal.width;
      for (const p of $$(".vien-day, .day", g)) {
        const l = p.getTotalLength() * tiLe + 4;
        p.animate([{ strokeDasharray: `0 ${l}` }, { strokeDasharray: `${l} 0` }], { duration: 420, easing: "cubic-bezier(.3,.7,.3,1)" });
      }
      $(".vach-day", g).animate([{ opacity: 0 }, { opacity: 0, offset: 0.7 }, { opacity: 1 }], 480);
    }
  };
  const chonCho = (id, { thay = false } = {}) => {
    const moi = id !== dang;
    dang = id;
    danh($$("[data-cho]", s), (e) => e.dataset.cho === id);
    danh($$("[data-thuoc]", s), (e) => e.dataset.thuoc === id);
    danh($$("[data-nguoi]", s), (e) => e.dataset.nguoi === id);
    danh($$("[data-do]", s), (e) => e.dataset.do === id);
    for (const e of $$("[data-cho]", s)) e.dataset.cho === id ? e.setAttribute("aria-current", "true") : e.removeAttribute("aria-current");
    $(".nguoi", s).setAttribute("class", `nguoi ${ds.find((x) => x.id === id).nhin}`);
    if (moi) keoThuoc();
    if (!thay) return;
    // Đi bằng nút trước sau hay phím mũi tên thì kéo trang cho thấy chấm đó, tính cả phần bị phiếu che
    const r = cham(id).getBoundingClientRect(), f = phieu.getBoundingClientRect();
    const duoi = matchMedia("(max-width: 1100px)").matches ? Math.min(f.top, innerHeight) : innerHeight;
    if (r.top < 20 || r.bottom > duoi - 16) scrollBy({ top: r.top - Math.max(60, duoi * 0.45), behavior: dungYen() ? "auto" : "smooth" });
  };
  const lech = (n) => ds[(ds.findIndex((x) => x.id === dang) + n + ds.length) % ds.length].id;

  s.addEventListener("click", (e) => {
    const a = e.target.closest("[data-cho]");
    if (a && !(e.ctrlKey || e.metaKey || e.shiftKey)) e.preventDefault(), chonCho(a.dataset.cho);
    if (e.target.closest("[data-lui]")) chonCho(lech(-1), { thay: true });
    if (e.target.closest("[data-toi]")) chonCho(lech(1), { thay: true });
  });
  s.addEventListener("keydown", (e) => {
    const a = e.target.closest("[data-cho]");
    if (!a) return;
    const n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (e.key === " ") e.preventDefault(), chonCho(a.dataset.cho);
    if (!n) return;
    e.preventDefault();
    chonCho(a.dataset.cho);
    chonCho(lech(n), { thay: true });
    cham(dang).focus({ preventScroll: true });
  });

  /* Khách ghi số thì rập vẽ lại */
  const soDaGhi = () => Object.fromEntries(Object.entries(biet[mon]).filter(([, v]) => v !== true));
  const tenRap = (id) => `${ds.findIndex((x) => x.id === id) + 1}. ${ds.find((x) => x.id === id).ten}`;
  const demLai = () => {
    const n = ds.filter((x) => biet[mon][x.id]).length, co = Object.keys(soDaGhi()).length;
    $("[data-dem]", s).textContent = `Bạn đã biết ${n} trên ${ds.length} số`;
    for (const x of ds) {
      cham(x.id).toggleAttribute("data-biet", !!biet[mon][x.id]);
      cham(x.id).setAttribute("aria-label", `${tenRap(x.id)}, trên ${bv.manh[x.manh].ten.toLowerCase()}${biet[mon][x.id] ? ", bạn đã biết số" : ""}`);
    }
    $("[data-theo]", s).textContent = !co ? "Rập đang vẽ theo cỡ mẫu. Ghi số của bạn vào phiếu thì rập vẽ lại theo bạn."
      : co < ds.length ? `Rập đang vẽ theo ${co} số của bạn. ${ds.length - co} số còn lại máy đoán theo tỉ lệ, thợ đo xong mới vẽ rập thiệt.`
      : `Rập đang vẽ theo đủ ${co} số của bạn. Thợ vẫn đo lại một lần rồi mới cắt.`;
    soanTin();
  };
  let khung = 0, daVe = "{}";
  const veLai = () => {
    const khoa = JSON.stringify(soDaGhi());
    if (khoa === daVe) return;
    daVe = khoa;
    bv = banVe(mon, duSo(mon, soDaGhi()));
    const goc = $(".ban", s), doi = [];
    goc.style.setProperty("--tong", bv.tong), goc.style.setProperty("--tong-nho", bv.tongNho);
    COT[mon].forEach((_, i) => $(`.cot-${i}`, goc).style.setProperty("--w", bv.rong[i]));
    for (const [id, m] of Object.entries(bv.manh)) {
      const e = $(`[data-manh="${id}"]`, goc), svg = $("svg", e), [tx, ty] = phanTram(bv, id, m.chu);
      e.style.setProperty("--mw", m.vb[2]), e.style.setProperty("--tx", tx + "%"), e.style.setProperty("--ty", ty + "%");
      const tam = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      tam.innerHTML = ruotManh(bv, id);
      const cu = $$("path, circle, .gut", svg), moi = $$("path, circle, .gut", tam);
      if (cu.length !== moi.length) { svg.replaceChildren(...tam.childNodes); danh($$("[data-thuoc]", svg), (g) => g.dataset.thuoc === dang); }
      else cu.forEach((c, i) => { for (const a of ["d", "transform", "cx", "cy"]) if (c.getAttribute(a) !== moi[i].getAttribute(a)) doi.push([c, a, c.getAttribute(a), moi[i].getAttribute(a)]); });
      doi.push([svg, "viewBox", svg.getAttribute("viewBox"), m.vb.map((v) => v.toFixed(2)).join(" ")]);
    }
    for (const [id, c] of Object.entries(bv.cho)) { const [x, y] = phanTram(bv, c.manh, c.nut); cham(id).style.left = x + "%"; cham(id).style.top = y + "%"; }
    bienDoi(doi);
  };
  /** Đi dần từ nét cũ qua nét mới, vì hai bên cùng số điểm. */
  const bienDoi = (doi) => {
    cancelAnimationFrame(khung);
    const SO = /-?\d*\.?\d+/g;
    const cap = doi.map(([e, a, x, y]) => { const u = x?.match(SO), v = y.match(SO); return { e, a, y, u, v, khop: u?.length === v.length, khuon: y.split(SO) }; });
    const xong = () => { for (const c of cap) c.e.setAttribute(c.a, c.y); dispatchEvent(new Event("rap-moi")); };
    if (dungYen()) return xong();
    const bat = performance.now();
    const buoc = (t) => {
      const p = Math.min(1, (t - bat) / 380), q = 1 - (1 - p) ** 3;
      if (p >= 1) return xong();
      for (const c of cap) if (c.khop) c.e.setAttribute(c.a, c.khuon.map((k, i) => k + (i < c.v.length ? (+c.u[i] + (c.v[i] - c.u[i]) * q).toFixed(2) : "")).join(""));
      khung = requestAnimationFrame(buoc);
    };
    khung = requestAnimationFrame(buoc);
  };
  let hen = 0;
  const nhac = (id, chu, sai = false) => { const p = $(`[data-loi="${id}"]`, s); p.textContent = chu; p.classList.toggle("sai", sai); $(`[data-so="${id}"]`, s).setAttribute("aria-invalid", sai); };
  const docO = (id, xong) => {
    const x = ds.find((y) => y.id === id), o = $(`[data-so="${id}"]`, s), v = $(`[data-biet="${id}"]`, s), k = docSo(x, o.value);
    if (k.so) (biet[mon][id] = k.so), (v.checked = true), nhac(id, "Rập đã vẽ lại theo số này.");
    else if (k.loi) { biet[mon][id] = v.checked || undefined; xong ? nhac(id, k.loi, true) : nhac(id, ""); }
    else { biet[mon][id] = v.checked || undefined; nhac(id, v.checked ? "Không nhớ số cũng được, bữa đo đem theo." : ""); }
    if (!biet[mon][id]) delete biet[mon][id];
    demLai();
    clearTimeout(hen);
    hen = setTimeout(veLai, xong ? 0 : 260);
  };
  phieu.addEventListener("input", (e) => { if (e.target.dataset.so) docO(e.target.dataset.so, false); });
  phieu.addEventListener("change", (e) => {
    const { so, biet: b } = e.target.dataset;
    if (so) docO(so, true);
    if (b) { if (!e.target.checked) $(`[data-so="${b}"]`, s).value = ""; docO(b, true); }
  });
  s.docLai = () => { for (const x of ds) if ($(`[data-biet="${x.id}"]`, s).checked || $(`[data-so="${x.id}"]`, s).value) docO(x.id, true); };
  chonCho(dang);
  const m = location.hash.match(/^#do-(\w+?)-(\w+)$/);
  if (m?.[1] === mon && ds.some((x) => x.id === m[2])) chonCho(m[2]);
}

/* ---------- Chọn vải, kiểu cổ ---------- */
const lopVai = (mon) => { const { vai, mau } = doc(mon, chon[mon]); return `v-${vai.van} ${mon}-${vai.id}-${mau.id}`; };
function docChon(mon) {
  const [vai, mau] = $(`[name="vai-${mon}"]:checked`).value.split("/");
  Object.assign(chon[mon], { vai, mau, co: $(`[name="co-${mon}"]:checked`).value });
  if (MON[mon].them) chon[mon].quan = $(`[name="quan-${mon}"]`).checked;
  const { vai: v, mau: m, co } = doc(mon, chon[mon]), { dong, tong } = tinhTien(mon, chon[mon]);
  $(`[data-hinh="${mon}"]`).setAttribute("class", `ao ${lopVai(mon)} ${mon}-co-${co.id}`);
  $$(`[data-hinh-co="${mon}"]`).forEach((e, i) => e.setAttribute("class", `ao ${lopVai(mon)} ${mon}-co-${MON[mon].co[i].id}`));
  $(`[data-ten-vai="${mon}"]`).textContent = v.gia ? `${v.ten} ${m.ten}` : v.ten;
  const hang = ([t, g], lop = "") => { const d = document.createElement("div"); d.className = lop; d.append(Object.assign(document.createElement("dt"), { textContent: t }), Object.assign(document.createElement("dd"), { textContent: tien(g) })); return d; };
  $(`[data-gia="${mon}"]`).replaceChildren(...dong.map((x) => hang(x)), hang(["Cộng", tong], "tong"));
  soanTin();
}
const xem = (mon) => { danh($$("[data-gian]"), (e) => e.dataset.gian === mon); for (const b of $$("[data-xem]")) b.setAttribute("aria-pressed", b.dataset.xem === mon); };
$("#vai").addEventListener("click", (e) => {
  const b = e.target.closest("[data-xem]"), m = e.target.closest("[data-may]");
  if (b) xem(b.dataset.xem);
  if (m) { $(`[name="mon"][value="${m.dataset.may}"]`).checked = true; soanTin(); }
});
$("#vai").addEventListener("change", (e) => docChon(e.target.closest("[data-gian]").dataset.gian));

/* ---------- Hẹn đo ---------- */
const don = $(".don");
const loi = { ngay: () => loiNgay(don.ngay.value), ten: () => (don.ten.value.trim() ? "" : "Bạn cho xin cái tên."), dt: () => loiDt(don.dt.value) };
const hoiLoi = (k) => { const l = loi[k](); $(`#loi-${k}`).textContent = l; don[k].setAttribute("aria-invalid", !!l); return l; };
const monMay = () => { const v = don.mon.value; return v === "ca_hai" ? ["ao_dai", "veston"] : [v]; };
const tin = () => tinNhan({ mon: monMay(), chon, biet, ngay: don.ngay.value, buoi: don.buoi.value, ten: don.ten.value, dt: don.dt.value, dan: don.dan.value });
function soanTin() {
  $("[data-tin]").replaceChildren(...tin().map((t) => Object.assign(document.createElement("p"), { textContent: t })));
  $("[data-lay]").textContent = don.ngay.value && !loiNgay(don.ngay.value) ? `Đo bữa đó thì ${vietNgay(ngayLay(don.ngay.value, monMay()))} lấy áo.` : "";
  $("[data-xong]").textContent = "";
}
{
  const n = new Date(), hai = (v) => String(v).padStart(2, "0"), iso = (d) => `${d.getFullYear()}-${hai(d.getMonth() + 1)}-${hai(d.getDate())}`;
  don.ngay.min = iso(n);
  don.ngay.max = iso(new Date(n.getFullYear() + 1, n.getMonth(), n.getDate()));
}
don.addEventListener("input", (e) => { if (e.target.getAttribute("aria-invalid") === "true") hoiLoi(e.target.name); soanTin(); });
don.addEventListener("change", (e) => { if (e.target.name === "ngay") hoiLoi("ngay"); soanTin(); });
don.addEventListener("submit", (e) => {
  e.preventDefault();
  const sai = Object.keys(loi).filter(hoiLoi);
  if (sai.length) return don[sai[0]].focus();
  $("[data-xong]").textContent = "Đây là bản mẫu nên tin chưa gửi đi đâu. Ở trang thật, bấm nút này là Zalo của tiệm mở ra với đúng tin nhắn bên cạnh.";
});
$("[data-chep]").addEventListener("click", async (e) => {
  const b = e.currentTarget;
  try {
    await navigator.clipboard.writeText(tin().join("\n"));
    b.textContent = "Đã chép";
  } catch {
    getSelection().selectAllChildren($("[data-tin]"));
    b.textContent = "Bấm giữ để chép";
  }
  setTimeout(() => (b.textContent = "Chép tin nhắn"), 2200);
});

/* ---------- Trình duyệt có thể điền lại ô cũ khi khách quay lại trang ---------- */
const docHet = () => { for (const s of $$("[data-rap]")) s.docLai(); docChon("ao_dai"); docChon("veston"); };
docHet();
addEventListener("pageshow", (e) => e.persisted && docHet());

/* ---------- Mức Nhiều: tà sau bay theo tay cuộn ---------- */
{
  let y = scrollY, gio = 0, khung = 0;
  const thoi = () => {
    const v = scrollY - y;
    y = scrollY;
    gio += (Math.max(-7, Math.min(7, v * 0.16)) - gio) * 0.12;
    for (const e of $$(".a-dai, [data-hinh='ao_dai']")) e.style.setProperty("--gio", gio.toFixed(2) + "deg");
    khung = Math.abs(gio) > 0.05 && !dungYen() ? requestAnimationFrame(thoi) : 0;
  };
  addEventListener("scroll", () => { if (!khung && document.documentElement.dataset.motion === "full") khung = requestAnimationFrame(thoi); }, { passive: true });
}

window.duongKim = { ...batChi(ban), ban }; // cho bài thử ở kiem/thu.mjs đọc
