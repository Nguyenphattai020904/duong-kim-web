// Mọi thứ hay sửa của nhà may: số điện thoại, giá, vải, kiểu cổ, ngày làm. Tất cả là giả định.
export const TIEM = {
  ten: "Đường Kim",
  sdt: "0900000329",
  dia_chi: "15 Đường Mẫu, phường An Hội, Bến Tre",
  gio: "8 giờ sáng tới 7 giờ tối, nghỉ Chủ nhật",
  web: "https://duongkim.nguyenphattai.id.vn",
};

// mau: mã màu vải; chi: màu chỉ đi trên vải đó; toi: vải đậm thì chữ trên vải phải trắng
export const MON = {
  ao_dai: {
    ten: "Áo dài",
    cong: { ten: "Công may áo và quần", gia: 420000 },
    ngay: 8, // từ lúc đo tới lúc lấy
    goiVai: "4 mét khổ 90", // 2 lần dài áo cộng lai cho áo, phần còn lại cho quần
    vai: [
      { id: "lua", ten: "Lụa vân", gia: 560000, van: "van", ke: "Mỏng, mát, rũ tà. Vân chìm chỉ thấy khi nghiêng qua nắng.",
        mau: [{ id: "ruou", ten: "đỏ rượu", ma: "#86142c" }, { id: "sen", ten: "hồng cánh sen", ma: "#c94f7c" }, { id: "ngoc", ten: "xanh ngọc", ma: "#2f8f83" }, { id: "trang", ten: "trắng", ma: "#eceef0" }] },
      { id: "gam", ten: "Gấm", gia: 780000, van: "gam", ke: "Dày, đứng dáng, bông nổi. Hợp đám cưới, đám hỏi.",
        mau: [{ id: "son", ten: "đỏ son", ma: "#b4161f" }, { id: "hoang", ten: "vàng hoàng yến", ma: "#dba520" }, { id: "lam", ten: "lam đậm", ma: "#1f3f7a" }] },
      { id: "nhung", ten: "Nhung", gia: 690000, van: "nhung", ke: "Ấm, sâu màu, che ngấn. Mặc máy lạnh hoặc cuối năm.",
        mau: [{ id: "tim", ten: "tím than", ma: "#3a2350" }, { id: "reu", ten: "xanh rêu", ma: "#31492f" }, { id: "nau", ten: "nâu cà phê", ma: "#4e2d21" }] },
      { id: "nha", ten: "Vải bạn đem tới", gia: 0, van: "tron", ke: "Đem đủ 4 mét khổ 90. Vải mới thì ngâm nước, phơi ráo trước cho khỏi rút.",
        mau: [{ id: "nha", ten: "màu vải của bạn", ma: "#8b9298" }] },
    ],
    co: [
      { id: "dung", ten: "Cổ đứng 4 phân", gia: 0, ke: "Kiểu xưa nay. Cổ ngắn hay dài đều mặc được." },
      { id: "cao", ten: "Cổ cao 6 phân", gia: 30000, ke: "Ép hai lớp keo cho đứng. Cổ ngắn thì đừng chọn." },
      { id: "thuyen", ten: "Cổ thuyền", gia: 0, ke: "Khoét ngang, không lá cổ. Mát, đeo kiềng thấy hết." },
      { id: "tim", ten: "Cổ tim", gia: 0, ke: "Khoét nhọn 9 phân, nhìn cổ dài ra." },
    ],
  },
  veston: {
    ten: "Veston",
    cong: { ten: "Công may áo", gia: 1650000 },
    ngay: 14,
    goiVai: "2 mét khổ 150",
    them: { id: "quan", ten: "May luôn quần tây", gia: 550000 },
    vai: [
      { id: "tuytsi", ten: "Tuýt si trơn", gia: 750000, van: "cheo", ke: "Ít nhăn, giặt khô. Đi làm mỗi ngày thì chọn loại này.",
        mau: [{ id: "than", ten: "xám than", ma: "#3b4047" }, { id: "den", ten: "đen", ma: "#1d1f22" }, { id: "tro", ten: "xám tro", ma: "#8a9199" }] },
      { id: "soc", ten: "Len sọc phấn", gia: 950000, van: "soc", ke: "Sọc trắng mảnh, cách nhau 1 phân rưỡi. Người thấp mặc nhìn cao hơn.",
        mau: [{ id: "than", ten: "xám than", ma: "#33383f" }, { id: "tim", ten: "tím than", ma: "#23273f" }, { id: "nau", ten: "nâu đậm", ma: "#443029" }] },
      { id: "xuongca", ten: "Len xương cá", gia: 1250000, van: "xuongca", ke: "Dày tay nhất, đứng phom. Hợp đi Đà Lạt hơn là đứng nắng.",
        mau: [{ id: "tro", ten: "xám tro", ma: "#767d85" }, { id: "nau", ten: "nâu hạt dẻ", ma: "#6d4b36" }] },
      { id: "dui", ten: "Đũi", gia: 680000, van: "dui", ke: "Mát nhất, đổi lại mau nhăn. Chụp hình ngoài trời đẹp.",
        mau: [{ id: "cat", ten: "màu cát", ma: "#c9b79a" }, { id: "troi", ten: "xanh trời nhạt", ma: "#9fb6cc" }, { id: "xanh", ten: "xanh ve chai", ma: "#3f5f52" }] },
      { id: "nha", ten: "Vải bạn đem tới", gia: 0, van: "tron", ke: "Đem đủ 2 mét khổ 150, may quần thì thêm 1 mét 2.",
        mau: [{ id: "nha", ten: "màu vải của bạn", ma: "#8b9298" }] },
    ],
    co: [
      { id: "k", ten: "Ve chữ K", gia: 0, ke: "Có khuyết ngang. Đi làm, đi tiệc đều được." },
      { id: "nhon", ten: "Ve nhọn", gia: 100000, ke: "Mũi ve chĩa lên vai, nhìn ngực rộng ra." },
      { id: "sam", ten: "Ve sam", gia: 200000, ke: "Một đường cong liền, bọc phi bóng. Chú rể hay chọn." },
    ],
  },
};

// Thước dây mỗi phân là một ngày. tu, toi: ngày bắt đầu và xong, ngày 0 là hôm tới đo.
export const LICH = {
  ao_dai: [
    { tu: 0, toi: 1, ten: "Đo và vẽ rập", ke: "Đo chừng 15 phút, coi vải, đặt cọc một nửa." },
    { tu: 1, toi: 3, ten: "Cắt và may thân", ke: "Cắt xong là hết đổi kiểu cổ." },
    { tu: 3, toi: 5, ten: "Ráp tay, lên cổ", ke: "Cổ ép keo để qua một đêm." },
    { tu: 5, toi: 7, ten: "Luôn tà bằng tay", ke: "Mỗi áo chừng 4 mét đường luôn." },
    { tu: 7, toi: 8, ten: "Thử và lấy", ke: "Chật rộng chút đỉnh sửa tại chỗ." },
  ],
  veston: [
    { tu: 0, toi: 2, ten: "Đo và vẽ rập", ke: "Đo chừng 20 phút, chọn vải, đặt cọc một nửa." },
    { tu: 2, toi: 5, ten: "Cắt, lược chỉ", ke: "Khâu tạm bằng chỉ trắng để còn tháo ra được." },
    { tu: 5, toi: 6, ten: "Thử áo lược", ke: "Bạn ghé 20 phút. Thợ ghim phấn ngay trên người." },
    { tu: 6, toi: 12, ten: "Tháo, sửa, may thiệt", ke: "Dựng ngực, ráp tay, làm ve." },
    { tu: 12, toi: 14, ten: "Đơm nút, ủi, lấy", ke: "Lấy áo ở tiệm, mặc thử lần cuối." },
  ],
};

export const HOI = [
  ["Cần gấp có may kịp không?", "Áo dài gấp nhất 3 ngày, veston 7 ngày vì còn phải thử áo lược. Gấp thì cộng 20% tiền công."],
  ["Lỡ lên cân thì sao?", "Đường sườn áo dài chừa 2 phân mỗi bên, nới ra được tới 6 phân cả vòng. Veston nới được chừng 4 phân. Sửa lần đầu trong 3 tháng không tính tiền."],
  ["Lần sau may có phải đo lại không?", "Rập của bạn nhà may giữ 3 năm. Người không đổi thì gọi điện chọn vải là đủ."],
  ["Ở xa không tới được?", "Gửi một cái áo đang mặc vừa. Thợ đo trên áo, may lược rồi gửi cho bạn thử trước khi may thiệt."],
  ["May cho cả nhà trai, nhà gái được không?", "Từ 6 bộ trở lên thợ tới nhà đo. Nên đặt trước đám 5 tuần."],
];
