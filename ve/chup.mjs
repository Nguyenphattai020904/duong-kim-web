// Chụp trang để xem bằng mắt: node ve/chup.mjs <thư mục ra> [rộng,rộng] [mức chuyển động] [chọn css để chụp riêng]
import { mo } from "../kiem/may-chu.mjs";
const [ra, co = "1440,390", muc = "off", rieng] = process.argv.slice(2);
const m = await mo();
await Promise.all(co.split(",").map(async (w) => {
  const p = await m.trang(+w, +w < 700 ? 844 : 900);
  await p.addInitScript((v) => localStorage.setItem("duong-kim-chuyen-dong", v), muc);
  await p.goto(m.url);
  await p.waitForTimeout(500);
  if (rieng) await p.locator(rieng).first().screenshot({ path: `${ra}/r-${w}.png` });
  else {
    const h = await p.evaluate(() => document.documentElement.scrollHeight), mot = +w < 700 ? 2200 : 1800;
    for (let y = 0, i = 0; y < h; y += mot, i++) await p.screenshot({ path: `${ra}/t-${w}-${i}.png`, fullPage: true, clip: { x: 0, y, width: +w, height: Math.min(mot, h - y) }, scale: "css" });
    console.log(w, "cao", h);
  }
  if (p.loi.length) console.log(w, "LOI", p.loi.slice(0, 5));
}));
await m.dong();
