#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="389"
SKILL_SLUG="agr-livestock-biosecurity-disease"
REPO_URL="https://github.com/vbc-official/agr-livestock-biosecurity-disease.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Loại vật nuôi & quy mô trang trại" "Đối tượng nuôi (lợn, gà, vịt, bò...), số lượng đầu con / đơn vị vật nuôi (ĐVN) và phương thức nuôi (kín/lạnh hay hở)."
  printf '  - %s: %s\n' "Mặt bằng & vị trí địa lý" "Khoảng cách từ chuồng nuôi đến khu dân cư, trường học, bệnh viện, nguồn nước sinh hoạt và các trang trại khác."
  printf '  - %s: %s\n' "Lịch sử dịch tễ & tiêm phòng" "Lịch tiêm vắc-xin hiện tại, kết quả xét nghiệm huyết thanh/kháng thể (nếu có) và lịch sử dịch bệnh trong khu vực."
  printf '  - %s: %s\n' "Hệ thống xử lý chất thải" "Hầm Biogas, máy ép tách phân, hồ sinh học hoặc đệm lót sinh học và quy trình xử lý xác động vật chết."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng tính quy đổi Đơn vị vật nuôi (ĐVN) và kiểm tra khoảng cách an toàn pháp lý"
  printf '%s\n' "2. [ ] Sơ đồ thiết kế an toàn sinh học 3 vòng và quy trình tắm/sát trùng ra vào trại"
  printf '%s\n' "3. [ ] Quy trình vệ sinh sát trùng chuồng trại theo nguyên tắc Cùng vào - Cùng ra"
  printf '%s\n' "4. [ ] Checklist hồ sơ đăng ký Cơ sở an toàn dịch bệnh động vật theo TT 24/2022/TT-BNNPTNT"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Kiểm tra điều kiện vị trí và quy mô theo Luật Chăn nuôi"
  printf '   - %s\n' "Quy đổi tổng đàn sang Đơn vị vật nuôi (ĐVN) để phân loại quy mô trang trại (nhỏ, vừa, lớn) và đối chiếu khoảng cách an toàn tối thiểu theo Thông tư 12/2022/TT-BNNPTNT."
  printf '   - %s\n' "Thực hiện kê khai hoạt động chăn nuôi với UBND cấp xã định kỳ và xin Giấy chứng nhận đủ điều kiện chăn nuôi nếu thuộc quy mô trang trại lớn."
  printf '%s\n' "2. Thiết lập hàng rào an toàn sinh học 3 vòng (Vòng ngoài - Vòng đệm - Chuồng nuôi)"
  printf '   - %s\n' "Vòng ngoài: Xây dựng tường rào khép kín, cổng sát trùng xe tải, hố vôi bột và khu vực trung chuyển cám/heo ở ranh giới ngoài (xe thương lái tuyệt đối không đi vào khu nuôi)."
  printf '   - %s\n' "Vòng đệm và Chuồng nuôi: Thiết kế nhà tắm sát trùng bắt buộc cho nhân viên, thay toàn bộ quần áo/ủng riêng của trại, lắp lưới chống chim hoang dã và côn trùng, bẫy chuột định kỳ."
  printf '%s\n' "3. Quy chuẩn hóa quy trình nhập đàn, cách ly và 'Cùng vào - Cùng ra' (All-in/All-out)"
  printf '   - %s\n' "Xây dựng chuồng cách ly riêng biệt cách xa khu nuôi chính để theo dõi con giống mới nhập trong tối thiểu 21-30 ngày trước khi nhập đàn."
  printf '   - %s\n' "Áp dụng nguyên tắc 'Cùng vào - Cùng ra' theo từng dãy chuồng, thực hiện vệ sinh cơ học, rửa áp lực cao, phun sát trùng 2 lần với 2 nhóm hóa chất khác nhau và để trống chuồng tối thiểu 7-14 ngày."
  printf '%s\n' "4. Quản lý lịch tiêm phòng vắc-xin, sử dụng kháng sinh và xử lý chất thải"
  printf '   - %s\n' "Thiết lập lịch tiêm phòng chuẩn theo từng lứa tuổi và thực hiện xét nghiệm giám sát định kỳ (ELISA/PCR) để đánh giá đáp ứng miễn dịch."
  printf '   - %s\n' "Kiểm soát chất lượng nước uống, cám ăn (lưu mẫu cám), tuân thủ thời gian ngừng thuốc trước xuất bán và vận hành hố chôn/lò đốt/ủ phân compost an toàn khi có vật nuôi chết."
  printf '%s\n' "5. Hoàn thiện hồ sơ đề nghị công nhận Cơ sở an toàn dịch bệnh (ATDB)"
  printf '   - %s\n' "Tổng hợp sơ đồ trại, quy trình an toàn sinh học, nhật ký tiêm phòng, sổ theo dõi dịch bệnh và gửi đơn đăng ký tới Chi cục Chăn nuôi và Thú y."
  printf '   - %s\n' "Phối hợp lấy mẫu xét nghiệm giám sát dịch bệnh theo quy định của Thông tư 24/2022/TT-BNNPTNT để được cấp Giấy chứng nhận Cơ sở ATDB."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Quy đổi Đơn vị vật nuôi (ĐVN) theo NĐ 13/2020/NĐ-CP: 1 ĐVN = 500 kg khối lượng vật nuôi sống. Trang trại quy mô lớn >= 300 ĐVN; vừa: 30 - < 300 ĐVN; nhỏ: 10 - < 30 ĐVN."
  printf '  * %s\n' "Khoảng cách an toàn (Thông tư 12/2022/TT-BNNPTNT): Trang trại quy mô lớn phải cách khu dân cư, trường học, bệnh viện tối thiểu 400m (quy mô vừa tối thiểu 200m-300m tùy đối tượng)."
  printf '  * %s\n' "Thời gian trống chuồng an toàn sinh học: Tối thiểu 7 ngày sau khi sát trùng hoàn tất đối với chuồng nuôi thông thường và 14-21 ngày nếu vừa xảy ra dịch bệnh."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
