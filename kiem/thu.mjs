// Bài thử riêng của trang: npm run build && npm run kiem
// Chạm từng chỗ đo bằng chuột, ngón tay, bàn phím; đường chỉ ở ba mức; giá; nội dung tin nhắn hẹn.
import { mo } from "./may-chu.mjs";
import { SO_DO } from "../src/so-do.mjs";
import { MON } from "../src/tiem.mjs";

let dat = 0, hong = 0;
const ok = (b, ten, them = "") => (b ? dat++ : (hong++, console.log("HỎNG:", ten, them)));
const bang = (a, b, ten) => ok(JSON.stringify(a) === JSON.stringify(b), ten, `\n   có   ${JSON.stringify(a)}\n   cần  ${JSON.stringify(b)}`);
const m = await mo();
const MONS = Object.keys(SO_DO);
const moTrang = async (w, h, muc, o) => { const p = await m.trang(w, h, o); await p.addInitScript((v) => localStorage.setItem("duong-kim-chuyen-dong", v), muc); await p.goto(m.url); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(350); return p; };

/** Phiếu, rập và ma-nơ-canh đang chỉ chỗ nào. */
const dangChi = (p, mon) => p.evaluate((mon) => {
  const s = document.querySelector(`[data-rap="${mon}"]`), thay = (e) => { const c = getComputedStyle(e); return c.display !== "none" && c.visibility !== "hidden"; };
  const li = [...s.querySelectorAll("[data-do]")].filter(thay);
  return { phieu: li.map((e) => e.dataset.do), chu: li[0]?.innerText.replace(/\s+/g, " "), rap: [...s.querySelectorAll("[data-thuoc]")].filter(thay).map((e) => e.dataset.thuoc), nguoi: [...s.querySelectorAll("[data-nguoi]")].filter(thay).map((e) => e.dataset.nguoi), cham: [...s.querySelectorAll('[data-cho][aria-current="true"]')].map((e) => e.dataset.cho), mat: s.querySelector(".nguoi").classList.contains("sau") ? "sau" : "truoc" };
}, mon);
const dungCho = async (p, mon, x, cach) => {
  const t = await dangChi(p, mon);
  ok([t.phieu, t.rap, t.nguoi, t.cham].every((d) => d.length === 1 && d[0] === x.id) && t.mat === x.nhin, `${cach}: ${mon} ${x.ten} chỉ đúng chỗ`, JSON.stringify(t));
  ok(t.chu?.includes(x.do) && t.chu.includes(x.viSao), `${cach}: ${mon} ${x.ten} nói đủ đo sao, để làm gì`);
};

/* ---------- Chuột, máy tính ---------- */
async function chuot() {
  const p = await moTrang(1440, 900, "some");
  for (const mon of MONS) for (const x of [...SO_DO[mon].slice(1), SO_DO[mon][0]]) {
    const c = p.locator(`#cham-${mon}-${x.id}`);
    await c.scrollIntoViewIfNeeded();
    const b = await c.boundingBox();
    await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    await dungCho(p, mon, x, "chuột");
  }
  // Nút trước sau đi hết vòng
  await p.locator("#ao-dai [data-toi]").click();
  bang((await dangChi(p, "ao_dai")).phieu, [SO_DO.ao_dai[1].id], "nút kế đi tới chỗ thứ hai");
  await p.locator("#ao-dai [data-lui]").click();
  await p.locator("#ao-dai [data-lui]").click();
  bang((await dangChi(p, "ao_dai")).phieu, [SO_DO.ao_dai.at(-1).id], "nút trước ở chỗ đầu thì vòng xuống chỗ cuối");

  // Ghi số thì rập vẽ lại, chấm được khâu chữ X
  const giay = () => p.locator('[data-manh="than_sau"] .giay').first().getAttribute("d");
  const truoc = await giay();
  await p.locator("#cham-ao_dai-vong_nguc").click();
  await p.locator('#ao-dai [data-so="vong_nguc"]').fill("9");
  await p.waitForTimeout(150);
  bang(await p.locator("#loi-ao_dai-vong_nguc").textContent(), "", "đang gõ dở thì chưa báo lỗi");
  await p.locator('#ao-dai [data-so="vong_nguc"]').fill("96,5");
  await p.waitForTimeout(900);
  ok((await giay()) !== truoc, "ghi ngực 96,5 thì rập thân sau vẽ lại");
  const rong = await p.evaluate(() => { const b = window.duongKim.ban.ao_dai(); return b.rap.than_sau.moc.nS * 4; });
  ok(Math.abs(rong - (96.5 - 2)) < 0.01, "bề ngang thân sau tính từ 96,5", rong);
  ok(await p.locator("#cham-ao_dai-vong_nguc").evaluate((e) => e.hasAttribute("data-biet")), "chấm vòng ngực được khâu chữ X");
  ok(await p.locator('#ao-dai [data-biet="vong_nguc"]').first().isChecked().catch(() => false) || await p.locator('input[data-biet="vong_nguc"]').first().isChecked(), "ghi số thì ô đánh dấu tự bật");
  bang(await p.locator("#ao-dai [data-dem]").textContent(), "Bạn đã biết 1 trên 14 số", "đếm số đã biết");
  ok((await p.locator("#ao-dai [data-theo]").textContent()).startsWith("Rập đang vẽ theo 1 số của bạn. 13 số còn lại"), "nói rõ mấy số còn lại là đoán");
  await p.locator('#ao-dai [data-so="vong_nguc"]').fill("300");
  await p.locator('#ao-dai [data-so="vong_nguc"]').blur();
  ok((await p.locator("#loi-ao_dai-vong_nguc").textContent()).includes("từ 72 tới 116"), "số vô lý thì báo khoảng đúng");
  await p.locator('#ao-dai [data-so="vong_nguc"]').fill("tám mươi");
  await p.locator('#ao-dai [data-so="vong_nguc"]').blur();
  ok((await p.locator("#loi-ao_dai-vong_nguc").textContent()).includes("Gõ số thôi"), "gõ chữ thì nhắc gõ số");
  await p.locator('input[data-biet="vong_nguc"]').first().uncheck();
  await p.waitForTimeout(700);
  ok((await giay()) === truoc, "bỏ đánh dấu thì rập về lại cỡ mẫu");
  bang(await p.locator("#ao-dai [data-dem]").textContent(), "Bạn đã biết 0 trên 14 số", "đếm về 0");
  // Mỗi số đo đều phải làm rập đổi, không thì hỏi khách làm gì
  for (const mon of MONS) for (const x of SO_DO[mon]) {
    const doi = await p.evaluate(async ([mon, id, v]) => {
      const s = document.querySelector(`[data-rap="${mon}"]`), chup = () => [...s.querySelectorAll(".manh path")].map((e) => e.getAttribute("d")).join();
      const a = chup(), o = s.querySelector(`[data-so="${id}"]`);
      document.documentElement.dataset.motion = "off";
      o.value = v; o.dispatchEvent(new Event("change", { bubbles: true })); await new Promise((r) => setTimeout(r, 25));
      const b = chup(); o.value = ""; s.querySelector(`input[data-biet="${id}"]`).checked = false; o.dispatchEvent(new Event("change", { bubbles: true })); await new Promise((r) => setTimeout(r, 25));
      return [a !== b, a === chup()];
    }, [mon, x.id, String(x.mau + 1)]);
    bang(doi, [true, true], `${mon} ${x.ten}: thêm 1 phân thì rập đổi, xóa số thì về cũ`);
  }
  bang(p.loi, [], "chuột: không lỗi");
  await p.context().close();
}

/* ---------- Ngón tay, điện thoại ---------- */
async function ngonTay(w, h) {
  const p = await moTrang(w, h, "some", { hasTouch: true });
  for (const mon of MONS) {
    const gan = await p.evaluate((mon) => { const d = [...document.querySelectorAll(`[id^="cham-${mon}-"]`)].map((e) => { const r = e.getBoundingClientRect(); return [e.id, r.left + r.width / 2, r.top + r.height / 2, r.width]; }); let n = [999]; d.forEach((a, i) => d.slice(i + 1).forEach((b) => { const k = Math.hypot(a[1] - b[1], a[2] - b[2]); if (k < n[0]) n = [k, a[0], b[0]]; })); return [n, Math.min(...d.map((x) => x[3])), Math.min(...d.map((x) => x[1] - x[3] / 2)), Math.max(...d.map((x) => x[1] + x[3] / 2))]; }, mon);
    ok(gan[0][0] >= 32, `${mon}: hai chấm gần nhất cách từ 32px`, gan[0]);
    ok(gan[1] >= 24 && gan[2] >= 0 && gan[3] <= w, `${mon}: chấm đủ to, không lòi ra ngoài`, gan.slice(1));
    for (const x of [...SO_DO[mon].slice(1), SO_DO[mon][0]]) {
      const c = p.locator(`#cham-${mon}-${x.id}`);
      await c.evaluate((e) => scrollBy({ top: e.getBoundingClientRect().top - 190, behavior: "instant" }));
      const b = await c.boundingBox();
      await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
      await dungCho(p, mon, x, "ngón tay");
      const che = await p.evaluate(([mon, id]) => { const f = document.querySelector(`[data-rap="${mon}"] .phieu`).getBoundingClientRect(), r = document.getElementById(`cham-${mon}-${id}`).getBoundingClientRect(); return [f.bottom <= innerHeight + 1 && f.top >= 0, r.bottom <= f.top || r.top >= f.bottom, Math.round(f.height)]; }, [mon, x.id]);
      ok(che[0] && che[1], `ngón tay: ${mon} ${x.ten} phiếu nằm trọn màn hình và không che chấm`, che);
    }
    // Đi bằng nút kế trên phiếu thì trang tự kéo cho thấy chấm
    for (const x of SO_DO[mon].slice(1)) {
      await p.locator(`[data-rap="${mon}"] [data-toi]`).tap();
      await p.waitForTimeout(x === SO_DO[mon][1] ? 700 : 420);
      const thay = await p.evaluate(([mon, id]) => { const f = document.querySelector(`[data-rap="${mon}"] .phieu`).getBoundingClientRect(), r = document.getElementById(`cham-${mon}-${id}`).getBoundingClientRect(); return r.top >= 0 && r.bottom <= Math.min(innerHeight, f.top > r.top ? f.top : innerHeight) + 1; }, [mon, x.id]);
      ok(thay, `nút kế: ${mon} ${x.ten} thấy được chấm`);
    }
  }
  bang(p.loi, [], `ngón tay ${w}: không lỗi`);
  await p.context().close();
}

/* ---------- Bàn phím ---------- */
async function banPhim() {
  const p = await moTrang(1280, 800, "off");
  for (const mon of MONS) {
    for (const x of [...SO_DO[mon].slice(1), SO_DO[mon][0]]) {
      await p.locator(`#cham-${mon}-${x.id}`).focus();
      await p.keyboard.press(SO_DO[mon].indexOf(x) % 2 ? "Enter" : "Space");
      await dungCho(p, mon, x, "bàn phím");
    }
    for (const x of [...SO_DO[mon].slice(1), SO_DO[mon][0]]) {
      await p.keyboard.press("ArrowRight");
      const f = await p.evaluate(() => document.activeElement.dataset.cho);
      bang([f, (await dangChi(p, mon)).phieu[0]], [x.id, x.id], `mũi tên: ${mon} tới ${x.ten}, tiêu điểm đi theo`);
    }
    await p.keyboard.press("ArrowLeft");
    bang((await dangChi(p, mon)).phieu, [SO_DO[mon].at(-1).id], `mũi tên lùi: ${mon} vòng về cuối`);
  }
  // Tab đi qua đủ mọi chấm
  await p.locator("#cham-ao_dai-cheo_nguc").focus();
  const qua = new Set();
  for (let i = 0; i < 20; i++) { qua.add(await p.evaluate(() => document.activeElement.dataset?.cho)); await p.keyboard.press("Tab"); }
  ok(SO_DO.ao_dai.every((x) => qua.has(x.id)), "Tab đi qua đủ 14 chấm áo dài", [...qua].join());
  bang(p.loi, [], "bàn phím: không lỗi");
  await p.context().close();
}

/* ---------- Đường chỉ ---------- */
const chi = (p) => p.evaluate(() => { const g = [...document.querySelectorAll(".duong-chi g")]; return { ...window.duongKim.trang(), hien: g.filter((e) => e.style.display !== "none").length, tong: g.length, y: scrollY }; });
const cuon = async (p, y, cho = 0) => { await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y); if (cho) await p.waitForTimeout(cho); };
async function chiTinh(w, h) { // mức Tắt: đủ đường, đứng yên, đi đúng chỗ
  const t = await moTrang(w, h, "off");
  let c = await chi(t);
  ok(c.nay === c.dai && c.hien === c.tong, `${w} Tắt: đường chỉ hiện đủ từ đầu`, JSON.stringify(c));
  const kim = () => t.locator(".kim").evaluate((e) => e.style.transform);
  const k0 = await kim();
  await cuon(t, 1800, 120);
  bang(await kim(), k0, `${w} Tắt: cuộn trang kim vẫn đứng yên`);
  // Đường chỉ đi đúng trên đường ráp thật, qua đủ các phần, không đè lên chữ
  await cuon(t, 0);
  const kq = await t.evaluate(() => {
    const ds = window.duongKim.diem(), o = new Map();
    for (const [x, y] of ds) { const k = `${Math.floor(x / 20)},${Math.floor(y / 20)}`; (o.get(k) ?? o.set(k, []).get(k)).push([x, y]); }
    const gan = (x, y) => { let n = 99; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const q of o.get(`${Math.floor(x / 20) + i},${Math.floor(y / 20) + j}`) ?? []) n = Math.min(n, Math.hypot(q[0] - x, q[1] - y)); return n; };
    const rap = {};
    for (const [mon, manh, ten] of [["ao_dai", "than_truoc", "nach"], ["ao_dai", "than_truoc", "suon"], ["ao_dai", "than_truoc", "ta"], ["ao_dai", "tay", "suon"], ["veston", "than_truoc", "vai"], ["veston", "than_truoc", "nach"], ["veston", "than_truoc", "suon"], ["veston", "than_suon", "sau"], ["veston", "tay_lon", "ngoai"]]) {
      const bv = window.duongKim.ban[mon](), [a, b, vw, vh] = bv.manh[manh].vb, r = document.querySelector(`[data-rap="${mon}"] [data-manh="${manh}"] > svg`).getBoundingClientRect();
      const xa = (dau) => Math.max(...bv.rap[manh].duong[ten].filter((_, i) => i % 3 === 0).map(([x, y]) => gan(r.left + ((x * dau - a) / vw) * r.width, r.top + scrollY + ((y - b) / vh) * r.height)));
      rap[`${mon} ${manh} ${ten}`] = +Math.min(xa(1), xa(-1)).toFixed(1);
    }
    const phan = [...document.querySelectorAll("[data-khau]")].slice(1).map((s) => { const y = s.getBoundingClientRect().top + scrollY + 17; const x = ds.filter((q) => Math.abs(q[1] - y) < 3).map((q) => q[0]); return (Math.max(...x) - Math.min(...x)) / document.querySelector(".hop").offsetWidth; });
    const de = new Set(), w = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode()); ) {
      const e = n.parentElement;
      if (!n.data.trim() || e.closest(".phieu, .cham, svg") || !e.checkVisibility()) continue;
      const g = document.createRange(); g.selectNodeContents(n);
      for (const r of g.getClientRects()) for (const [x, y] of ds) if (x > r.left - 2 && x < r.right + 2 && y > r.top + scrollY + 4 && y < r.bottom + scrollY - 4) de.add(n.data.trim().slice(0, 40));
    }
    const W = document.documentElement.clientWidth;
    return { rap, phan, de: [...de], ngoai: ds.filter(([x]) => x < 2 || x > W - 2).length };
  });
  for (const [ten, xa] of Object.entries(kq.rap)) ok(xa < 3.6, `${w}: chỉ nằm đúng trên ${ten}`, xa);
  ok(kq.phan.length === 6 && kq.phan.every((x) => x >= 0.98), `${w}: chỉ khâu ngang đủ 6 mép vải`, kq.phan.map((x) => x.toFixed(2)).join());
  bang(kq.de, [], `${w}: chỉ không đè lên chữ`);
  bang(kq.ngoai, 0, `${w}: chỉ không chạy ra ngoài màn hình`);
  bang(t.loi, [], `${w} Tắt: không lỗi`);
  await t.context().close();
}
async function chiDong(w, h) { // mức Vừa và Nhiều: theo tay cuộn
  for (const [muc, ten] of [["some", "Vừa"], ["full", "Nhiều"]]) {
    const p = await moTrang(w, h, muc);
    const cao = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const dau = await chi(p);
    ok(dau.nay < 700 && dau.hien < dau.tong, `${w} ${ten}: mới vào trang chỉ mới rút ra một khúc`, JSON.stringify(dau));
    let truoc = dau.nay, tang = true;
    for (const f of [0.2, 0.4, 0.6, 0.8]) { await cuon(p, cao * f, 750); const n = await chi(p); if (n.nay <= truoc) tang = false; truoc = n.nay; }
    ok(tang, `${w} ${ten}: cuộn xuống thì chỉ dài ra`);
    const giua = await chi(p);
    const thay = await p.locator(".kim").evaluate((e) => { const r = e.getBoundingClientRect(); return r.bottom > -40 && r.top < innerHeight + 40; });
    ok(thay, `${w} ${ten}: kim nằm trong màn hình`);
    await cuon(p, cao, 1500);
    const cuoi = await chi(p);
    ok(cuoi.nay === cuoi.dai && cuoi.hien === cuoi.tong, `${w} ${ten}: tới cuối trang thì khâu xong`, JSON.stringify(cuoi));
    await cuon(p, cao * 0.3, 1500);
    ok((await chi(p)).nay < giua.nay, `${w} ${ten}: cuộn lên thì tháo chỉ`);
    const a = await chi(p); await p.waitForTimeout(300); const b = await chi(p);
    bang(a.nay, b.nay, `${w} ${ten}: ngừng tay thì kim ngừng`);
    // Đổi qua Tắt giữa chừng
    await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await p.locator('[name="motion"][value="off"]').check({ force: true });
    await p.waitForTimeout(100);
    const tat = await chi(p);
    ok(tat.nay === tat.dai, `${w} ${ten}: bấm Tắt thì đường chỉ hiện đủ liền`);
    bang(p.loi, [], `${w} ${ten}: không lỗi`);
    await p.context().close();
  }
}

/* ---------- Giá, ngày, tin nhắn ---------- */
async function giaVaHen() {
  const p = await m.trang(1280, 900, { permissions: ["clipboard-read", "clipboard-write"] });
  await p.clock.setFixedTime(new Date(2027, 0, 4, 9)); // thứ Hai 4/1/2027
  const goi = []; p.on("request", (r) => goi.push(r.url()));
  await p.goto(m.url);
  await p.waitForTimeout(300);
  const chonO = (ten, v) => p.locator(`[name="${ten}"][value="${v}"]`).check({ force: true });
  const cong = (mon) => p.locator(`[data-gia="${mon}"] .tong dd`).textContent();
  bang([await cong("ao_dai"), await cong("veston")], ["980.000đ", "2.600.000đ"], "giá lúc mới vào");
  ok((await p.locator(".gia-chao").textContent()).includes("980.000đ") && (await p.locator(".gia-chao").textContent()).includes("2.330.000đ"), "giá thấp nhất ở đầu trang");
  const tien = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ".") + "đ";
  for (const mon of MONS) {
    await p.locator(`[data-xem="${mon}"]`).click();
    for (const v of MON[mon].vai) for (const mau of v.mau) {
      await chonO(`vai-${mon}`, `${v.id}/${mau.id}`);
      const hinh = await p.locator(`[data-hinh="${mon}"]`).evaluate((e) => getComputedStyle(e).getPropertyValue("--vai"));
      ok(hinh === mau.ma, `${mon} ${v.ten} ${mau.ten}: áo đổi màu`, hinh);
    }
    for (const v of MON[mon].vai) for (const c of MON[mon].co) {
      await chonO(`vai-${mon}`, `${v.id}/${v.mau[0].id}`);
      await chonO(`co-${mon}`, c.id);
      bang(await cong(mon), tien(MON[mon].cong.gia + v.gia + c.gia), `${mon} ${v.ten}, ${c.ten}: cộng đúng`);
      const hien = await p.evaluate(([mon, ds]) => { const e = document.querySelector(`[data-hinh="${mon}"]`); return ds.filter((k) => getComputedStyle(e).getPropertyValue(`--co-${k}`).trim() === "inline"); }, [mon, MON[mon].co.map((k) => k.id)]);
      bang(hien, [c.id], `${mon} ${c.ten}: áo chỉ hiện một kiểu cổ`);
    }
  }
  // Vài con số tính tay
  await p.locator('[data-xem="ao_dai"]').click();
  await chonO("vai-ao_dai", "nhung/tim"); await chonO("co-ao_dai", "cao");
  bang(await cong("ao_dai"), "1.140.000đ", "nhung, cổ cao: 420 + 690 + 30");
  await p.locator('[data-xem="veston"]').click();
  await chonO("vai-veston", "xuongca/nau"); await chonO("co-veston", "sam");
  await p.locator('[name="quan-veston"]').check();
  bang(await cong("veston"), "3.650.000đ", "xương cá, ve sam, quần tây: 1650 + 1250 + 200 + 550");

  const tin = () => p.locator("[data-tin] p").allTextContents();
  await p.locator('[data-may="veston"]').click();
  ok(await p.locator('[name="mon"][value="veston"]').isChecked(), "bấm hẹn đo ở veston thì form chọn sẵn veston");
  bang(await tin(), ["Chào nhà may Đường Kim, mình muốn hẹn tới đo.", "Veston: len xương cá nâu hạt dẻ, ve sam, may luôn quần tây.", "Chưa có số nào, nhờ thợ đo cả 12 chỗ.", "Tạm tính 3.650.000đ.", "Ngày tới đo: (chưa chọn), buổi sáng.", "Mình tên (tên bạn), số (số điện thoại)."], "tin nhắn lúc chưa điền");

  // Gửi khi chưa điền
  await p.locator('.don [type="submit"]').click();
  bang([await p.locator("#loi-ngay").textContent(), await p.locator("#loi-ten").textContent(), await p.locator("#loi-dt").textContent()], ["Bạn chọn ngày tới đo giùm.", "Bạn cho xin cái tên.", "Số điện thoại có 10 số, bắt đầu bằng số 0."], "gửi trống thì chỉ chỗ thiếu");
  ok(await p.evaluate(() => document.activeElement.id === "ngay"), "nhảy về ô sai đầu tiên");
  for (const [v, l] of [["2027-01-02", "Ngày này qua rồi"], ["2027-01-10", "Chủ nhật tiệm nghỉ"], ["2028-06-01", "Xa quá"]]) { await p.locator("#ngay").fill(v); ok((await p.locator("#loi-ngay").textContent()).startsWith(l), `ngày ${v}: ${l}`); ok((await tin()).some((t) => t.startsWith("Ngày tới đo: (chưa chọn)")), `ngày ${v}: không đưa vào tin`); }
  await p.locator("#ngay").fill("2027-01-08");
  bang([await p.locator("#loi-ngay").textContent(), await p.locator("[data-lay]").textContent()], ["", "Đo bữa đó thì thứ Sáu 22/1/2027 lấy áo."], "veston 14 ngày");
  await chonO("mon", "ao_dai");
  bang(await p.locator("[data-lay]").textContent(), "Đo bữa đó thì thứ Bảy 16/1/2027 lấy áo.", "áo dài 8 ngày");
  await p.locator("#ngay").fill("2027-01-09");
  bang(await p.locator("[data-lay]").textContent(), "Đo bữa đó thì thứ Hai 18/1/2027 lấy áo.", "rơi vào Chủ nhật thì qua thứ Hai");
  await p.locator("#ngay").fill("2027-01-08");

  // Đánh dấu số đã biết, cả có số lẫn chỉ nhớ là có
  await p.locator("#cham-ao_dai-vong_eo").click(); await p.locator('#ao-dai [data-so="vong_eo"]').fill("66,5");
  await p.locator("#cham-ao_dai-dai_ao").click(); await p.locator('#ao-dai [data-so="dai_ao"]').fill("128");
  await p.locator("#cham-ao_dai-vong_co").click(); await p.locator('#ao-dai input[data-biet="vong_co"]').check();
  await p.locator("#cham-veston-co_tay").click(); await p.locator('#veston [data-so="co_tay"]').fill("17.5 cm");
  await chonO("mon", "ca_hai"); await chonO("buoi", "sau 5 giờ chiều");
  await p.locator("#ten").fill("  Lan "); await p.locator("#dt").fill("+84 912.345.678"); await p.locator("#dan").fill("Đám cưới ngày 30,\n mang guốc 7 phân");
  const can = ["Chào nhà may Đường Kim, mình muốn hẹn tới đo.",
    "Áo dài: nhung tím than, cổ cao 6 phân.", "Số mình biết: vòng eo 66,5, dài áo 128 (cm).", "Có số ở nhà, bữa đó đem theo: vòng cổ.", "Còn 11 chỗ nhờ thợ đo.",
    "Veston: len xương cá nâu hạt dẻ, ve sam, may luôn quần tây.", "Số mình biết: cổ tay 17,5 (cm).", "Còn 11 chỗ nhờ thợ đo.",
    "Tạm tính 4.790.000đ.", "Ngày tới đo: thứ Sáu 8/1/2027, sau 5 giờ chiều.", "Dặn thêm: Đám cưới ngày 30, mang guốc 7 phân", "Mình tên Lan, số 0912 345 678."];
  bang(await tin(), can, "tin nhắn đủ số đo, vải, cổ, ngày, giá");
  await p.locator("[data-chep]").click();
  bang((await p.evaluate(() => navigator.clipboard.readText())).replace(/\r/g, "").split("\n"), can, "chép tin nhắn đúng y");
  goi.length = 0;
  await p.locator('.don [type="submit"]').click();
  ok((await p.locator("[data-xong]").textContent()).includes("bản mẫu"), "bấm gửi thì nói rõ là bản mẫu");
  await p.waitForTimeout(300);
  bang(goi, [], "bấm gửi không gọi ra ngoài");
  bang(p.loi, [], "giá và hẹn: không lỗi");
  await p.context().close();
}

const phan = process.argv[2];
const viec = { chuot, ngonTay: () => ngonTay(390, 844), ngonTayBang: () => ngonTay(820, 1180), banPhim, dongTo: () => chiDong(1440, 900), dongNho: () => chiDong(390, 844), giaVaHen,
  tinh: async () => { for (const [w, h] of [[1440, 900], [390, 844], [320, 640], [820, 1180], [1024, 768], [1920, 1080]]) await chiTinh(w, h); } };
const hang = Object.entries(viec).filter(([k]) => !phan || k === phan);
const bat = Date.now();
// Ba trang một lúc là nhiều nhất
await Promise.all([0, 1, 2].map(async () => { while (hang.length) { const [k, v] = hang.shift(); await v().catch((e) => ok(false, `${k} đứt ngang`, e.message.slice(0, 400))); } }));
await m.dong();
console.log(`${dat} đạt, ${hong} hỏng, ${((Date.now() - bat) / 1000).toFixed(0)} giây`);
process.exitCode = hong ? 1 : 0;
