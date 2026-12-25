// Từng chỗ đo: thứ tự thợ đo, đo ra sao, để làm gì, cỡ mẫu và khoảng số trang chịu nhận.
// manh: chỗ đo nằm trên miếng rập nào. nhin: ma-nơ-canh quay mặt trước hay sau. nhom: số vòng hay số dài, để đoán các số khách chưa biết.
export const SO_DO = {
  ao_dai: [
    { id: "vong_co", ten: "Vòng cổ", manh: "co", nhin: "truoc", nhom: "nho", mau: 32, min: 28, max: 42,
      do: "Vòng thước sát chân cổ, lọt một ngón tay.",
      viSao: "Cổ đứng ôm cả ngày. Chật nửa phân là cấn cằm, rộng một phân là cổ áo hở ra sau gáy." },
    { id: "vong_nguc", ten: "Vòng ngực", manh: "than_sau", nhin: "truoc", nhom: "vong", mau: 84, min: 72, max: 116,
      do: "Qua chỗ nở nhất, thước nằm ngang từ trước ra sau lưng. Khách thở đều, không ưỡn.",
      viSao: "Áo dài chỉ chừa dư 2 phân quanh ngực. Đo lúc nín thở thì mặc vô bung nút." },
    { id: "vong_eo", ten: "Vòng eo", manh: "than_sau", nhin: "truoc", nhom: "vong", mau: 64, min: 54, max: 104,
      do: "Chỗ nhỏ nhất, trên rốn 3 phân. Thợ cột một sợi dây ngang đó trước rồi mới đo.",
      viSao: "Hai số hạ eo đều đo tới sợi dây này. Dây lệch thì ly nằm sai chỗ, áo nhăn ngang bụng." },
    { id: "vong_mong", ten: "Vòng mông", manh: "than_sau", nhin: "truoc", nhom: "vong", mau: 90, min: 78, max: 120,
      do: "Qua chỗ nở nhất, hai chân khép lại.",
      viSao: "Tà xẻ từ trên eo 2 phân rưỡi. Mông thiếu số thì tà bung ra hai bên, không rũ thẳng." },
    { id: "cheo_nguc", ten: "Chéo ngực", manh: "than_truoc", nhin: "truoc", nhom: "nho", mau: 18, min: 15, max: 25,
      do: "Từ hõm cổ kéo chéo xuống đầu ngực.",
      viSao: "Cho biết đầu ngực cao hay thấp. Ly ngực phải chỉ đúng vào đó, lệch 1 phân là thấy cộm." },
    { id: "dang_nguc", ten: "Dang ngực", manh: "than_truoc", nhin: "truoc", nhom: "nho", mau: 18, min: 14, max: 24,
      do: "Từ đầu ngực bên này qua bên kia, thước căng ngang, không ép theo da.",
      viSao: "Hai ly dọc ở thân trước đứng cách nhau theo số này." },
    { id: "ha_eo_truoc", ten: "Hạ eo trước", manh: "than_truoc", nhin: "truoc", nhom: "dai", mau: 40, min: 36, max: 48,
      do: "Từ chân cổ sát vai, qua đầu ngực, xuống tới dây eo.",
      viSao: "Ngực đầy thì số này dài hơn hạ eo sau. Khúc chênh đó, cỡ mẫu là 3 phân, xếp hết vào ly ngực." },
    { id: "ha_eo_sau", ten: "Hạ eo sau", manh: "than_sau", nhin: "sau", nhom: "dai", mau: 37, min: 33, max: 43,
      do: "Từ cục xương nhô sau gáy xuống tới dây eo.",
      viSao: "Lưng thẳng hay lưng tôm nằm ở số này. Dư thì lưng áo dồn một cục ngay trên eo." },
    { id: "dai_ao", ten: "Dài áo", manh: "than_truoc", nhin: "truoc", nhom: "dai", mau: 125, min: 100, max: 142,
      do: "Từ chân cổ sát vai, qua ngực, thả xuống cách đất 20 phân. Khách mang sẵn đôi guốc sẽ đi.",
      viSao: "Đổi qua guốc cao thêm 5 phân thì tà hụt 5 phân. Tới đo nhớ đem guốc theo." },
    { id: "vong_nach", ten: "Vòng nách", manh: "tay", nhin: "truoc", nhom: "nho", mau: 34, min: 30, max: 46,
      do: "Vòng quanh nách, qua đầu vai, tay thả xuôi.",
      viSao: "Tay áo ráp xéo từ cổ xuống nách. Nách chật thì giơ tay là kéo cả thân áo lên." },
    { id: "bap_tay", ten: "Bắp tay", manh: "tay", nhin: "truoc", nhom: "nho", mau: 25, min: 20, max: 40,
      do: "Chỗ to nhất của cánh tay trên, dưới nách chừng 10 phân.",
      viSao: "Tay áo ôm sát, chỉ chừa dư 3 phân. Thiếu số thì chạy xe cầm tay lái thấy bó." },
    { id: "cua_tay", ten: "Cửa tay", manh: "tay", nhin: "truoc", nhom: "nho", mau: 21, min: 18, max: 28,
      do: "Chụm bàn tay lại, đo quanh chỗ to nhất.",
      viSao: "Cửa tay áo dài không có nút. Bàn tay không lọt thì không mặc vô được." },
    { id: "dai_tay", ten: "Dài tay", manh: "tay", nhin: "sau", nhom: "dai", mau: 70, min: 60, max: 80,
      do: "Từ cục xương sau gáy, qua đầu vai, tới mắt cá tay.",
      viSao: "Tay raglan không có đường ráp vai nên phải đo từ gáy. Đo từ vai như áo sơ mi là hụt một khúc." },
    { id: "dai_quan", ten: "Dài quần", manh: "quan", nhin: "truoc", nhom: "dai", mau: 100, min: 86, max: 114,
      do: "Từ dây eo thẳng xuống, cách đất 3 phân. Khách vẫn mang guốc.",
      viSao: "Ống quần phủ mu bàn chân thì tà bay lên vẫn kín. Ngắn là lòi cổ chân lúc bước." },
  ],
  veston: [
    { id: "vong_nguc", ten: "Vòng ngực", manh: "than_truoc", nhin: "truoc", nhom: "vong", mau: 92, min: 78, max: 124,
      do: "Dưới nách, ngang đầu ngực, lọt một ngón tay. Khách thả tay, thở đều.",
      viSao: "Áo chừa dư chừng 13 phân quanh ngực để còn sơ mi bên trong. Ưỡn ngực lúc đo thì áo thành rộng thùng thình." },
    { id: "vong_eo", ten: "Vòng eo", manh: "than_truoc", nhin: "truoc", nhom: "vong", mau: 80, min: 64, max: 122,
      do: "Ngang rốn, không hóp bụng.",
      viSao: "Lấy ngực trừ eo ra độ bóp. Độ bóp chia cho ba chỗ: đường lưng, đường sườn, ly trước." },
    { id: "vong_mong", ten: "Vòng mông", manh: "than_truoc", nhin: "truoc", nhom: "vong", mau: 94, min: 80, max: 124,
      do: "Chỗ nở nhất. Móc hết ví với điện thoại ra trước khi đo.",
      viSao: "Thiếu số thì đường xẻ sau lưng banh ra, người đứng sau thấy liền." },
    { id: "ngang_vai", ten: "Ngang vai", manh: "than_sau", nhin: "sau", nhom: "nho", mau: 44, min: 38, max: 54,
      do: "Từ đầu xương vai bên này qua bên kia, đi vòng qua gáy.",
      viSao: "Vai là chỗ khó sửa nhất. May xong mới thấy rộng thì phải tháo cả hai tay ra ráp lại." },
    { id: "xuoi_vai", ten: "Xuôi vai", manh: "than_sau", nhin: "sau", nhom: "co_dinh", mau: 5, min: 3, max: 8,
      do: "Kê thước ngang chân cổ, đo khoảng hở từ thước xuống đầu vai. Hai bên đo riêng.",
      viSao: "Hay xách nặng một tay thì hai vai lệch nhau. Vai xuôi mà may vai ngang, vạt trước hở thành chữ V." },
    { id: "rong_lung", ten: "Rộng lưng", manh: "than_sau", nhin: "sau", nhom: "nho", mau: 37, min: 32, max: 46,
      do: "Từ nếp nách sau bên này qua bên kia, tay thả xuôi.",
      viSao: "Lưng hẹp thì với tay ra trước bị níu lại. Rộng quá thì đứng yên cũng có hai nếp gấp dọc." },
    { id: "ha_eo", ten: "Hạ eo", manh: "than_sau", nhin: "sau", nhom: "dai", mau: 42, min: 37, max: 48,
      do: "Từ cục xương sau gáy xuống chỗ eo nhỏ nhất.",
      viSao: "Nút trên nằm cao hơn eo 1 phân rưỡi. Sai số này thì nút leo lên ngực hoặc tụt xuống bụng." },
    { id: "dai_ao", ten: "Dài áo", manh: "than_sau", nhin: "sau", nhom: "dai", mau: 72, min: 64, max: 84,
      do: "Từ cục xương sau gáy xuống vừa hết mông.",
      viSao: "Áo vừa che hết mông là đúng cỡ. Người thấp bớt đi 2 phân thì nhìn chân dài hơn." },
    { id: "vong_nach", ten: "Vòng nách", manh: "tay_lon", nhin: "truoc", nhom: "nho", mau: 44, min: 38, max: 56,
      do: "Quanh nách, qua đầu vai, thước để hờ.",
      viSao: "Nách may cao thì giơ tay áo vẫn nằm yên. Nách rộng tưởng dễ chịu, giơ tay lên là kéo cả áo." },
    { id: "bap_tay", ten: "Bắp tay", manh: "tay_lon", nhin: "truoc", nhom: "nho", mau: 32, min: 24, max: 44,
      do: "Chỗ to nhất, tay thả lỏng.",
      viSao: "Áo cộng thêm 9 phân cho lọt tay sơ mi. Thiếu số thì co tay lại là vải căng ngay khuỷu." },
    { id: "co_tay", ten: "Cổ tay", manh: "tay_lon", nhin: "truoc", nhom: "nho", mau: 17, min: 13, max: 22,
      do: "Quanh mắt cá tay. Có đeo đồng hồ thì đo luôn đồng hồ.",
      viSao: "Rập cộng thêm 10 phân, vừa đủ lọt cổ tay sơ mi cài nút." },
    { id: "dai_tay", ten: "Dài tay", manh: "tay_lon", nhin: "truoc", nhom: "dai", mau: 59, min: 50, max: 70,
      do: "Từ đầu xương vai, khuỷu hơi co, tới mắt cá tay.",
      viSao: "Tay áo ngừng ngay mắt cá thì cổ tay sơ mi ló ra chừng 1 phân." },
  ],
};

export const MAC_DINH = Object.fromEntries(Object.entries(SO_DO).map(([mon, ds]) => [mon, Object.fromEntries(ds.map((s) => [s.id, s.mau]))]));

/** Đủ bộ số để vẽ: số khách biết thì giữ y, số chưa biết thì lấy cỡ mẫu nhân theo tỉ lệ người đó. */
export function duSo(mon, biet) {
  const ds = SO_DO[mon];
  const tiLe = (nhom) => {
    const co = ds.filter((s) => s.nhom === nhom && biet[s.id] > 0);
    return co.length ? co.reduce((t, s) => t + biet[s.id] / s.mau, 0) / co.length : 1;
  };
  const vong = tiLe("vong"), dai = tiLe("dai");
  const he = { vong, dai, nho: 1 + (vong - 1) * 0.5, co_dinh: 1 };
  const so = Object.fromEntries(ds.map((s) => [s.id, biet[s.id] > 0 ? biet[s.id] : Math.min(s.max, Math.max(s.min, s.mau * he[s.nhom]))]));
  // Hai số hạ eo của áo dài đi chung: thân trước không thể ngắn hơn thân sau, chênh quá 7 phân thì là đo lộn
  if (mon === "ao_dai") {
    if (!(biet.ha_eo_truoc > 0)) so.ha_eo_truoc = so.ha_eo_sau + 3;
    else if (!(biet.ha_eo_sau > 0)) so.ha_eo_sau = so.ha_eo_truoc - 3;
    so.ha_eo_truoc = Math.min(so.ha_eo_sau + 7, Math.max(so.ha_eo_sau + 0.5, so.ha_eo_truoc));
  }
  return so;
}

/** Đọc số khách gõ: "84", "84,5", "84.5 cm". Trả về { so } hoặc { loi }. */
export function docSo(s, chu) {
  const t = chu.trim().toLowerCase().replace(/\s*(cm|phân)$/, "").replace(",", ".");
  if (!t) return {};
  if (!/^\d+(\.\d+)?$/.test(t)) return { loi: "Gõ số thôi, thí dụ 84 hoặc 84,5." };
  const so = Math.round(+t * 10) / 10;
  if (so < s.min || so > s.max) return { loi: `${s.ten} thường từ ${s.min} tới ${s.max} phân. Bạn coi lại giùm, hoặc để thợ đo.` };
  return { so };
}
export const vietSo = (n) => String(Math.round(n * 10) / 10).replace(".", ",");
