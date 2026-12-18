import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "389",
  "slug": "agr-livestock-biosecurity-disease",
  "title": "Quy trình an toàn sinh học trang trại chăn nuôi và phòng chống dịch bệnh",
  "description": "Hướng dẫn thiết lập hệ thống an toàn sinh học (Biosecurity) 3 vòng cho trang trại chăn nuôi lợn, gia cầm, bò sữa, kiểm soát ra vào, sát trùng tiêu độc, tiêm phòng vắc-xin và lập hồ sơ công bố cơ sở an toàn dịch bệnh động vật.",
  "category": "Nông nghiệp, OCOP, HTX & ESG Xanh",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Loại vật nuôi & quy mô trang trại",
      "detail": "Đối tượng nuôi (lợn, gà, vịt, bò...), số lượng đầu con / đơn vị vật nuôi (ĐVN) và phương thức nuôi (kín/lạnh hay hở)."
    },
    {
      "field": "Mặt bằng & vị trí địa lý",
      "detail": "Khoảng cách từ chuồng nuôi đến khu dân cư, trường học, bệnh viện, nguồn nước sinh hoạt và các trang trại khác."
    },
    {
      "field": "Lịch sử dịch tễ & tiêm phòng",
      "detail": "Lịch tiêm vắc-xin hiện tại, kết quả xét nghiệm huyết thanh/kháng thể (nếu có) và lịch sử dịch bệnh trong khu vực."
    },
    {
      "field": "Hệ thống xử lý chất thải",
      "detail": "Hầm Biogas, máy ép tách phân, hồ sinh học hoặc đệm lót sinh học và quy trình xử lý xác động vật chết."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra điều kiện vị trí và quy mô theo Luật Chăn nuôi",
      "actions": [
        "Quy đổi tổng đàn sang Đơn vị vật nuôi (ĐVN) để phân loại quy mô trang trại (nhỏ, vừa, lớn) và đối chiếu khoảng cách an toàn tối thiểu theo Thông tư 12/2022/TT-BNNPTNT.",
        "Thực hiện kê khai hoạt động chăn nuôi với UBND cấp xã định kỳ và xin Giấy chứng nhận đủ điều kiện chăn nuôi nếu thuộc quy mô trang trại lớn."
      ]
    },
    {
      "stepTitle": "Thiết lập hàng rào an toàn sinh học 3 vòng (Vòng ngoài - Vòng đệm - Chuồng nuôi)",
      "actions": [
        "Vòng ngoài: Xây dựng tường rào khép kín, cổng sát trùng xe tải, hố vôi bột và khu vực trung chuyển cám/heo ở ranh giới ngoài (xe thương lái tuyệt đối không đi vào khu nuôi).",
        "Vòng đệm và Chuồng nuôi: Thiết kế nhà tắm sát trùng bắt buộc cho nhân viên, thay toàn bộ quần áo/ủng riêng của trại, lắp lưới chống chim hoang dã và côn trùng, bẫy chuột định kỳ."
      ]
    },
    {
      "stepTitle": "Quy chuẩn hóa quy trình nhập đàn, cách ly và 'Cùng vào - Cùng ra' (All-in/All-out)",
      "actions": [
        "Xây dựng chuồng cách ly riêng biệt cách xa khu nuôi chính để theo dõi con giống mới nhập trong tối thiểu 21-30 ngày trước khi nhập đàn.",
        "Áp dụng nguyên tắc 'Cùng vào - Cùng ra' theo từng dãy chuồng, thực hiện vệ sinh cơ học, rửa áp lực cao, phun sát trùng 2 lần với 2 nhóm hóa chất khác nhau và để trống chuồng tối thiểu 7-14 ngày."
      ]
    },
    {
      "stepTitle": "Quản lý lịch tiêm phòng vắc-xin, sử dụng kháng sinh và xử lý chất thải",
      "actions": [
        "Thiết lập lịch tiêm phòng chuẩn theo từng lứa tuổi và thực hiện xét nghiệm giám sát định kỳ (ELISA/PCR) để đánh giá đáp ứng miễn dịch.",
        "Kiểm soát chất lượng nước uống, cám ăn (lưu mẫu cám), tuân thủ thời gian ngừng thuốc trước xuất bán và vận hành hố chôn/lò đốt/ủ phân compost an toàn khi có vật nuôi chết."
      ]
    },
    {
      "stepTitle": "Hoàn thiện hồ sơ đề nghị công nhận Cơ sở an toàn dịch bệnh (ATDB)",
      "actions": [
        "Tổng hợp sơ đồ trại, quy trình an toàn sinh học, nhật ký tiêm phòng, sổ theo dõi dịch bệnh và gửi đơn đăng ký tới Chi cục Chăn nuôi và Thú y.",
        "Phối hợp lấy mẫu xét nghiệm giám sát dịch bệnh theo quy định của Thông tư 24/2022/TT-BNNPTNT để được cấp Giấy chứng nhận Cơ sở ATDB."
      ]
    }
  ],
  "rules": [
    "Quy đổi Đơn vị vật nuôi (ĐVN) theo NĐ 13/2020/NĐ-CP: 1 ĐVN = 500 kg khối lượng vật nuôi sống. Trang trại quy mô lớn >= 300 ĐVN; vừa: 30 - < 300 ĐVN; nhỏ: 10 - < 30 ĐVN.",
    "Khoảng cách an toàn (Thông tư 12/2022/TT-BNNPTNT): Trang trại quy mô lớn phải cách khu dân cư, trường học, bệnh viện tối thiểu 400m (quy mô vừa tối thiểu 200m-300m tùy đối tượng).",
    "Thời gian trống chuồng an toàn sinh học: Tối thiểu 7 ngày sau khi sát trùng hoàn tất đối với chuồng nuôi thông thường và 14-21 ngày nếu vừa xảy ra dịch bệnh."
  ],
  "pitfalls": [
    "Cho xe tải của thương lái hoặc xe giao cám chạy thẳng vào sát cửa chuồng nuôi, mang theo mầm bệnh từ các trại khác.",
    "Không có khu cách ly riêng, nhập heo/gà mới về thả ghép trực tiếp vào đàn cũ làm bùng phát dịch bệnh toàn trại.",
    "Sử dụng hóa chất sát trùng sai nồng độ hoặc phun thẳng lên nền chuồng còn dính đầy phân/chất hữu cơ khiến thuốc mất hoàn toàn tác dụng."
  ],
  "checklist": [
    "Bảng tính quy đổi Đơn vị vật nuôi (ĐVN) và kiểm tra khoảng cách an toàn pháp lý",
    "Sơ đồ thiết kế an toàn sinh học 3 vòng và quy trình tắm/sát trùng ra vào trại",
    "Quy trình vệ sinh sát trùng chuồng trại theo nguyên tắc Cùng vào - Cùng ra",
    "Checklist hồ sơ đăng ký Cơ sở an toàn dịch bệnh động vật theo TT 24/2022/TT-BNNPTNT"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
