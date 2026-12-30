# Đường Kim, nhà may áo dài và veston

**Xem demo: https://duongkim.nguyenphattai.id.vn**

[![Đường Kim, nhà may áo dài và veston](public/chia-se.jpg)](https://duongkim.nguyenphattai.id.vn)

Đường chỉ khâu các phần của trang theo tay cuộn, ghi số đo thì bản rập vẽ lại theo.

- **Công nghệ:** Astro, CSS thuần, JavaScript, SVG, Cloudflare Workers
- **Người làm:** Nguyễn Phát Tài, https://nguyenphattai.id.vn
- **Bản mẫu:** thương hiệu, giá và thông tin cửa hàng là giả định, không bán hàng thật
- **Bản quyền:** mã để xem và tham khảo. Muốn dùng lại thì hỏi tôi trước. Phông, ảnh, mẫu 3D của người khác theo giấy phép riêng của họ

**Dùng agent (Claude Code, Codex…) để sửa web này:** mở thư mục này rồi giao việc. Claude Code tự đọc `CLAUDE.md`; agent khác thì bảo nó "đọc README.md và AGENTS.md rồi làm".

---

Landing page mẫu cho một nhà may áo dài và veston giả định ở Bến Tre. Trang tĩnh, Astro, không thư viện nào khác.

Điểm nhấn: một đường chỉ chạy theo tay cuộn, khâu các phần của trang lại và đi đúng theo đường ráp trên hai bộ rập. Chạm vào từng chấm số trên rập thì biết thợ đo chỗ đó ra sao, để làm gì. Ghi số của mình vào thì rập vẽ lại theo số đó. Số đo, vải, kiểu cổ và ngày hẹn đi hết vào tin nhắn.

## Chạy

```
npm install
npm run dev        # xem thử, có sửa là thấy
npm run build      # ra thư mục dist
npm run kiem       # thử rập rồi thử trang, cần build trước
node kiem/ve-chia-se.mjs   # vẽ lại hình chia sẻ, xong build lại
node ve/chup.mjs <thư mục> 1440,390 off   # chụp cả trang để xem bằng mắt
node ve/xem-rap.mjs <thư mục> ao-dai 8    # chụp rập phóng to, 8 px mỗi cm
```

Cần Google Chrome cài sẵn trên máy. `npm run kiem` chạy hết các bài kiểm.

## Thiết kế theo ý nào

- **Khách của trang:** người sắp may áo cưới, áo lễ, chưa biết thợ đo những gì và phải tới trước bao lâu.
- **Điểm nhấn:** đường chỉ chạy theo tay cuộn, khâu các phần của trang và đi đúng đường ráp trên rập áo dài, veston; ghi số đo vào thì rập vẽ lại.
- **Nhìn:** tiệm may xưa: xám xanh của nỉ, đỏ rượu của lụa, cân đối hai bên, bảng tên khâu bằng chỉ đỏ. Chữ Noto Serif Display và Alegreya Sans.
- **Giữ nguyên khi sửa:** cổ điển là cân đối và đường viền có nghề, không phải ngả vàng giấy cũ. Rập phải đúng kiểu áo thật.

## Sửa ở đâu

| Muốn sửa | Tệp |
| --- | --- |
| Số điện thoại, địa chỉ, giá, vải, màu, kiểu cổ, lịch may, câu hỏi | `src/tiem.mjs` |
| Chữ từng chỗ đo, cỡ mẫu, khoảng số chịu nhận | `src/so-do.mjs` |
| Câu chữ tin nhắn hẹn, cách tính ngày lấy áo | `src/tin-nhan.mjs` |
| Chữ màn đầu và hai phần rập | `src/pages/index.astro` |
| Màu nền, chữ, khoảng cách | `src/styles.css` |
| Rập | `src/rap/ao-dai.mjs`, `src/rap/veston.mjs` |
| Đường chỉ đi đâu, kim chạy nhanh chậm | `src/chi.js` |
| Hình áo, hoa văn vải | `src/ve/ao.mjs`, `src/ve/van.mjs` |

Trang có CSP chặt nên không dùng được thuộc tính `style` trong HTML. Mấy con số như bề ngang miếng rập, vị trí chấm, màu vải nằm ở `/ban-ve.css`, do `src/pages/ban-ve.css.js` tính ra lúc build.

## Rập lấy từ đâu

Rập vẽ bằng công thức từ số đo, đơn vị cm. Đã đọc:

Áo dài tay raglan
- Giáo trình Thiết kế trang phục IV, Trường Đại học Sư phạm Kỹ thuật TP.HCM, Huỳnh Thị Kim Phiến, 2008: https://www.slideshare.net/slideshow/thit-k-tran-phc-4-thit-k-trang-phc-truyn-thng-vit-nam-o-di/55705808 (quần, cách đo; phần thân áo raglan chỉ đọc được bản tóm tắt)
- Học cắt may áo dài tay raglan: https://www.diendanmay.com/2022/01/hoc-cat-may-ao-khoac-va-ao-dai-tay_5.html (công thức; mới đọc phần chữ, chưa xem được hình trên trang)
- Toán Trần, cách đo và thiết kế áo dài: https://thietkerap.com.vn/cach-do-ao-dai-nu/, https://thietkerap.com.vn/thiet-ke-ao-dai-tay-raglan-than-truoc/, https://thietkerap.com.vn/thiet-ke-tay-ao-dai-raglan/
- Phùng Thị Bích Dung, áo dài raglan 1960, Tạp chí Khoa học Giáo dục Kỹ thuật số 66, 10/2021: https://doi.org/10.54644/jte.66.2021.1071 (có hình rập; xẻ tà trên eo 2 tới 3 cm)
- Nguyễn Mậu Tùng và cộng sự, Tạp chí Đại học Công nghiệp TP.HCM (vạt con, cổ, chừa đường may): https://jst.iuh.edu.vn/index.php/jst-iuh/article/download/4831/756/14084

Veston
- The Popular Gentleman System, trang 36, 37, 44, 45 (áo sack coat và tay hai mang): https://www.cuttersguide.com/pdf/Pattern-Guides-Male/popular_gentleman_system.pdf
- Đầu tay dài hơn vòng nách cho đủ độ rút: https://minervapatterns.com/blog/drafting-a-two-piece-tailored-sleeve
- Cách đo ngực, vai: https://www.nathantailors.com/guides/how-to-measure-chest, https://shopee.vn/blog/size-ao-vest-nam

Chỗ tự chỉnh thêm thì có ghi trong mã: vai càng xuôi nách càng hạ thấp, độ bóp eo veston chia cho lưng, sườn, ly trước, khúc chênh hạ eo xếp vào ly ngực. **Chưa có thợ may nào xem lại và chưa cắt thử bằng vải**, nên đây là hình minh họa đúng cách dựng rập chứ chưa phải rập để đem may.

## Giả định

Tên tiệm, địa chỉ, số điện thoại, giá, ngày làm, điều kiện sửa áo đều là dữ liệu mẫu. Nút gửi Zalo không gửi đi đâu, chỉ hiện lời nói rõ là bản mẫu.

## Phông

Noto Serif Display, Alegreya Sans, Style Script (chỉ lấy nét vẽ tên tiệm, nằm ở `src/ve/ten.mjs`). Cả ba theo giấy phép OFL, để cạnh phông trong `src/fonts`.

## Đưa lên mạng

Đang chạy ở `duongkim.nguyenphattai.id.vn`, cấu hình trong `wrangler.jsonc`. Trang đang có `noindex`.
