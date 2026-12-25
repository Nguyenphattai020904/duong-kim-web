// Xem rập phóng to: node ve/xem-rap.mjs <thư mục ra> [ao-dai|veston]
import fs from "node:fs";
import { createRequire } from "node:module";
import { chua, khung, lat, net, path, vong, diem } from "../src/rap/hinh-hoc.mjs";
const { chromium } = createRequire("D:/TAI/de-web/mau-3d/package.json")("playwright-core");
const [ra, kieu = "ao-dai", px = 8, manh] = process.argv.slice(2);
const { MAC_DINH } = await import("../src/so-do.mjs");
const rap = kieu === "ao-dai" ? (await import("../src/rap/ao-dai.mjs")).rapAoDai(MAC_DINH.ao_dai) : (await import("../src/rap/veston.mjs")).rapVeston(MAC_DINH.veston);
let x = 3, cao = 0, s = "";
for (const [id, m] of Object.entries(rap)) {
  if (manh && !manh.split(",").includes(id)) continue;
  const cat = chua(m.canh), k = khung(cat);
  s += `<g transform="translate(${x - k[0]} ${3 - k[1]})"><path d="${net(cat, true)}" fill="#fff" stroke="#999" stroke-width=".12"/><path d="${vong(m.canh)}" fill="none" stroke="#111" stroke-width=".2"/>`;
  for (const l of [...m.ly, ...m.net, ...Object.values(m.vach)]) s += `<path d="${path(l)}" fill="none" stroke="#c22" stroke-width=".12"/>`;
  s += `<text x="${k[0] + 2}" y="${k[3] + 3}" font-size="2.4">${m.ten}</text></g>`;
  x += k[2] - k[0] + 4; cao = Math.max(cao, k[3] - k[1]);
}
const W = x, H = cao + 8;
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: Math.round(W * px), height: Math.round(H * px) } });
await p.setContent(`<body style="margin:0;background:#c9ced2"><svg viewBox="0 0 ${W} ${H}" width="${W * px}" height="${H * px}">${s}</svg>`);
await p.screenshot({ path: `${ra}/rap-${kieu}${manh ? "-" + manh.replaceAll(",", "-") : ""}.png` });
await b.close();
console.log(W.toFixed(0), "x", H.toFixed(0), "cm");
