export type Language = "en" | "vi";

type Copy = Record<Language, string>;

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: Copy;
  organization: string;
  summary: Copy;
  brief: Copy;
  contribution: Copy[];
  stack: string[];
  year: string;
  group: "product" | "experience";
  sourceUrl?: string;
  demoUrl?: string;
  featured?: boolean;
  tone?: "fcr" | "itd" | "eigakan";
};

export const projects: Project[] = [
  {
    slug: "quan-dev-journal", number: "04", group: "product", title: "Quan Dev Journal",
    sourceUrl: "https://github.com/micharel09/quan-dev-journal",
    category: { en: "Personal engineering journal", vi: "Nhật ký kỹ thuật cá nhân" },
    organization: "Personal project", year: "2026",
    summary: { en: "Readers could search public articles by keyword or tag, and administrators could write and publish in Markdown.", vi: "Độc giả có thể tìm bài viết công khai theo từ khóa hoặc thẻ. Quản trị viên có thể soạn và xuất bản bài viết bằng Markdown." },
    brief: { en: "Readers needed shared links to keep working after title changes. Authors needed to keep their work if their session expired while they were writing.", vi: "Độc giả cần mở được liên kết đã chia sẻ ngay cả khi bài viết đổi tiêu đề. Tác giả cần giữ được nội dung đang soạn nếu phiên đăng nhập hết hạn." },
    contribution: [
      { en: "Adapted authentication from Brocoders and added JWT and administrator checks in NestJS to restrict publishing to administrators.", vi: "Điều chỉnh cơ chế xác thực từ Brocoders và kiểm tra JWT cùng quyền quản trị trong NestJS để chỉ quản trị viên có thể xuất bản bài." },
      { en: "Adapted Karhdo’s reading layout and built a Next.js Markdown editor based on Conduit. Added keyword search, tag filters and pagination.", vi: "Điều chỉnh bố cục trang đọc từ Karhdo và xây dựng trình soạn thảo Markdown bằng Next.js dựa trên Conduit. Bổ sung tìm kiếm theo từ khóa, lọc theo thẻ và phân trang." },
      { en: "Handled duplicate slug conflicts in PostgreSQL when authors published concurrently. Kept article URLs stable after title edits.", vi: "Xử lý xung đột do trùng slug trong PostgreSQL khi nhiều tác giả xuất bản cùng lúc. Giữ nguyên đường dẫn bài viết khi đổi tiêu đề." },
      { en: "Tested publishing permissions and link stability through the API. Used Playwright to verify that unsaved text stayed in the editor after session expiry.", vi: "Kiểm thử quyền xuất bản và tính ổn định của đường dẫn qua API. Dùng Playwright để xác nhận nội dung chưa lưu vẫn còn trong trình soạn thảo khi phiên đăng nhập hết hạn." },
    ],
    stack: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "TypeORM"],
  },
  {
    slug: "fcr-customer-request-system",
    number: "01",
    group: "experience",
    featured: true,
    title: "FCR — FTI Customer Request System",
    category: { en: "Internal request management", vi: "Hệ thống quản lý yêu cầu nội bộ" },
    organization: "FPT Telecom",
    summary: {
      en: "An internal system for FPT Telecom staff to track customer requests and processing times.",
      vi: "Hệ thống nội bộ giúp nhân viên FPT Telecom theo dõi yêu cầu của khách hàng và thời gian xử lý.",
    },
    brief: {
      en: "Staff needed to see each request’s status and how long it had been in progress. The API had to validate request data and enforce business rules at each stage.",
      vi: "Nhân viên cần biết từng yêu cầu đang ở trạng thái nào và đã được xử lý trong bao lâu. API cần kiểm tra dữ liệu và áp dụng quy tắc nghiệp vụ ở từng bước.",
    },
    contribution: [
      { en: "Helped implement input validation and business rules in ASP.NET Core APIs.", vi: "Tham gia triển khai kiểm tra dữ liệu đầu vào và quy tắc nghiệp vụ trong các API ASP.NET Core." },
      { en: "Built a React interface with TypeScript and Redux Toolkit so staff could track each request’s status and processing time.", vi: "Xây dựng giao diện bằng React, TypeScript và Redux Toolkit để nhân viên theo dõi trạng thái và thời gian xử lý của từng yêu cầu." },
      { en: "Worked with Oracle SQL and Redis to support request processing.", vi: "Sử dụng Oracle SQL và Redis để hỗ trợ xử lý yêu cầu." },
    ],
    stack: ["ASP.NET Core", "React", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Ant Design", "Oracle SQL", "Redis"],
    year: "2025",
    tone: "fcr",
  },
  {
    slug: "vds-ai-cctv-weighbridge",
    number: "02",
    group: "experience",
    featured: true,
    title: "VDS & AI CCTV / Toll Weighbridge",
    category: { en: "Real-time transport systems", vi: "Hệ thống giao thông thời gian thực" },
    organization: "ITD Solutions",
    summary: {
      en: "Real-time traffic alerts from VDS and AI CCTV, plus vehicle weighing at toll stations.",
      vi: "Cảnh báo giao thông theo thời gian thực từ VDS và AI CCTV cùng hệ thống cân xe tại trạm thu phí.",
    },
    brief: {
      en: "Traffic operators needed timely alerts about incidents detected by VDS devices and AI CCTV cameras. Toll station staff also needed to weigh vehicles as part of daily operations.",
      vi: "Nhân viên điều hành giao thông cần nhận cảnh báo ngay khi thiết bị VDS và camera AI CCTV phát hiện sự cố. Tại trạm thu phí, nhân viên cần cân xe trong quá trình vận hành hằng ngày.",
    },
    contribution: [
      { en: "Helped build real-time alerts for incidents and events reported by VDS devices and AI CCTV cameras.", vi: "Tham gia phát triển chức năng cảnh báo theo thời gian thực cho các sự cố và sự kiện do thiết bị VDS và camera AI CCTV ghi nhận." },
      { en: "Contributed to the vehicle weighbridge system for toll stations.", vi: "Tham gia phát triển hệ thống cân xe tại trạm thu phí." },
      { en: "Worked on backend services using C#, ASP.NET Core and SQL Server.", vi: "Phát triển các dịch vụ backend với C#, ASP.NET Core và SQL Server." },
      { en: "Packaged and deployed services with Docker in the project environment.", vi: "Dùng Docker để đóng gói và triển khai các dịch vụ trong môi trường dự án." },
    ],
    stack: ["C#", "ASP.NET Core", "Docker", "Real-time events", "SQL Server"],
    year: "2026",
    tone: "itd",
  },
  {
    slug: "eigakan-movie-sharing-platform",
    number: "03",
    group: "experience",
    featured: true,
    title: "Eigakan — Real-Time Movie Sharing",
    category: { en: "Graduation project", vi: "Đồ án tốt nghiệp" },
    organization: "FPT University",
    sourceUrl: "https://github.com/micharel09/Eigakan-FE",
    summary: {
      en: "A watch party platform where viewers could watch the same scene and talk over video calls.",
      vi: "Nền tảng xem phim chung giúp người xem theo dõi cùng một cảnh phim và trò chuyện qua cuộc gọi video.",
    },
    brief: {
      en: "Everyone in a room needed to stay in sync when the host played or paused a movie, even if playback drifted apart. Publishers needed to upload movies, while advertisers needed to manage their ads.",
      vi: "Khi chủ phòng phát hoặc tạm dừng phim, mọi người cần xem cùng một cảnh, kể cả khi thời điểm phát trên các thiết bị bị lệch. Nhà phát hành cần tải phim lên, còn nhà quảng cáo cần quản lý nội dung quảng cáo của mình.",
    },
    contribution: [
      { en: "Built the React frontend and used SignalR to sync the host’s play and pause commands and correct playback drift across viewers.", vi: "Xây dựng frontend bằng React và dùng SignalR để đồng bộ lệnh phát, tạm dừng của chủ phòng và điều chỉnh độ lệch thời gian phát giữa các thiết bị." },
      { en: "Integrated PeerJS so viewers could join video calls while watching together.", vi: "Tích hợp PeerJS để người xem có thể gọi video trong lúc xem phim cùng nhau." },
      { en: "Implemented publisher uploads and ad management.", vi: "Xây dựng chức năng tải nội dung lên cho nhà phát hành và quản lý quảng cáo." },
      { en: "Integrated AWS S3, BunnyCDN and Cloudinary for media storage and delivery.", vi: "Tích hợp AWS S3, BunnyCDN và Cloudinary để lưu trữ và phân phối nội dung đa phương tiện." },
    ],
    stack: ["ASP.NET Core", "React", "SignalR", "PeerJS", "AWS S3", "BunnyCDN", "Cloudinary"],
    year: "2025",
    tone: "eigakan",
  },
];

const roleLines = {
  en: ["Full-Stack", "Software Engineer"],
  vi: ["Kỹ sư phần mềm", "full-stack"],
} as const;

const role = { en: roleLines.en.join(" "), vi: roleLines.vi.join(" ") };
const overview = {
  en: "I build, test and release web, iOS and Android apps.",
  vi: "Mình phát triển, kiểm thử và phát hành ứng dụng cho web, iOS và Android.",
};

export const copy = {
  nav: { en: ["Home", "Projects", "About", "Contact"], vi: ["Trang chủ", "Dự án", "Giới thiệu", "Liên hệ"] },
  hero: {
    roleLines,
    heading: { en: `Trần Minh Quân — ${role.en}`, vi: `Trần Minh Quân — ${role.vi}` },
    title: { en: "Web and mobile apps.", vi: "Ứng dụng web và di động." },
    body: overview,
  },
  action: {
    work: { en: "View selected work", vi: "Xem dự án nổi bật" },
    cv: { en: "Download CV", vi: "Tải CV" },
    allProjects: { en: "All projects", vi: "Tất cả dự án" },
    caseStudies: { en: "All case studies", vi: "Tất cả case study" },
  },
  section: {
    selected: { en: "Selected work.", vi: "Dự án nổi bật." },
    experience: { en: "Experience", vi: "Kinh nghiệm" },
    about: role,
    contact: { en: "Let’s build something useful.", vi: "Cùng làm ra thứ hữu ích." },
  },
  about: {
    body: {
      en: `${overview.en} At Fly Talent Bridge, I built a chat feature that lets users discuss bookings on the web or in the mobile app.`,
      vi: `${overview.vi} Tại Fly Talent Bridge, mình xây dựng tính năng trò chuyện để người dùng trao đổi về việc đặt lịch trên web hoặc trong ứng dụng di động.`,
    },
  },
  labels: {
    socials: { en: "Socials", vi: "Mạng xã hội" },
    role: { en: "Role", vi: "Vai trò" },
    brief: { en: "The brief", vi: "Bài toán" },
    contribution: { en: "My contribution", vi: "Phần đóng góp" },
    technology: { en: "Technology", vi: "Công nghệ" },
    email: { en: "Email", vi: "Email" },
    github: { en: "GitHub", vi: "GitHub" },
    linkedin: { en: "LinkedIn", vi: "LinkedIn" },
  },
} as const;

export const experience = [
  { period: { en: "Jul 2026 — Present", vi: "07/2026 — Hiện tại" }, title: { en: "IT Staff (Full-Stack Web & Mobile Development)", vi: "Nhân viên IT (Phát triển web và ứng dụng di động full-stack)" }, company: "Fly Talent Bridge" },
  { period: { en: "Mar 2026 — Jun 2026", vi: "03/2026 — 06/2026" }, title: { en: "Software Development Intern", vi: "Thực tập sinh phát triển phần mềm" }, company: "ITD Solutions" },
  { period: { en: "Aug 2025 — Feb 2026", vi: "08/2025 — 02/2026" }, title: { en: "Full-Stack Developer", vi: "Lập trình viên full-stack" }, company: "FPT Telecom" },
  { period: { en: "Nov 2023 — May 2024", vi: "11/2023 — 05/2024" }, title: { en: "Backend Developer Intern", vi: "Thực tập sinh phát triển backend" }, company: "FPT Software" },
  { period: { en: "2021 — 2025", vi: "2021 — 2025" }, title: { en: "Bachelor of Software Engineering", vi: "Cử nhân Kỹ thuật Phần mềm" }, company: "FPT University, HCMC" },
];

export const capabilities = [
  {
    number: "01",
    title: { en: "Backend systems", vi: "Hệ thống backend" },
    body: { en: "Build APIs and recruitment and booking workflows with ASP.NET Core and NestJS, and process background jobs with BullMQ.", vi: "Phát triển API và luồng nghiệp vụ tuyển dụng, đặt lịch với ASP.NET Core và NestJS; xử lý tác vụ nền bằng BullMQ." },
  },
  {
    number: "02",
    title: { en: "Web & mobile", vi: "Web & mobile" },
    body: { en: "Build websites with React and Next.js, and mobile apps with Flutter and React Native. Build and distribute iOS apps through TestFlight and Android apps through Google Play Console.", vi: "Phát triển website với React, Next.js và ứng dụng mobile với Flutter, React Native. Build và phân phối ứng dụng iOS qua TestFlight, Android qua Google Play Console." },
  },
  {
    number: "03",
    title: { en: "Data, real-time & AI", vi: "Dữ liệu, thời gian thực & AI" },
    body: { en: "Handle data and caching with PostgreSQL and Redis, build real-time chat and synchronization with SignalR and Socket.IO, and integrate Gemini and Whisper for AI-assisted scoring and speech recognition.", vi: "Xử lý dữ liệu và cache với PostgreSQL, Redis; xây dựng chat và đồng bộ thời gian thực với SignalR, Socket.IO; tích hợp Gemini và Whisper cho chấm điểm có hỗ trợ AI và nhận dạng giọng nói." },
  },
];

export const skillGroups = [
  { label: { en: "Languages", vi: "Ngôn ngữ" }, items: ["C#", "JavaScript", "TypeScript", "Dart", "Python"] },
  { label: { en: "Backend", vi: "Backend" }, items: ["ASP.NET Core", "NestJS", "FastAPI", "Entity Framework", "TypeORM", "BullMQ"] },
  { label: { en: "Web", vi: "Web" }, items: ["React", "Next.js", "Vite", "Astro", "Tailwind CSS", "Ant Design", "Shadcn"] },
  { label: { en: "Mobile", vi: "Mobile" }, items: ["Flutter", "React Native", "Expo", "Capacitor"] },
  { label: { en: "Data & real-time", vi: "Dữ liệu & thời gian thực" }, items: ["PostgreSQL", "SQL Server", "Oracle", "MongoDB", "Redis", "SignalR", "Socket.IO", "PeerJS", "Google Cloud Storage"] },
  { label: { en: "AI & delivery", vi: "AI & triển khai" }, items: ["Gemini", "Whisper", "Docker", "Railway", "TestFlight", "Google Play Console", "Git", "GitHub", "GitHub Actions", "Playwright", "Figma", "Postman"] },
];

export const certifications = [
  { name: "Certified Ethical Emerging Technologist", date: "Jul 2023" },
  { name: "Web Design for Everybody: Basics of Web Development & Coding", date: "Mar 2023" },
];
