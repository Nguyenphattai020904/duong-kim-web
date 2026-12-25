// Đồ nghề vẽ rập: đường cong qua các điểm (kiểu thước cong của thợ), đo dài, chừa đường may.
// Đơn vị là cm. Trục y đi xuống. Đường cong là mảng điểm Bézier: [p0, c1, c2, p1, c1, c2, p2, ...]

const tru = (a, b) => [a[0] - b[0], a[1] - b[1]];
const goc = (v) => Math.atan2(v[1], v[0]);
const dai2 = (v) => Math.hypot(v[0], v[1]);
export const nhip = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const quay = (g) => Math.atan2(Math.sin(g), Math.cos(g));

/** Đoạn thẳng, viết theo dạng Bézier cho đồng bộ. */
export const thang = (...ds) => ds.slice(1).reduce((ra, p, i) => [...ra, nhip(ds[i], p, 1 / 3), nhip(ds[i], p, 2 / 3), p], [ds[0]]);

const rho = (a, b) => (2 + Math.SQRT2 * (Math.sin(a) - Math.sin(b) / 16) * (Math.sin(b) - Math.sin(a) / 16) * (Math.cos(a) - Math.cos(b))) / (1 + ((Math.sqrt(5) - 1) / 2) * Math.cos(a) + ((3 - Math.sqrt(5)) / 2) * Math.cos(b)) / 3;

/**
 * Đường cong trơn qua mọi điểm theo cách của Hobby. dau, cuoi là hướng ở hai đầu (độ, 0 là sang phải, 90 là đi xuống);
 * bỏ trống thì để cong tự nhiên.
 */
export function cong(ds, dau, cuoi) {
  const n = ds.length - 1;
  if (n === 1 && dau === undefined && cuoi === undefined) return thang(...ds);
  const d = [], h = [];
  for (let i = 0; i < n; i++) (d[i] = dai2(tru(ds[i + 1], ds[i]))), (h[i] = goc(tru(ds[i + 1], ds[i])));
  const psi = [0];
  for (let i = 1; i < n; i++) psi[i] = quay(h[i] - h[i - 1]);
  psi[n] = 0;
  // Hệ ba đường chéo cho góc rời điểm
  const A = [], B = [], C = [], D = [];
  if (dau === undefined) (A[0] = 0), (B[0] = 1), (C[0] = 1), (D[0] = -(psi[1] ?? 0));
  else (A[0] = 0), (B[0] = 1), (C[0] = 0), (D[0] = quay((dau * Math.PI) / 180 - h[0]));
  for (let i = 1; i < n; i++) {
    A[i] = 1 / d[i - 1];
    B[i] = 2 / d[i - 1] + 2 / d[i];
    C[i] = 1 / d[i];
    D[i] = -(2 * psi[i]) / d[i - 1] - (psi[i + 1] ?? 0) / d[i];
  }
  if (cuoi === undefined) (A[n] = 1), (B[n] = 1), (C[n] = 0), (D[n] = 0);
  else (A[n] = 0), (B[n] = 1), (C[n] = 0), (D[n] = quay((cuoi * Math.PI) / 180 - h[n - 1]));
  for (let i = 1; i <= n; i++) {
    const m = A[i] / B[i - 1];
    B[i] -= m * C[i - 1];
    D[i] -= m * D[i - 1];
  }
  const th = [];
  th[n] = D[n] / B[n];
  for (let i = n - 1; i >= 0; i--) th[i] = (D[i] - C[i] * th[i + 1]) / B[i];
  const ra = [ds[0]];
  for (let i = 0; i < n; i++) {
    const a = th[i], b = i === n - 1 ? -th[n] : -psi[i + 1] - th[i + 1];
    const u = h[i] + a, v = h[i] - b;
    const r = Math.abs(rho(a, b) * d[i]), s = Math.abs(rho(b, a) * d[i]);
    ra.push([ds[i][0] + Math.cos(u) * r, ds[i][1] + Math.sin(u) * r], [ds[i + 1][0] - Math.cos(v) * s, ds[i + 1][1] - Math.sin(v) * s], ds[i + 1]);
  }
  return ra;
}

export const noi = (...ds) => ds.reduce((ra, d) => (ra.length ? [...ra, ...d.slice(1)] : [...d]), []);
export const nguoc = (d) => [...d].reverse();
export const lat = (d) => d.map(([x, y]) => [-x, y]);
export const doi = (d, dx, dy = 0) => d.map(([x, y]) => [x + dx, y + dy]);

/** Chia đường cong thành các điểm sát nhau. */
export function diem(d, moi = 14) {
  const ra = [d[0]];
  for (let i = 0; i + 3 < d.length; i += 3) {
    const [a, b, c, e] = d.slice(i, i + 4);
    for (let k = 1; k <= moi; k++) {
      const t = k / moi, u = 1 - t;
      ra.push([0, 1].map((j) => u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * e[j]));
    }
  }
  return ra;
}
export const doDai = (d) => diem(d, 40).reduce((s, p, i, a) => (i ? s + dai2(tru(p, a[i - 1])) : 0), 0);

/** Điểm nằm cách đầu đường một khoảng s cm, kèm hướng đi. */
export function tai(d, s) {
  const ds = diem(d, 40);
  for (let i = 1; i < ds.length; i++) {
    const b = dai2(tru(ds[i], ds[i - 1]));
    if (s <= b || i === ds.length - 1) return { p: nhip(ds[i - 1], ds[i], b ? s / b : 0), h: goc(tru(ds[i], ds[i - 1])) };
    s -= b;
  }
}

const so = (n) => +n.toFixed(2);
export const path = (d, tiep = false) => {
  let s = `${tiep ? "L" : "M"}${so(d[0][0])} ${so(d[0][1])}`;
  for (let i = 1; i < d.length; i += 3) s += `C${d.slice(i, i + 3).flat().map(so).join(" ")}`;
  return s;
};
export const net = (ds, kin = false) => "M" + ds.map((p) => p.map(so).join(" ")).join("L") + (kin ? "Z" : "");
export const vong = (canh) => canh.map((c, i) => path(c.d, i > 0)).join("") + "Z";

/** Đường cắt: đẩy từng cạnh ra ngoài đúng số phân chừa của cạnh đó, rồi cho hai cạnh kề gặp nhau ở góc. */
export function chua(tatCa) {
  const canh = tatCa.filter((c) => c.cat !== null); // cat: null là cạnh đã gộp vào đường cắt của cạnh trước
  const ds = canh.map((c) => diem(c.cat ?? c.d));
  const kin = ds.flat();
  const dien = kin.reduce((s, [x, y], i) => { const [a, b] = kin[(i + 1) % kin.length]; return s + x * b - a * y; }, 0);
  const phia = dien > 0 ? 1 : -1; // chiều đi của viền
  const ra = ds.map((p, i) => {
    const w = canh[i].chua ?? 1;
    return p.map((q, k) => {
      const v = tru(p[Math.min(k + 1, p.length - 1)], p[Math.max(k - 1, 0)]);
      const l = dai2(v) || 1;
      return [q[0] + (phia * v[1] * w) / l, q[1] - (phia * v[0] * w) / l];
    });
  });
  const gap = (a, b, c, e) => {
    const r = tru(b, a), s = tru(e, c), m = r[0] * s[1] - r[1] * s[0];
    if (Math.abs(m) < 0.02 * dai2(r) * dai2(s)) return null;
    const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / m;
    return [a[0] + r[0] * t, a[1] + r[1] * t];
  };
  const goc = ra.map((p, i) => {
    const sau = ra[(i + 1) % ra.length];
    const g = gap(p.at(-2), p.at(-1), sau[0], sau[1]);
    const xa = Math.max(canh[i].chua ?? 1, canh[(i + 1) % canh.length].chua ?? 1) * 2.6;
    return g && dai2(tru(g, ds[i].at(-1))) <= xa ? g : null;
  });
  return ra.flatMap((p, i) => {
    const truoc = goc[(i + ra.length - 1) % ra.length], sau = goc[i];
    return [...p.slice(truoc ? 1 : 0, sau ? -1 : undefined), ...(sau ? [sau] : [])];
  });
}

/** Tìm x trong [a, b] để f(x) = 0, f tăng hoặc giảm đều. */
export function do0(f, a, b) {
  const dau = Math.sign(f(a));
  for (let i = 0; i < 40; i++) {
    const m = (a + b) / 2;
    if (Math.sign(f(m)) === dau) a = m;
    else b = m;
  }
  return (a + b) / 2;
}
export const khung = (ds) => ds.reduce(([a, b, c, d], [x, y]) => [Math.min(a, x), Math.min(b, y), Math.max(c, x), Math.max(d, y)], [Infinity, Infinity, -Infinity, -Infinity]);
