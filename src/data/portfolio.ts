export type Locale = "en" | "vi";

export type ProjectCategory = "all" | "fullstack" | "automation" | "ai";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  year: string;
  role: { en: string; vi: string };
  highlightBadge: string;
  summary: { en: string; vi: string };
  problem: { en: string; vi: string };
  solution: { en: string; vi: string };
  bullets: { en: string[]; vi: string[] };
  stack: string[];
  repoUrl: string;
}

export interface SkillGroup {
  id: string;
  title: { en: string; vi: string };
  subtitle: { en: string; vi: string };
  items: string[];
}

export const profile = {
  name: "Nguyen Minh Huy",
  brand: "huy.dev",
  email: "huynguyenn2809@gmail.com",
  phone: "0335 896 221",
  github: "https://github.com/Huynguyen2809",
  githubHandle: "github.com/Huynguyen2809",
  location: {
    en: "Di An, Binh Duong",
    vi: "Dĩ An, Bình Dương",
  },
  education: {
    school: "Ho Chi Minh City Open University",
    location: { en: "HCMC, Vietnam", vi: "TP. Hồ Chí Minh, Việt Nam" },
    period: {
      en: "2023 — Present",
      vi: "2023 — Hiện tại",
    },
    degree: {
      en: "4th-Year Student, B.Sc. in Information Technology – Software Engineering",
      vi: "Sinh viên năm 4, Cử nhân Công nghệ Thông tin – Kỹ thuật Phần mềm",
    },
  },
  internship: {
    role: {
      en: "Software Engineering Intern",
      vi: "Thực tập sinh Kỹ thuật Phần mềm",
    },
    company: "SaiGon Trade Co., Ltd.",
    location: { en: "HCMC, Vietnam", vi: "TP. Hồ Chí Minh, Việt Nam" },
    period: "2026",
    tags: ["Odoo ORM", "Python", "XML Views", "HubSpot API", "Google Sheets", "CRM Dashboards"],
    bullets: {
      en: [
        "Built custom Odoo ERP modules using Python ORM inheritance and XML views to automate sales and HR workflows.",
        "Wrote Odoo Scheduled Actions to scan and reactivate dormant leads in batches, keeping memory usage stable during large runs.",
        "Built Python API middleware syncing HubSpot and Google Sheets with internal databases, handling deduplication, payload validation, and retry logging.",
        "Created CRM dashboards showing conversion funnels, team KPIs, and revenue by pipeline stage, with role-based access rules per department.",
      ],
      vi: [
        "Phát triển module Odoo ERP tùy chỉnh bằng Python ORM inheritance và XML views để tự động hóa quy trình bán hàng và nhân sự.",
        "Viết Odoo Scheduled Actions quét và kích hoạt lại lead ngủ đông theo batch, giữ mức tiêu thụ bộ nhớ ổn định khi chạy dữ liệu lớn.",
        "Xây dựng Python API middleware đồng bộ HubSpot và Google Sheets với cơ sở dữ liệu nội bộ, xử lý chống trùng lặp, kiểm tra payload và ghi log retry.",
        "Thiết kế dashboard CRM hiển thị phễu chuyển đổi, KPI đội ngũ và doanh thu theo giai đoạn pipeline kèm phân quyền theo phòng ban.",
      ],
    },
  },
};

export const copy = {
  en: {
    nav: {
      overview: "Overview",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      searchPlaceholder: "Commands",
    },
    hero: {
      status: "Open to Software Engineer Fresher",
      titleStart: "Building reliable",
      titleAccent: "backend systems,",
      titleEnd: "ERP automation & modern web apps.",
      subtitle:
        "I’m Nguyen Minh Huy, a 4th-year Software Engineering student at Ho Chi Minh City Open University. I specialize in Python, Spring Boot, Odoo ERP, React/Next.js, and practical automation pipelines.",
      viewProjects: "Explore Projects",
      copyEmail: "Copy Email",
      copied: "Copied!",
      terminalHint: "Try typing `help`, `whoami`, `intern`, `projects`, or press",
    },
    bento: {
      eduLabel: "EDUCATION",
      expLabel: "INTERNSHIP",
      locLabel: "LOCATION & TIME",
      focusLabel: "CORE FOCUS",
      focusItems: ["Backend APIs", "Odoo ERP", "Full-Stack Web", "Workflow Automation"],
    },
    experience: {
      eyebrow: "EXPERIENCE & EDUCATION",
      heading: "Where I’ve contributed & studied.",
      eduHeading: "Academic Background",
    },
    projects: {
      eyebrow: "SELECTED PROJECTS",
      heading: "Engineering solutions for real workflows.",
      filters: {
        all: "All",
        fullstack: "Full-Stack",
        automation: "Automation / Extension",
        ai: "AI / Pipeline",
      } as Record<ProjectCategory, string>,
      readMore: "Case Study",
      modal: {
        problem: "The Problem",
        solution: "Implementation",
        highlights: "Key Deliverables",
        stack: "Tech Stack",
        repo: "View GitHub Profile",
        close: "Close",
      },
    },
    skills: {
      eyebrow: "TECHNICAL ARSENAL",
      heading: "Technologies & tools I work with.",
    },
    contact: {
      eyebrow: "GET IN TOUCH",
      heading: "Ready to join your engineering team.",
      subtext:
        "Currently seeking Software Engineer Fresher opportunities in Backend, Full-Stack, or Odoo/Automation development.",
      emailBtn: "Send Email",
      copyBtn: "Copy Email",
      copiedBtn: "Email Copied",
      footerNote: "Designed & built with Next.js, TypeScript, and Tailwind CSS.",
    },
    cmd: {
      placeholder: "Type a command or search projects, actions...",
      empty: "No matching commands found.",
      groups: {
        navigation: "Navigation",
        projects: "Projects",
        actions: "Quick Actions",
      },
    },
  },
  vi: {
    nav: {
      overview: "Tổng quan",
      experience: "Kinh nghiệm",
      projects: "Dự án",
      skills: "Kỹ năng",
      contact: "Liên hệ",
      searchPlaceholder: "Lệnh nhanh",
    },
    hero: {
      status: "Sẵn sàng cho vị trí Software Engineer Fresher",
      titleStart: "Xây dựng hệ thống",
      titleAccent: "backend bền vững,",
      titleEnd: "tự động hóa ERP & ứng dụng web hiện đại.",
      subtitle:
        "Mình là Nguyễn Minh Huy, sinh viên năm 4 ngành Kỹ thuật Phần mềm tại ĐH Mở TP.HCM. Thế mạnh về Python, Spring Boot, Odoo ERP, React/Next.js và các hệ thống tự động hóa thực tế.",
      viewProjects: "Xem Dự Án",
      copyEmail: "Sao chép Email",
      copied: "Đã sao chép!",
      terminalHint: "Thử gõ `help`, `whoami`, `intern`, `projects` hoặc nhấn",
    },
    bento: {
      eduLabel: "HỌC VẤN",
      expLabel: "THỰC TẬP",
      locLabel: "ĐỊA ĐIỂM & GIỜ ĐỊA PHƯƠNG",
      focusLabel: "TRỌNG TÂM",
      focusItems: ["Backend APIs", "Odoo ERP", "Full-Stack Web", "Tự động hóa quy trình"],
    },
    experience: {
      eyebrow: "KINH NGHIỆM & HỌC VẤN",
      heading: "Quá trình làm việc & học tập.",
      eduHeading: "Nền tảng học vấn",
    },
    projects: {
      eyebrow: "DỰ ÁN TIÊU BIỂU",
      heading: "Giải quyết bài toán vận hành thực tế.",
      filters: {
        all: "Tất cả",
        fullstack: "Full-Stack",
        automation: "Tự động hóa / Ext",
        ai: "AI / Pipeline",
      } as Record<ProjectCategory, string>,
      readMore: "Chi tiết",
      modal: {
        problem: "Bài toán",
        solution: "Giải pháp triển khai",
        highlights: "Điểm nhấn kỹ thuật",
        stack: "Công nghệ sử dụng",
        repo: "Xem GitHub",
        close: "Đóng",
      },
    },
    skills: {
      eyebrow: "KỸ NĂNG CHUYÊN MÔN",
      heading: "Ngôn ngữ, framework & công cụ.",
    },
    contact: {
      eyebrow: "LIÊN HỆ",
      heading: "Sẵn sàng đồng hành cùng đội ngũ kỹ thuật.",
      subtext:
        "Đang tìm kiếm cơ hội Software Engineer Fresher ở mảng Backend, Full-Stack hoặc phát triển hệ thống Odoo/Automation.",
      emailBtn: "Gửi Email",
      copyBtn: "Sao chép Email",
      copiedBtn: "Đã sao chép Email",
      footerNote: "Thiết kế & phát triển bằng Next.js, TypeScript và Tailwind CSS.",
    },
    cmd: {
      placeholder: "Nhập lệnh hoặc tìm kiếm dự án, thao tác...",
      empty: "Không tìm thấy lệnh phù hợp.",
      groups: {
        navigation: "Điều hướng",
        projects: "Dự án",
        actions: "Thao tác nhanh",
      },
    },
  },
};

export const projects: ProjectItem[] = [
  {
    id: "smart-crm-lead-collector",
    index: "01",
    title: "Smart CRM Lead Collector & Automation Tool",
    category: "automation",
    year: "2026",
    role: {
      en: "Extension & Automation Developer",
      vi: "Phát triển Extension & Tự động hóa",
    },
    highlightBadge: "1–2s / lead",
    summary: {
      en: "Chrome extension with Content Scripts parsing business contacts from YellowPages, Facebook, and Zalo straight into CRM REST endpoints.",
      vi: "Chrome Extension dùng Content Scripts trích xuất liên hệ doanh nghiệp từ YellowPages, Facebook, Zalo và đẩy thẳng vào CRM REST endpoints.",
    },
    problem: {
      en: "Manual lead entry across directories and social platforms took too long and caused frequent copy-paste typos.",
      vi: "Việc nhập liệu khách hàng tiềm năng thủ công từ nhiều nền tảng tốn thời gian và dễ sai sót khi sao chép.",
    },
    solution: {
      en: "Built DOM-parsing Content Scripts paired with JSON REST ingestion, authentication state handling, rate limiting, and a live popup delivery monitor.",
      vi: "Phát triển Content Scripts phân tích DOM kết hợp gửi JSON qua REST API, kiểm soát xác thực, rate limiting và popup theo dõi trạng thái gửi.",
    },
    bullets: {
      en: [
        "Built a Chrome extension with Content Scripts to parse business contact details (name, phone, address) from YellowPages, Facebook, and Zalo.",
        "Sent parsed lead data as JSON directly to CRM REST endpoints, cutting manual entry to 1–2 seconds per lead and avoiding copy-paste typos.",
        "Added authentication state handling, request rate limiting, and a popup status panel to track delivery results and stay within API quotas.",
      ],
      vi: [
        "Xây dựng Chrome extension với Content Scripts trích xuất thông tin liên hệ (tên, SĐT, địa chỉ) từ YellowPages, Facebook và Zalo.",
        "Gửi dữ liệu JSON trực tiếp tới CRM REST endpoints, giảm thời gian nhập xuống 1–2 giây/lead và loại bỏ lỗi gõ nhầm.",
        "Bổ sung xử lý trạng thái xác thực, rate limiting và popup status panel theo dõi kết quả gửi & hạn mức API.",
      ],
    },
    stack: ["JavaScript", "Chrome Extension API", "Python", "REST API"],
    repoUrl: "https://github.com/Huynguyen2809",
  },
  {
    id: "student-grade-management",
    index: "02",
    title: "Student Grade Management System",
    category: "fullstack",
    year: "2026",
    role: {
      en: "Full-Stack Developer",
      vi: "Lập trình viên Full-Stack",
    },
    highlightBadge: "JWT + Real-time",
    summary: {
      en: "Full-stack grade management web app featuring role-based dashboards, Spring Boot JWT APIs, MySQL query tuning, and Firebase messaging.",
      vi: "Ứng dụng web quản lý điểm với dashboard phân quyền, Spring Boot JWT APIs, tối ưu truy vấn MySQL và nhắn tin thời gian thực Firebase.",
    },
    problem: {
      en: "Academic grade workflows required strict role-based security, fast concurrent lookups, and reliable backup protection.",
      vi: "Quy trình quản lý điểm đòi hỏi phân quyền chặt chẽ, tốc độ tra cứu đồng thời cao và cơ chế sao lưu dữ liệu an toàn.",
    },
    solution: {
      en: "Engineered Spring Boot REST APIs with JWT & validation, tuned relational MySQL queries, added Firebase Realtime Database chat, and automated backup scripts.",
      vi: "Xây dựng Spring Boot REST APIs với JWT và validation, tối ưu truy vấn MySQL, tích hợp chat thời gian thực Firebase và thiết lập script sao lưu định kỳ.",
    },
    bullets: {
      en: [
        "Built a grade management web app with role-based dashboards, automated grade workflows, and real-time messaging using Firebase Realtime Database.",
        "Wrote Spring Boot REST APIs with JWT authentication and input validation, and tuned SQL queries to keep concurrent lookups fast.",
        "Designed the MySQL relational schema and set up scheduled backup and restore scripts to protect grade data.",
      ],
      vi: [
        "Xây dựng web app quản lý điểm với dashboard phân quyền, quy trình điểm tự động và nhắn tin qua Firebase Realtime Database.",
        "Viết Spring Boot REST APIs với JWT authentication, input validation và tối ưu SQL cho truy vấn đồng thời.",
        "Thiết kế schema MySQL quan hệ và cài đặt script backup/restore định kỳ bảo vệ dữ liệu điểm.",
      ],
    },
    stack: ["Spring Boot", "React", "Tailwind CSS", "MySQL", "Firebase"],
    repoUrl: "https://github.com/Huynguyen2809",
  },
  {
    id: "ocr-document-pipeline",
    index: "03",
    title: "OCR & Document Automation Pipeline",
    category: "ai",
    year: "2025",
    role: {
      en: "ML & Pipeline Developer",
      vi: "Phát triển Pipeline & OCR",
    },
    highlightBadge: "CRNN + Docker",
    summary: {
      en: "Containerized document text extraction pipeline combining a fine-tuned CRNN model, OpenCV preprocessing, and a Streamlit testing UI.",
      vi: "Pipeline trích xuất văn bản từ ảnh tài liệu đóng gói Docker, kết hợp mô hình CRNN tinh chỉnh, tiền xử lý OpenCV và giao diện kiểm thử Streamlit.",
    },
    problem: {
      en: "Raw document images suffered from uneven lighting and noise, hurting OCR accuracy and batch processing stability.",
      vi: "Ảnh tài liệu thô thường bị nhiễu và thiếu sáng làm giảm độ chính xác nhận diện và ảnh hưởng hiệu năng xử lý hàng loạt.",
    },
    solution: {
      en: "Applied OpenCV adaptive thresholding & noise filtering ahead of a fine-tuned CRNN model, containerized with tuned Docker memory and Streamlit diagnostics.",
      vi: "Áp dụng adaptive thresholding và lọc nhiễu bằng OpenCV trước khi chạy CRNN, đóng gói Docker tối ưu bộ nhớ và tích hợp giao diện Streamlit kiểm thử.",
    },
    bullets: {
      en: [
        "Fine-tuned a CRNN model with OpenCV preprocessing (adaptive thresholding and noise filtering) to extract text from document images.",
        "Packaged the pipeline in Docker and tuned runtime memory settings to improve batch throughput.",
        "Built a Streamlit interface to upload test images, check inference latency, and inspect recognition errors.",
      ],
      vi: [
        "Fine-tune mô hình CRNN kết hợp tiền xử lý OpenCV (adaptive thresholding, lọc nhiễu) để trích xuất chữ từ ảnh tài liệu.",
        "Đóng gói pipeline bằng Docker và tinh chỉnh bộ nhớ runtime nhằm cải thiện thông lượng xử lý batch.",
        "Xây dựng giao diện Streamlit để upload ảnh kiểm thử, đo độ trễ suy luận và phân tích lỗi nhận diện.",
      ],
    },
    stack: ["Python", "PyTorch", "OpenCV", "Streamlit", "Docker"],
    repoUrl: "https://github.com/Huynguyen2809",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: { en: "Languages & Backend", vi: "Ngôn ngữ & Backend" },
    subtitle: { en: "APIs, ORM & Auth", vi: "APIs, ORM & Bảo mật" },
    items: [
      "Python",
      "Java (Spring Boot)",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "SQL",
      "RESTful APIs",
      "JWT",
    ],
  },
  {
    id: "frontend",
    title: { en: "Frontend & Frameworks", vi: "Frontend & Frameworks" },
    subtitle: { en: "UI & ERP Views", vi: "Giao diện & ERP Views" },
    items: [
      "ReactJS",
      "Next.js",
      "Tailwind CSS",
      "Odoo Framework/ORM",
      "XML Views",
    ],
  },
  {
    id: "databases",
    title: { en: "Databases & Cloud", vi: "Cơ sở dữ liệu & Cloud" },
    subtitle: { en: "Storage & Infra", vi: "Lưu trữ & Hạ tầng" },
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQL Server",
      "Firebase",
      "AWS (IAM)",
      "Azure Fundamentals",
    ],
  },
  {
    id: "ops",
    title: { en: "Tools, Testing & Ops", vi: "Công cụ, Testing & Ops" },
    subtitle: { en: "DevOps & Automation", vi: "DevOps & Tự động hóa" },
    items: [
      "Git",
      "Docker",
      "Linux",
      "Postman",
      "Pytest",
      "JUnit",
      "Chrome Extension APIs",
      "Cron Jobs",
      "Log Analysis",
    ],
  },
];
