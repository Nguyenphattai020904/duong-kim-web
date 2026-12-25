// CSS tính ra từ số liệu: bề ngang từng miếng rập, vị trí từng chấm số, màu từng loại vải, ngày trên thước.
// Trang không dùng thuộc tính style vì CSP chặn, nên những con số này nằm ở tệp /ban-ve.css.
import { COT, banVe, phanTram } from "../rap/ban-ve.mjs";
import { MAC_DINH } from "../so-do.mjs";
import { MON } from "../tiem.mjs";
import { cssVan } from "../ve/van.mjs";

export function GET() {
  let s = cssVan();
  const n = (v) => +v.toFixed(2);
  for (const mon of Object.keys(COT)) {
    const bv = banVe(mon, MAC_DINH[mon]);
    s += `#ban-${mon}{--tong:${n(bv.tong)};--tong-nho:${n(bv.tongNho)}}`;
    COT[mon].forEach((c, i) => (s += `#ban-${mon} .cot-${i}{--w:${n(bv.rong[i])}}`));
    for (const [id, m] of Object.entries(bv.manh)) {
      const [x, y] = phanTram(bv, id, m.chu);
      s += `#ban-${mon} .m-${id}{--mw:${n(m.vb[2])};--tx:${x}%;--ty:${y}%}`;
    }
    for (const [id, c] of Object.entries(bv.cho)) { const [x, y] = phanTram(bv, c.manh, c.nut); s += `#cham-${mon}-${id}{left:${x}%;top:${y}%}`; }
    for (const v of MON[mon].vai) for (const m of v.mau) s += `.${mon}-${v.id}-${m.id}{--vai:${m.ma}}`;
    for (const c of MON[mon].co) s += `.${mon}-co-${c.id}{--co-${c.id}:inline}.co-${c.id}{display:var(--co-${c.id},none)}`;
  }
  for (let i = 0; i <= 14; i++) s += `.tu-${i}{--tu:${i}}.toi-${i}{--toi:${i}}.dai-${i}{--dai:${i}}`;
  return new Response(s, { headers: { "Content-Type": "text/css" } });
}
