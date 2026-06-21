export interface Profile {
  name: string;
  avatar: string;
  headline: string;
  email: string;
  phone: string;
  address: string;
  linkedinUrl: string;
  appUrl: string;
  about: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  skills: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  details?: string;
}

export interface SonarMetric {
  label: string;
  value: string;
  rawValue: number;
  status: 'critical' | 'warning' | 'optimal' | 'info';
  color: string;
  description: string;
  subMetrics?: { key: string; val: string }[];
}

export interface CodeIssue {
  id: string;
  file: string;
  severity: 'high' | 'medium' | 'low';
  message: string;
  category: 'security' | 'reliability' | 'maintainability';
  solution: string;
  snippetBefore: string;
  snippetAfter: string;
}

export interface SalesRecord {
  id: string;
  item: string;
  category: 'Chicken' | 'Beverage' | 'Side';
  price: number;
  qty: number;
  time: string;
  source: 'Online App' | 'POS Counter';
  halalCertified: boolean;
}

export interface AuditSOP {
  id: string;
  point: string;
  category: 'Bahan Baku' | 'Proses Produksi' | 'Penyajian' | 'Transaksi';
  description: string;
  status: 'Terpenuhi' | 'Perbaikan' | 'Belum Diperiksa';
}
