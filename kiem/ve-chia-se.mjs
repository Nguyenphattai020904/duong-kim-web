// Vẽ lại public/chia-se.jpg (1200 x 630) từ màn đầu của trang. Chạy sau npm run build, rồi build lại.
import { mo } from "./may-chu.mjs";

const m = await mo();
const p = await m.trang(1200, 630);
await p.goto(m.url);
await p.evaluate(() => {
  const css = new CSSStyleSheet();
  css.replaceSync(`body > *:not(main):not(.kho-hinh), main > *:not(.chao), .mn, .hai-nut, .nho, .loi-chao > p:not(.gia-chao) { display: none !important }
    .chao { height: 630px; padding: 0 !important } .chao .hop { width: 1140px !important; grid-template-columns: 290px 1fr 290px !important; column-gap: 0 !important }
    .chao-ao { height: 690px !important; margin-top: 18px !important; grid-row: 1 / 4 !important } .nhan { width: 430px !important; margin-top: 54px !important; grid-column: 2; grid-row: 1 }
    .loi-chao { padding-top: 40px !important } h1 { font-size: 52px !important } .gia-chao { font-size: 27px !important; margin-top: 26px !important } .cuon-chi { width: 66px !important; margin-top: 22px !important } .soi { position: fixed; inset: 0; width: 1200px; height: 630px } .soi path { stroke: #c8102e; stroke-width: 4; filter: drop-shadow(1px 2px 0 #0006) }`);
  document.adoptedStyleSheets = [css];
  document.querySelector(".cuon-chi").insertAdjacentHTML("afterend", `<svg class="soi" viewBox="0 0 1200 630"><g fill="none" stroke-linecap="round"><path d="M622 540C690 536 700 590 640 596C560 604 470 590 480 560C490 530 590 556 640 584C700 616 800 612 880 584"/></g></svg>`);
});
await p.waitForTimeout(300);
await p.screenshot({ path: import.meta.dirname + "/../public/chia-se.jpg", type: "jpeg", quality: 88 });
await m.dong();
