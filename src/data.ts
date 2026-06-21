import { Profile, Experience, Education, SonarMetric, CodeIssue, SalesRecord, AuditSOP } from './types';

export const profileData: Profile = {
  name: "Siti Sarah Diningsih",
  avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400", // Elegant professional headshot placeholder
  headline: "Halal AI Developer & Syariah Fintech Enthusiast | Penyelia Halal IAI Tazkia",
  email: "2310102047.sarahdiningsih@student.tazkia.ac.id",
  phone: "085778442570",
  address: "IAI Tazkia, Bogor, Indonesia",
  linkedinUrl: "https://www.linkedin.com/in/siti-sarah-diningsih-221122m1709",
  appUrl: "https://almazchicken.vercel.app",
  about: "Saya adalah seorang Mahasiswa dan Developer di bidang Teknologi Finansial Syariah serta Audit Halal. Melalui pengembangan ALMAZ CHICKEN OS, saya memadukan kecerdasan buatan (Halal AI) dengan sistem pencatatan keuangan bebas riba, gharar, dan maysir. Memiliki komitmen tinggi terhadap kualitas kode yang diuji dengan standar kualitas industri seperti SonarQube untuk melahirkan solusi berintegritas tinggi."
};

export const experiences: Experience[] = [
  {
    id: "exp1",
    role: "Lead Developer & System Architect",
    organization: "Almaz Chicken OS (Halal AI & Syariah Fintech Ecosystem)",
    period: "2025 - Sekarang",
    description: "Mengembangkan platform otomasi Fiqh terpadu dan sistem point-of-sale (POS) halal untuk usaha kuliner syariah. Mengintegrasikan audit kelayakan bahan baku otomatis bertenaga AI dan pembukuan bagi hasil (syirkah) yang bebas riba, diuji secara ketat mendulang efisiensi tinggi pada ~6,800 baris kode.",
    skills: ["React/Vite", "Node.js", "AI Integration", "Syariah Compliance", "Financial Audit"]
  },
  {
    id: "exp2",
    role: "Auditor & Penyelia Halal Magang",
    organization: "IAI Tazkia Halal Center",
    period: "2025",
    description: "Membantu proses pendampingan sertifikasi halal (Self Declare) bagi UMKM kuliner di wilayah Bogor. Menyusun Standar Operasional Prosedur (SOP) produksi halal dan memastikan kepatuhan rantai pasok dari raw material hingga produk jadi.",
    skills: ["Halal Assurance System (HAS 23000)", "Supply Chain Audit", "SOP Drafting"]
  },
  {
    id: "exp3",
    role: "Duta Fintech Syariah & Akademisi",
    organization: "IAI Tazkia",
    period: "2024 - Sekarang",
    description: "Menyelenggarakan edukasi inklusi keuangan syariah dan literasi sertifikasi halal digital bagi para mahasiswa dan pelaku usaha mikro setempat.",
    skills: ["Syariah Economics", "Public Relations", "Digital Literacy"]
  }
];

export const educations: Education[] = [
  {
    id: "edu1",
    degree: "S1 Akuntansi Syariah / Perbankan Syariah",
    institution: "Institut Agama Islam Tazkia (IAI Tazkia)",
    period: "2022 - Sekarang",
    location: "Bogor, Jawa Barat",
    details: "Aktif dalam penelitian sistem informasi pelaporan keuangan syariah terotomasi & integrasi fatwa DSN-MUI ke dalam algoritma fintech."
  }
];

export const sonarMetrics: SonarMetric[] = [
  {
    label: "Security Issues",
    value: "3 Temuan",
    rawValue: 3,
    status: "critical",
    color: "from-red-500 to-rose-600",
    description: "Kerentanan keamanan kode, termasuk konfigurasi akses sensitif dan potensi paparan token API.",
    subMetrics: [
      { key: "CWE-79 (XSS Vulnerability)", val: "1 Issue" },
      { key: "Hardcoded Credential Guard", val: "2 Issues" }
    ]
  },
  {
    label: "Reliability Issues",
    value: "58 Temuan",
    rawValue: 58,
    status: "warning",
    color: "from-amber-500 to-orange-600",
    description: "Potensi bug logika, pembacaan properti null/undefined pada dynamic DOM, dan penanganan asynchronous yang kurang optimal.",
    subMetrics: [
      { key: "Promise Abort Failure Handler", val: "14 Issues" },
      { key: "Optional Chaining Check", val: "44 Issues" }
    ]
  },
  {
    label: "Maintainability Issues",
    value: "133 Temuan",
    rawValue: 133,
    status: "info",
    color: "from-blue-500 to-indigo-600",
    description: "Kepadatan kode (Code Smells), fungsi yang terlalu panjang, dan redundansi yang meningkatkan kompleksitas pemeliharaan.",
    subMetrics: [
      { key: "Cognitive Complexity limit", val: "28 Issues" },
      { key: "Unused imports & constants", val: "105 Issues" }
    ]
  },
  {
    label: "Duplications",
    value: "0.0%",
    rawValue: 0,
    status: "optimal",
    color: "from-emerald-500 to-teal-600",
    description: "Efisiensi struktur kode yang sangat baik. Tidak ada kode boilerplate atau duplikasi logika di seluruh file.",
    subMetrics: [
      { key: "Duplicated Lines", val: "0 lines" },
      { key: "Duplicated Blocks", val: "0 blocks" }
    ]
  }
];

// Highlighting code craft by showing how Sarah audits & fixes these issues
export const auditedCodeIssues: CodeIssue[] = [
  {
    id: "issue1",
    file: "src/db/sharia-check.ts",
    severity: "high",
    message: "Potential Hardcoded Credentials for Halal Materials API Endpoint Integration",
    category: "security",
    solution: "Memindahkan token API ke variabel lingkungan proses (.env) dan memanggilnya secara dinamis dengan pengecualian fallback aman.",
    snippetBefore: `// ❌ VULNERABLE: Token ditulis langsung (raw)
export async function fetchHalalIngredientsStatus(ingredient: string) {
  const API_KEY = "ALMAZ_SECRET_BPJPH_TOKEN_KEY_99218"; 
  const response = await fetch(\`https://api.bpjph.halal.go.id/check?key=\${API_KEY}&query=\${ingredient}\`);
  return response.json();
}`,
    snippetAfter: `// ✅ SECURE: Menggunakan variabel lingkungan dengan sanitasi
export async function fetchHalalIngredientsStatus(ingredient: string) {
  const apiKey = process.env.BPJPH_API_KEY;
  if (!apiKey) {
    throw new Error("BPJPH_API_KEY is not defined in environment variables");
  }
  
  // Sanitasi input parameter query untuk mencegah penyerangan injeksi
  const sanitizedQuery = encodeURIComponent(ingredient.trim());
  const response = await fetch(\`https://api.bpjph.halal.go.id/check?key=\${apiKey}&query=\${sanitizedQuery}\`);
  return response.json();
}`
  },
  {
    id: "issue2",
    file: "src/components/ProfitCalculator.tsx",
    severity: "medium",
    message: "Reliability - Missing null/undefined dynamic state safety checks causing unexpected crashes during calculations",
    category: "reliability",
    solution: "Menerapkan optional chaining, initial state fallback dan validasi angka syariah yang antipasi pembagian dengan angka nol.",
    snippetBefore: `// ❌ RISKY: Berisiko crash jika transactions kosong atau undefined
export function computeSyirkahReturn(totalRevenue: number, ratioUser: number) {
  const adminFee = totalRevenue * 0.025; // Potensi NaN
  const netProfit = totalRevenue - adminFee;
  return netProfit * (ratioUser / 100); 
}`,
    snippetAfter: `// ✅ RELIABLE: Penanganan aman dengan validasi input komparatif
export function computeSyirkahReturn(totalRevenue = 0, ratioUser = 0) {
  if (totalRevenue < 0 || ratioUser < 0 || ratioUser > 100) {
    return 0; // Guard clause mencegah nilai yang tidak valid atau pembagian negatif
  }
  const adminFee = totalRevenue * 0.025;
  const netProfit = Math.max(0, totalRevenue - adminFee);
  return Number((netProfit * (ratioUser / 100)).toFixed(2));
}`
  },
  {
    id: "issue3",
    file: "src/utils/auditLogger.ts",
    severity: "low",
    message: "Maintainability - Cognitive complexity of audit chain logic too high (> 15)",
    category: "maintainability",
    solution: "Memecah satu fungsi monitoring besar menjadi sub-fungsi terspesialisasi yang modular dan mudah diuji unit test.",
    snippetBefore: `// ❌ REDUNDANT: Logika multi nested check (If-Else Bertingkat) yang padat
export function processFullSystemAudit(log: any) {
  if (log) {
    if (log.type === 'BAHAN_BAKU') {
      if (log.halalStatus === 'PASSED') {
        saveLog(log);
      } else {
        alertAdmin(log);
      }
    } else if (log.type === 'MARGIN_TRANSAKSI') {
      if (log.interestRate === 0) {
        saveLog(log);
      } else {
        rejectRiba(log);
      }
    }
  }
}`,
    snippetAfter: `// ✅ MAINTAINABLE: Mengubah nested if menjadi pemetaan strategis/modular
interface AuditLog {
  type: 'BAHAN_BAKU' | 'MARGIN_TRANSAKSI';
  halalStatus?: string;
  interestRate?: number;
}

const auditHandlers = {
  BAHAN_BAKU: (log: AuditLog) => 
    log.halalStatus === 'PASSED' ? saveLog(log) : alertAdmin(log),
  MARGIN_TRANSAKSI: (log: AuditLog) => 
    log.interestRate === 0 ? saveLog(log) : rejectRiba(log)
};

export function processFullSystemAudit(log?: AuditLog) {
  if (!log) return;
  const handler = auditHandlers[log.type];
  if (handler) {
    handler(log);
  } else {
    console.warn("Audit log type tidak didukung:", log.type);
  }
}

// Mock functions untuk melengkapi kode linting agar bersih
function saveLog(l: any) {}
function alertAdmin(l: any) {}
function rejectRiba(l: any) {}`
  }
];

export const mockSales: SalesRecord[] = [
  { id: "S1", item: "Kilas Balik Almaz Chicken Premium (Combo)", category: "Chicken", price: 42000, qty: 3, time: "15:42 WIB", source: "Online App", halalCertified: true },
  { id: "S2", item: "Paket Sayap Berkah Sambal Ijo", category: "Chicken", price: 28000, qty: 5, time: "15:58 WIB", source: "POS Counter", halalCertified: true },
  { id: "S3", item: "Susu Kurma Segar Syariah", category: "Beverage", price: 15000, qty: 4, time: "16:01 WIB", source: "Online App", halalCertified: true },
  { id: "S4", item: "Crispy skin Almaz No-Lard", category: "Side", price: 18000, qty: 2, time: "16:04 WIB", source: "POS Counter", halalCertified: true }
];

export const mockAuditSOPs: AuditSOP[] = [
  { id: "1", point: "Pemberian pakan ayam bebas unsur bangkai atau darah haram", category: "Bahan Baku", description: "Verifikasi pakan ternak dari vendor mitra Almaz", status: "Terpenuhi" },
  { id: "2", point: "Metode pemotongan wajib manual (Syar'i) dengan menyebut Asma Allah", category: "Proses Produksi", description: "Pengecekan sertifikat juru sembelih halal (Juleha)", status: "Terpenuhi" },
  { id: "3", point: "Keuangan nihil bunga (No-Usury) & tidak mencampurkan dana riba", category: "Transaksi", description: "Penyimpanan margin transaksi pada Bank Syariah Indonesia (BSI)", status: "Terpenuhi" },
  { id: "4", point: "Pemisahan pisau dan wadah produk halal dari dapur non-halal", category: "Penyajian", description: "Memasang panduan label alur khusus di outlet kedua", status: "Perbaikan" },
  { id: "5", point: "Pencatatan akad Syirkah Abdan otomatis saat pesanan masuk", category: "Transaksi", description: "Algoritma pembagian margin keuntungan antara pengelola dan pemodal", status: "Terpenuhi" }
];
