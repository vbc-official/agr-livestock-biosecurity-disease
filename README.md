# Quy trình an toàn sinh học trang trại chăn nuôi và phòng chống dịch bệnh

> **Nhóm chuyên môn:** Nông nghiệp, OCOP, HTX & ESG Xanh | **Kho độc lập:** `vbc-official/agr-livestock-biosecurity-disease` | **Giấy phép:** MIT

Hướng dẫn thiết lập hệ thống an toàn sinh học (Biosecurity) 3 vòng cho trang trại chăn nuôi lợn, gia cầm, bò sữa, kiểm soát ra vào, sát trùng tiêu độc, tiêm phòng vắc-xin và lập hồ sơ công bố cơ sở an toàn dịch bệnh động vật.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Quy trình an toàn sinh học trang trại chăn nuôi và phòng chống dịch bệnh** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Trang trại chăn nuôi tập trung muốn ngăn ngừa rủi ro dịch bệnh nguy hiểm (Dịch tả lợn châu Phi ASF, Cúm gia cầm, Lở mồm long móng).
- Cơ sở chăn nuôi chuẩn bị hồ sơ đề nghị cấp Giấy chứng nhận Cơ sở an toàn dịch bệnh động vật để phục vụ xuất khẩu hoặc cung ứng cho chuỗi siêu thị.
- Cần chuẩn hóa quy trình cách ly vật nuôi mới nhập, xử lý chất thải chăn nuôi (biogas, đệm lót sinh học) và khoảng cách an toàn theo Luật Chăn nuôi.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `agr-livestock-biosecurity-disease` để thực hiện: Quy trình an toàn sinh học trang trại chăn nuôi và phòng chống dịch bệnh."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Quy trình an toàn sinh học trang trại chăn nuôi và phòng chống dịch bệnh."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Quy trình an toàn sinh học trang trại chăn nuôi và phòng chống dịch bệnh."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Chăn nuôi 2018 và Nghị định 13/2020/NĐ-CP hướng dẫn chi tiết Luật Chăn nuôi (quy định về quy mô, khoảng cách an toàn chăn nuôi).
- Thông tư 23/2019/TT-BNNPTNT và Thông tư 12/2022/TT-BNNPTNT về kê khai hoạt động chăn nuôi và khoảng cách an toàn trong chăn nuôi trang trại.
- Thông tư 24/2022/TT-BNNPTNT quy định về cơ sở an toàn dịch bệnh động vật.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Loại vật nuôi & quy mô trang trại** | Đối tượng nuôi (lợn, gà, vịt, bò...), số lượng đầu con / đơn vị vật nuôi (ĐVN) và phương thức nuôi (kín/lạnh hay hở). |
| **Mặt bằng & vị trí địa lý** | Khoảng cách từ chuồng nuôi đến khu dân cư, trường học, bệnh viện, nguồn nước sinh hoạt và các trang trại khác. |
| **Lịch sử dịch tễ & tiêm phòng** | Lịch tiêm vắc-xin hiện tại, kết quả xét nghiệm huyết thanh/kháng thể (nếu có) và lịch sử dịch bệnh trong khu vực. |
| **Hệ thống xử lý chất thải** | Hầm Biogas, máy ép tách phân, hồ sinh học hoặc đệm lót sinh học và quy trình xử lý xác động vật chết. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Loại vật nuôi & quy mô trang trại": "<Đối tượng nuôi (lợn, gà, vịt, bò...), số lượng đ>",
  "Mặt bằng & vị trí địa lý": "<Khoảng cách từ chuồng nuôi đến khu dân cư, trườn>",
  "Lịch sử dịch tễ & tiêm phòng": "<Lịch tiêm vắc-xin hiện tại, kết quả xét nghiệm h>",
  "Hệ thống xử lý chất thải": "<Hầm Biogas, máy ép tách phân, hồ sinh học hoặc đ>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra điều kiện vị trí và quy mô theo Luật Chăn nuôi
  - Quy đổi tổng đàn sang Đơn vị vật nuôi (ĐVN) để phân loại quy mô trang trại (nhỏ, vừa, lớn) và đối chiếu khoảng cách an toàn tối thiểu theo Thông tư 12/2022/TT-BNNPTNT.
  - Thực hiện kê khai hoạt động chăn nuôi với UBND cấp xã định kỳ và xin Giấy chứng nhận đủ điều kiện chăn nuôi nếu thuộc quy mô trang trại lớn.

### Bước 2: Thiết lập hàng rào an toàn sinh học 3 vòng (Vòng ngoài - Vòng đệm - Chuồng nuôi)
  - Vòng ngoài: Xây dựng tường rào khép kín, cổng sát trùng xe tải, hố vôi bột và khu vực trung chuyển cám/heo ở ranh giới ngoài (xe thương lái tuyệt đối không đi vào khu nuôi).
  - Vòng đệm và Chuồng nuôi: Thiết kế nhà tắm sát trùng bắt buộc cho nhân viên, thay toàn bộ quần áo/ủng riêng của trại, lắp lưới chống chim hoang dã và côn trùng, bẫy chuột định kỳ.

### Bước 3: Quy chuẩn hóa quy trình nhập đàn, cách ly và 'Cùng vào - Cùng ra' (All-in/All-out)
  - Xây dựng chuồng cách ly riêng biệt cách xa khu nuôi chính để theo dõi con giống mới nhập trong tối thiểu 21-30 ngày trước khi nhập đàn.
  - Áp dụng nguyên tắc 'Cùng vào - Cùng ra' theo từng dãy chuồng, thực hiện vệ sinh cơ học, rửa áp lực cao, phun sát trùng 2 lần với 2 nhóm hóa chất khác nhau và để trống chuồng tối thiểu 7-14 ngày.

### Bước 4: Quản lý lịch tiêm phòng vắc-xin, sử dụng kháng sinh và xử lý chất thải
  - Thiết lập lịch tiêm phòng chuẩn theo từng lứa tuổi và thực hiện xét nghiệm giám sát định kỳ (ELISA/PCR) để đánh giá đáp ứng miễn dịch.
  - Kiểm soát chất lượng nước uống, cám ăn (lưu mẫu cám), tuân thủ thời gian ngừng thuốc trước xuất bán và vận hành hố chôn/lò đốt/ủ phân compost an toàn khi có vật nuôi chết.

### Bước 5: Hoàn thiện hồ sơ đề nghị công nhận Cơ sở an toàn dịch bệnh (ATDB)
  - Tổng hợp sơ đồ trại, quy trình an toàn sinh học, nhật ký tiêm phòng, sổ theo dõi dịch bệnh và gửi đơn đăng ký tới Chi cục Chăn nuôi và Thú y.
  - Phối hợp lấy mẫu xét nghiệm giám sát dịch bệnh theo quy định của Thông tư 24/2022/TT-BNNPTNT để được cấp Giấy chứng nhận Cơ sở ATDB.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Quy đổi Đơn vị vật nuôi (ĐVN) theo NĐ 13/2020/NĐ-CP: 1 ĐVN = 500 kg khối lượng vật nuôi sống. Trang trại quy mô lớn >= 300 ĐVN; vừa: 30 - < 300 ĐVN; nhỏ: 10 - < 30 ĐVN.
- Khoảng cách an toàn (Thông tư 12/2022/TT-BNNPTNT): Trang trại quy mô lớn phải cách khu dân cư, trường học, bệnh viện tối thiểu 400m (quy mô vừa tối thiểu 200m-300m tùy đối tượng).
- Thời gian trống chuồng an toàn sinh học: Tối thiểu 7 ngày sau khi sát trùng hoàn tất đối với chuồng nuôi thông thường và 14-21 ngày nếu vừa xảy ra dịch bệnh.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Cho xe tải của thương lái hoặc xe giao cám chạy thẳng vào sát cửa chuồng nuôi, mang theo mầm bệnh từ các trại khác.
- [!] Không có khu cách ly riêng, nhập heo/gà mới về thả ghép trực tiếp vào đàn cũ làm bùng phát dịch bệnh toàn trại.
- [!] Sử dụng hóa chất sát trùng sai nồng độ hoặc phun thẳng lên nền chuồng còn dính đầy phân/chất hữu cơ khiến thuốc mất hoàn toàn tác dụng.

### Checklist đầu ra bắt buộc
- [ ] Bảng tính quy đổi Đơn vị vật nuôi (ĐVN) và kiểm tra khoảng cách an toàn pháp lý
- [ ] Sơ đồ thiết kế an toàn sinh học 3 vòng và quy trình tắm/sát trùng ra vào trại
- [ ] Quy trình vệ sinh sát trùng chuồng trại theo nguyên tắc Cùng vào - Cùng ra
- [ ] Checklist hồ sơ đăng ký Cơ sở an toàn dịch bệnh động vật theo TT 24/2022/TT-BNNPTNT

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/agr-livestock-biosecurity-disease.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\agr-livestock-biosecurity-disease` (Windows) hoặc `~/.gemini/config/plugins/agr-livestock-biosecurity-disease` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/agr-livestock-biosecurity-disease/` vào `.agents/skills/agr-livestock-biosecurity-disease` hoặc `.claude/skills/agr-livestock-biosecurity-disease`.

### Cấu trúc tệp trong Repository
```text
agr-livestock-biosecurity-disease/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/agr-livestock-biosecurity-disease/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
