// Thử phần tính rập: đường ráp hai bên có dài bằng nhau không, số đo có ra đúng trên rập không, số lạ có làm hỏng hình không.
import { chua, diem, doDai, khung, vong } from "../src/rap/hinh-hoc.mjs";
import { rapAoDai } from "../src/rap/ao-dai.mjs";
import { rapVeston } from "../src/rap/veston.mjs";
import { MAC_DINH, SO_DO, duSo } from "../src/so-do.mjs";

let dat = 0;
const hong = [];
const kiem = (ten, ok, them = "") => (ok ? dat++ : hong.push(`${ten}  ${them}`));
const gan = (ten, a, b, sai = 0.15) => kiem(ten, Math.abs(a - b) <= sai, `${a.toFixed(2)} với ${b.toFixed(2)}`);

/** Hai đoạn thẳng cắt nhau ở giữa: viền rập tự cắt mình là rập hỏng. */
const tuCat = (ds) => {
  const n = ds.length, c = (a, b, p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) {
    if (i === 0 && j === n - 1) continue;
    const [a, b, p, q] = [ds[i], ds[(i + 1) % n], ds[j], ds[(j + 1) % n]];
    if (c(a, b, p) * c(a, b, q) < -1e-9 && c(p, q, a) * c(p, q, b) < -1e-9) return `gần (${a.map((v) => v.toFixed(1))})`;
  }
  return "";
};
const sach = (ten, rap) => {
  for (const [id, m] of Object.entries(rap)) {
    const net = m.canh.flatMap((c) => diem(c.d, 6).slice(0, -1));
    kiem(`${ten}, ${id}: số sạch`, !/NaN|undefined|Infinity/.test(vong(m.canh)));
    const hut = m.canh.some((c, i) => { const s = m.canh[(i + 1) % m.canh.length].d[0], e = c.d.at(-1); return Math.hypot(s[0] - e[0], s[1] - e[1]) > 0.02; });
    kiem(`${ten}, ${id}: viền liền một mạch`, !hut);
    const cat = tuCat(net);
    kiem(`${ten}, ${id}: đường may không tự cắt`, !cat, cat);
    const [a, b] = [khung(net), khung(chua(m.canh))];
    kiem(`${ten}, ${id}: đường cắt nằm ngoài đường may`, b[0] < a[0] && b[1] < a[1] && b[2] > a[2] && b[3] > a[3]);
  }
};

function aoDai(ten, m) {
  const r = rapAoDai(m), d = (a, b) => doDai(r[a].duong[b]);
  sach(ten, r);
  gan(`${ten}: tay ráp khớp thân trước`, d("tay", "nachTruoc"), d("than_truoc", "nach"));
  gan(`${ten}: tay ráp khớp thân sau`, d("tay", "nachSau"), d("than_sau", "nach"));
  gan(`${ten}: vòng cổ trên áo bằng vòng cổ đo cộng 1,5`, 2 * (d("than_truoc", "co") + d("than_sau", "co") + d("tay", "co")), m.vong_co + 1.5);
  gan(`${ten}: chân cổ dài bằng vòng cổ áo`, 2 * d("co", "chan"), m.vong_co + 1.5, 0.6);
  gan(`${ten}: sườn trước xếp ly xong dài bằng sườn sau`, d("than_truoc", "suon") - (m.ha_eo_truoc - m.ha_eo_sau), d("than_sau", "suon"), 0.4);
  gan(`${ten}: mép tà trước và sau`, d("than_truoc", "ta"), d("than_sau", "ta"), 0.4);
  gan(`${ten}: bề ngang ngực cả vòng`, 2 * (r.than_truoc.moc.nT + r.than_sau.moc.nS), m.vong_nguc + 2);
  const n = r.than_truoc.moc.dinhNguc;
  gan(`${ten}: đỉnh ngực đúng chéo ngực`, Math.hypot(n[0], n[1] - r.than_truoc.moc.haCo), m.cheo_nguc);
}
function veston(ten, m) {
  const r = rapVeston(m), d = (a, b) => doDai(r[a].duong[b]);
  sach(ten, r);
  gan(`${ten}: thân trước khớp thân sườn`, d("than_truoc", "suon"), d("than_suon", "truoc"), 0.35);
  gan(`${ten}: thân sườn khớp thân sau`, d("than_suon", "sau"), d("than_sau", "suon"), 0.5);
  gan(`${ten}: vai sau dài hơn vai trước chừng 8 li để ủi cong`, d("than_sau", "vai") - d("than_truoc", "vai"), 0.8, 0.4);
  gan(`${ten}: hai mang tay khớp đường trong`, d("tay_lon", "trong"), d("tay_nho", "trong"), 0.3);
  gan(`${ten}: hai mang tay khớp đường ngoài`, d("tay_lon", "ngoai"), d("tay_nho", "ngoai"), 1.2);
  const nach = d("than_truoc", "nach") + d("than_suon", "nach") + d("than_sau", "nach");
  gan(`${ten}: đầu tay dài hơn vòng nách 7,5%`, (d("tay_lon", "nach") + d("tay_nho", "nach")) / nach, 1.075, 0.01);
  gan(`${ten}: vòng nách trên rập so với số đo`, nach, m.vong_nach + 4, 3.5);
  const e = ["than_truoc", "than_suon", "than_sau"].reduce((s, k) => s + doDai(r[k].vach.eo), 0) - 1.9;
  kiem(`${ten}: eo áo rộng hơn eo người 4 tới 22 phân`, 2 * e - m.vong_eo > 4 && 2 * e - m.vong_eo < 22, (2 * e - m.vong_eo).toFixed(1));
}

aoDai("áo dài cỡ mẫu", MAC_DINH.ao_dai);
veston("veston cỡ mẫu", MAC_DINH.veston);
export { aoDai, veston, sach, kiem, gan, dat, hong };
{ // Từng số một ở hai đầu khoảng, rồi người thật đủ cỡ, rồi 300 người bốc ngẫu nhiên điền đủ hết số
  for (const [mon, ham] of [["ao_dai", rapAoDai], ["veston", rapVeston]]) {
    const ds = SO_DO[mon];
    for (const s of ds) for (const v of [s.min, s.max]) sach(`${mon}, ${s.id} = ${v}`, ham(duSo(mon, { [s.id]: v })));
  }
  for (const [ten, b] of [["gầy", { vong_nguc: 76, vong_eo: 58, vong_mong: 82 }], ["đậm", { vong_nguc: 104, vong_eo: 90, vong_mong: 108, bap_tay: 33 }], ["cao", { dai_ao: 138, ha_eo_sau: 40, dai_tay: 76, dai_quan: 110 }]]) aoDai(`áo dài người ${ten}`, duSo("ao_dai", b));
  for (const [ten, b] of [["gầy", { vong_nguc: 84, vong_eo: 68, vong_mong: 86 }], ["đậm", { vong_nguc: 112, vong_eo: 106, vong_mong: 112 }], ["vai xuôi", { xuoi_vai: 7.5, ngang_vai: 42 }]]) veston(`veston người ${ten}`, duSo("veston", b));
  let g = 7;
  const rd = () => ((g = (g * 16807) % 2147483647) / 2147483647) * 2 - 1;
  for (const [mon, ham] of [["ao_dai", rapAoDai], ["veston", rapVeston]]) for (let i = 0; i < 150; i++) {
    const vong = 1 + rd() * 0.17, dai = 1 + rd() * 0.09;
    const biet = Object.fromEntries(SO_DO[mon].map((s) => { const k = { vong, dai, nho: 1 + (vong - 1) * 0.6, co_dinh: 1 }[s.nhom] * (1 + rd() * 0.05); return [s.id, Math.min(s.max, Math.max(s.min, s.mau * k))]; }));
    sach(`${mon} ngẫu nhiên ${i}`, ham(duSo(mon, biet)));
  }
}
for (const h of hong.slice(0, 25)) console.log("HỎNG  " + h);
console.log(`Rập: ${dat} đạt, ${hong.length} hỏng`);
process.exitCode = hong.length ? 1 : 0;
