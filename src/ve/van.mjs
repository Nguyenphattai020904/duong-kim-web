// Hoa văn vải, vẽ bằng nét trắng đen trong suốt nên nền màu nào cũng dùng được. Đơn vị cm như hình áo.
const bong = (x, y, r, n, k = 1) => Array.from({ length: n }, (_, i) => {
  const g = (i / n) * 2 * Math.PI, d = Math.PI / n, q = (a, l) => `${(x + Math.cos(a) * l).toFixed(2)} ${(y + Math.sin(a) * l).toFixed(2)}`;
  return `M${q(g, r * 0.24)}C${q(g - d * 0.9 * k, r * 0.62)} ${q(g - d * 0.7 * k, r)} ${q(g, r)}C${q(g + d * 0.7 * k, r)} ${q(g + d * 0.9 * k, r * 0.62)} ${q(g, r * 0.24)}Z`;
}).join("");
const la = (x, y, g, l) => `<path transform="translate(${x} ${y}) rotate(${g})" d="M0 0C${l * 0.3} ${-l * 0.34} ${l * 0.8} ${-l * 0.26} ${l} 0C${l * 0.8} ${l * 0.26} ${l * 0.3} ${l * 0.34} 0 0Z"/>`;
const may = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k} 1)" d="M-3 .9C-3.6-.4-2-1.4-1.2-.6C-.9-2.2 1.5-2.2 1.6-.6C2.6-1.3 3.7-.1 3 .9M-1.2-.6C-1.5.3-.4.8 0 .1M1.6-.6C1.7.3.7.7.3.1M-4.2.9H4.2M-2.6 1.6H2.6"/>`;

const hoaLua = `<path d="${bong(4, 4, 2.4, 8)}"/><circle cx="4" cy="4" r=".5"/>${may(12, 6.4)}<path d="${bong(12, 13, 2.4, 8)}"/><circle cx="12" cy="13" r=".5"/>${may(4, 15.4, -1)}`;
const hoaGam = `<path d="${bong(5, 5, 3.6, 12, 0.8)}"/><path d="${bong(5, 5, 1.9, 8)}"/><path d="${bong(14, 14.6, 3.6, 12, 0.8)}"/><path d="${bong(14, 14.6, 1.9, 8)}"/>${la(9, 6, 30, 3.2)}${la(9.4, 4, -24, 3)}${la(4, 9.6, 108, 3)}${la(6.8, 9.2, 62, 2.8)}${la(10, 13.4, 200, 3)}${la(10.2, 16, 160, 2.8)}${la(15, 10, -70, 2.8)}${la(12.6, 10.2, -112, 2.6)}`;
const soc = (id, goc) => `<pattern id="${id}" width="1.5" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(${goc})"><path d="M.75 0V6" stroke="#fff" stroke-opacity=".62" stroke-width=".13" stroke-dasharray=".34 .1"/></pattern>`;
const xuongCa = (id, goc) => `<pattern id="${id}" width="2.4" height=".6" patternUnits="userSpaceOnUse" patternTransform="rotate(${goc})"><path d="M0 .6L1.2 0L2.4 .6M0 0L-1.2 .6M2.4 0L3.6 .6M0 1.2L1.2 .6L2.4 1.2" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width=".17"/><path d="M0 0V.6M1.2 0V.6" stroke="#000" stroke-opacity=".3" stroke-width=".12"/></pattern>`;
const cheo = (id, goc) => `<pattern id="${id}" width=".55" height=".55" patternUnits="userSpaceOnUse" patternTransform="rotate(${goc})"><path d="M0 0H.55" stroke="#fff" stroke-opacity=".3" stroke-width=".2"/></pattern>`;

const xoay = { thang: 0, trai: 7, phai: -7, "ve-trai": -24, "ve-phai": 24 }; // tay áo và ve cắt theo canh sợi riêng nên sọc nghiêng theo
export const VAN = `
<pattern id="van-van" width="16" height="18" patternUnits="userSpaceOnUse"><g fill="none" stroke-width=".24" stroke-linecap="round"><g stroke="#000" stroke-opacity=".2" transform="translate(.16 .16)">${hoaLua}</g><g stroke="#fff" stroke-opacity=".34">${hoaLua}</g></g></pattern>
<pattern id="van-gam" width="19" height="19" patternUnits="userSpaceOnUse"><g fill="#000" fill-opacity=".16" transform="translate(.2 .24)">${hoaGam}</g><g fill="#fff" fill-opacity=".3" stroke="#fff" stroke-opacity=".45" stroke-width=".1">${hoaGam}</g></pattern>
<linearGradient id="van-nhung" x1="0" x2="1" y1="0" y2=".12">${[[0, 0], [16, 0.26], [24, 0.02], [44, 0], [58, 0.3], [66, 0.04], [84, 0], [94, 0.22], [100, 0]].map(([o, a]) => `<stop offset="${o}%" stop-color="#fff" stop-opacity="${a}"/>`).join("")}</linearGradient>
<pattern id="van-dui" width="9" height="7" patternUnits="userSpaceOnUse"><path d="M0 .6H4.2M5 1.5H8.4M1.4 2.4H3.2M4.4 3.1H9M0 3.9H2.6M3.6 4.7H7M.6 5.6H5.4M6.4 6.4H8.8" stroke="#fff" stroke-opacity=".4" stroke-width=".16"/><path d="M1 1.1H3M6 2.2H9M0 3.4H1.6M5 4H8M2 5.1H3.4M0 6.6H4M.9 0V7M3.7 0V7M6.3 0V7" stroke="#000" stroke-opacity=".16" stroke-width=".14"/></pattern>
${Object.entries(xoay).map(([k, g]) => soc(`van-soc-${k}`, g) + xuongCa(`van-xuongca-${k}`, g) + cheo(`van-cheo-${k}`, 45 + g)).join("")}`;

/** CSS cho từng loại vải: thân dùng --van, tay và ve dùng --van-trai, --van-phai... */
export const cssVan = () => ["van", "gam", "nhung", "dui"].map((v) => `.v-${v}{--van:url(#van-${v})}`).join("") +
  ["soc", "xuongca", "cheo"].map((v) => `.v-${v}{--van:url(#van-${v}-thang);${Object.keys(xoay).slice(1).map((k) => `--van-${k}:url(#van-${v}-${k})`).join(";")}}`).join("");
