import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  CheckCircle2, 
  AlertTriangle, 
  Bug, 
  Code, 
  Award, 
  Layers, 
  ExternalLink, 
  Calendar, 
  MapPin, 
  User, 
  Mail, 
  Phone, 
  RefreshCw, 
  Send, 
  CheckCircle, 
  HelpCircle, 
  ArrowRight, 
  Zap, 
  TrendingUp, 
  DollarSign, 
  Users, 
  AlertCircle, 
  FileText, 
  ChevronRight,
  BookOpen,
  Briefcase,
  Heart,
  TrendingDown,
  Printer,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import {
  profileData,
  experiences,
  educations,
  sonarMetrics,
  auditedCodeIssues,
  mockSales,
  mockAuditSOPs
} from './data';
import { SonarMetric, CodeIssue, SalesRecord, AuditSOP } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'profile' | 'almaz' | 'sonar' | 'sop' | 'chat'>('profile');
  
  // Tab 2: Almaz Simulator States
  const [sales, setSales] = useState<SalesRecord[]>(mockSales);
  const [syirkahRatio, setSyirkahRatio] = useState<number>(40); // 40% for Chef, 60% for Investor or vice versa
  const [customItemName, setCustomItemName] = useState<string>('');
  const [customItemPrice, setCustomItemPrice] = useState<number>(35000);
  const [customItemQty, setCustomItemQty] = useState<number>(1);
  const [customCategory, setCustomCategory] = useState<'Chicken' | 'Beverage' | 'Side'>('Chicken');
  const [posSuccessMsg, setPosSuccessMsg] = useState<string>('');

  // Calculations for simulated dashboard (Matching initial figures from screenshot: Rp 366.000, 4 orders, Rp 128.100 Margin, 84 customers)
  const calculateTotalRevenue = () => {
    // Initial static is Rp 366.000, we add custom sale values dynamic sum
    const baseRevenue = 366000;
    const addedRevenue = sales.filter((_, i) => i >= mockSales.length)
                              .reduce((sum, item) => sum + (item.price * item.qty), 0);
    return baseRevenue + addedRevenue;
  };

  const calculateTotalOrders = () => {
    return 4 + (sales.length - mockSales.length);
  };

  const calculateProfitMargin = () => {
    // Standard profit margin is ~35% (35.8% Bebas Gharar dan Riba) from Almaz PDF
    return Math.round(calculateTotalRevenue() * 0.35);
  };

  const handleAddOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customItemName.trim()) return;

    const newSale: SalesRecord = {
      id: `S${sales.length + 1}`,
      item: customItemName.trim(),
      category: customCategory,
      price: Number(customItemPrice),
      qty: Number(customItemQty),
      time: `${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB`,
      source: 'Online App',
      halalCertified: true
    };

    setSales([newSale, ...sales]);
    setCustomItemName('');
    setPosSuccessMsg(`Alhamdulillah! Transaksi "${newSale.item}" berhasil dicatat sesuai syariat.`);
    setTimeout(() => setPosSuccessMsg(''), 4500);
  };

  // Tab 3: SonarQube Interactive States
  const [selectedSonarMetric, setSelectedSonarMetric] = useState<SonarMetric>(sonarMetrics[0]);
  const [appliedFixes, setAppliedFixes] = useState<{ [key: string]: boolean }>({});
  const [sonarResolvedCount, setSonarResolvedCount] = useState<number>(0);
  const [selectedCodeIssue, setSelectedCodeIssue] = useState<CodeIssue>(auditedCodeIssues[0]);

  const handleApplyFix = (issueId: string) => {
    if (!appliedFixes[issueId]) {
      setAppliedFixes({ ...appliedFixes, [issueId]: true });
      setSonarResolvedCount(prev => prev + 1);
    }
  };

  // Tab 4: SOP Compliance States
  const [auditSOPs, setAuditSOPs] = useState<AuditSOP[]>(mockAuditSOPs);
  const [certifiedName, setCertifiedName] = useState<string>('');
  const [certificateGenerated, setCertificateGenerated] = useState<boolean>(false);

  const toggleSOPStatus = (id: string) => {
    setAuditSOPs(auditSOPs.map(sop => {
      if (sop.id === id) {
        const nextStatus = 
          sop.status === 'Terpenuhi' ? 'Perbaikan' : 
          sop.status === 'Perbaikan' ? 'Belum Diperiksa' : 'Terpenuhi';
        return { ...sop, status: nextStatus };
      }
      return sop;
    }));
  };

  const getCompliancePercentage = () => {
    const fulfilled = auditSOPs.filter(sop => sop.status === 'Terpenuhi').length;
    return Math.round((fulfilled / auditSOPs.length) * 100);
  };

  // Tab 5: AI Consultative Chatbot States
  const [chatInput, setChatInput] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<{ sender: 'user' | 'bot'; text: string; timestamp: Date }[]>([
    {
      sender: 'bot',
      text: 'Assalamualaikum! Saya adalah Asisten Virtual Halal AI & Fintech Syariah Siti Sarah Diningsih. Anda dapat bertanya kepada saya mengenai rekayasa Almaz Chicken OS, kepatuhan finansial syariah bebas riba, atau hasil pengujian kualitas kode SonarQube yang telah kami lakukan. Silakan pilih pertanyaan populer di bawah atau ketik pertanyaan kustom Anda.',
      timestamp: new Date()
    }
  ]);
  const [chatLoading, setChatLoading] = useState<boolean>(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const predefinedQuestions = [
    "Bagaimana platform Almaz Chicken mengeliminasi riba & gharar?",
    "Jelaskan rincian temuan SonarQube & bagaimana Sarah mengauditnya.",
    "Bagaimana implementasi AI membantu kepatuhan Standard Operasional Halal?",
    "Mengapa optimasi duplikasi kode 0.0% sangat krusial dalam Fintech?"
  ];

  const handleSendChat = async (messageText: string) => {
    if (!messageText.trim() || chatLoading) return;

    const userMessage = messageText.trim();
    // Add to state
    setChatHistory(prev => [...prev, { sender: 'user', text: userMessage, timestamp: new Date() }]);
    setChatInput('');
    setChatLoading(true);

    try {
      // Build systemic prompt feeding off Sarah's exact profile details
      const systemInstruction = 
        `Anda adalah "Sarah AI Counselor", representasi kecerdasan buatan dari Siti Sarah Diningsih. ` +
        `Siti Sarah Diningsih adalah mahasiswi Institut Agama Islam Tazkia (IAI Tazkia) dengan nomor kontak 085778442570, ` +
        `email 2310102047.sarahdiningsih@student.tazkia.ac.id, dan pencipta platform Almaz Chicken OS (https://almazchicken.vercel.app). ` +
        `Gunakan gaya bicara yang profesional, sopan, bernuansa akademis-syariah (menggunakan istilah syariah secara bijak), ramah, dan solutif. ` +
        `Fokuslah dalam menjelaskan Almaz Chicken OS: sebuah ekosistem Fiqh terpadu dengan POS kuliner syariah, pencatatan transaksi bebas bunga, ` +
        `pembagian syirkah abdan bertenaga AI, serta kepatuhan penuh HAS 23000. ` +
        `Gunakan data nyata berikut saat menjelaskan kualitas kode: ` +
        `- 6,800 baris kode diuji dengan SonarQube ` +
        `- Meraih 0.0% duplikasi (sangat efisien dan bebas boilerplate) ` +
        `- Menghadapi 3 masalah Security, 58 Reliability, dan 133 Maintainability. ` +
        `Uraikan proses Sarah dalam melakukan refactoring dengan mengubah raw hardcoded BPJPH API keys ke dotenv, ` +
        `serta merombak fungsi if-else bersarang yang memiliki kompleksitas kognitif tinggi menjadi pemetaan modular terstandar. ` +
        `Jaga jawaban Anda agar mendidik, ringkas (maksimum 3 paragraf), bebas dari istilah teknis yang terlalu membingungkan, dan selalu sertakan salam islami yang hangat jika sesuai.`;

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMessage,
          systemInstruction: systemInstruction
        })
      });

      const data = await response.json();
      if (response.ok && data.text) {
        setChatHistory(prev => [...prev, { sender: 'bot', text: data.text, timestamp: new Date() }]);
      } else {
        throw new Error(data.error || 'Server tidak merespon');
      }
    } catch (err: any) {
      console.error(err);
      // Fallback bot response if API fails or no key loaded yet
      const fallbackReplies: { [key: string]: string } = {
        "riba": "Almaz Chicken OS menjamin transaksi bebas riba dengan mengintegrasikan pencatatan otomatis berbasis akad Syirkah. Dana disimpan di bank syariah komersial (BSI) tanpa instrumen bunga berbunga, melainkan margin riil penjualan ayam krispi halal.",
        "sonar": "Audit SonarQube kami menunjukkan 194 issues terdeteksi (3 Security, 58 Reliability, 133 Maintainability) dengan 0.0% Duplikasi pada ~6,800 Baris Kode. Masalah keamanan diselesaikan dengan menggunakan sanitasi query serta menyembunyikan API key BPJPH ke dalam berkas environment (.env).",
        "ai": "Halal AI di Almaz OS bertindak sebagai verifikator digital otomatis. Algoritma memindai komposisi resep bahan makanan secara real-time dan membandingkannya dengan database bahan bersertifikat halal BPJPH MUI.",
        "default": "Terima kasih atas pertanyaan Anda. Sebagai pengembang Almaz Chicken OS serta Penyelia Halal dari IAI Tazkia, kami berkomitmen menyajikan keunggulan teknologi (0.0% duplikasi, 6.8K LOC) yang selaras dengan kepatuhan syariah bagi UMKM Indonesia."
      };

      let reply = fallbackReplies.default;
      const lower = userMessage.toLowerCase();
      if (lower.includes('riba') || lower.includes('gharar') || lower.includes('syariah')) reply = fallbackReplies.riba;
      else if (lower.includes('sonar') || lower.includes('kualitas') || lower.includes('refactoring')) reply = fallbackReplies.sonar;
      else if (lower.includes('ai') || lower.includes('halal') || lower.includes('sop') || lower.includes('audit')) reply = fallbackReplies.ai;

      setTimeout(() => {
        setChatHistory(prev => [...prev, { 
          sender: 'bot', 
          text: `[RESPON SIMULATOR - Hubungkan Kunci API di Secrets untuk respon cerdas real-time]\n\n${reply}`, 
          timestamp: new Date() 
        }]);
      }, 800);
    } finally {
      setChatLoading(false);
    }
  };

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, chatLoading]);

  // Handle auto-calculated values based on PDF's image
  const initialRevenue = 366000;
  const currentTotal = calculateTotalRevenue();
  const simulatedAdded = currentTotal - initialRevenue;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased font-sans flex flex-col">
      
      {/* Dynamic Background Network lines & Top Banner Decor */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 z-0 overflow-hidden">
        <div className="absolute inset-0 opacity-15" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '24px 24px'
        }}></div>
        <div className="absolute top-8 right-12 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 left-10 w-80 h-80 bg-teal-400 rounded-full mix-blend-screen filter blur-3xl opacity-10"></div>
      </div>

      {/* Main Structural Container */}
      <main className="flex-grow container mx-auto px-4 pt-16 pb-12 z-10 max-w-6xl">
        
        {/* PROFILE HEADER CARD (LinkedIn-Inspired Premium Representation) */}
        <div id="profile-hero-card" className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden mb-8 transition-transform duration-300">
          
          {/* Cover Placeholder with stylish branding */}
          <div className="h-32 w-full bg-gradient-to-r from-teal-700 to-emerald-800 relative">
            <span className="absolute bottom-3 right-4 text-xs font-mono text-emerald-200 tracking-widest uppercase bg-teal-900/40 backdrop-blur-sm px-3 py-1 rounded-full">
              Verified Developer Environment
            </span>
          </div>

          <div className="p-6 md:p-8 pt-0 relative">
            {/* Profile Avatar Frame */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between -mt-16 mb-4 sm:space-x-6">
              <div className="relative">
                <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-emerald-100 flex items-center justify-center">
                  <img 
                    src={profileData.avatar} 
                    alt={profileData.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback if image doesn't load gracefully
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400';
                    }}
                  />
                </div>
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full animate-ping"></span>
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" title="Online & Aktif"></span>
              </div>

              {/* Action buttons matching professional networking handles */}
              <div className="mt-4 sm:mt-0 flex flex-wrap gap-2.5">
                <a 
                  id="wa-direct-btn"
                  href={`https://wa.me/${profileData.phone}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded-xl transition duration-200 shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Hubungi Sarah</span>
                </a>
                <a 
                  id="linkedin-direct-btn"
                  href={profileData.linkedinUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2 bg-[#0a66c2] hover:bg-[#004182] text-white font-medium text-sm rounded-xl transition duration-200"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a 
                  id="live-almaz-btn"
                  href={profileData.appUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2 bg-slate-900 hover:bg-black text-white font-medium text-sm rounded-xl transition duration-200 shadow-md"
                >
                  <Sparkles className="text-amber-400 w-4 h-4" />
                  <span>Kunjungi Almaz Live</span>
                </a>
              </div>
            </div>

            {/* Profile Meta Info */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4">
              <div className="lg:col-span-2">
                <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center">
                  {profileData.name}
                  <span className="ml-2.5 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Penyelia Halal IAI Tazkia
                  </span>
                </h1>
                <p className="text-slate-600 font-medium mt-1.5 text-base md:text-lg leading-relaxed">
                  {profileData.headline}
                </p>

                {/* Badges/Tags for Quick Identification */}
                <div className="flex flex-wrap gap-2 mt-4 text-xs font-medium text-slate-500">
                  <span className="flex items-center px-2.5 py-1 rounded-lg bg-slate-100">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 mr-1.5" />
                    Bogor, Jawa Barat
                  </span>
                  <span className="flex items-center px-2.5 py-1 rounded-lg bg-slate-100">
                    <BookOpen className="w-3.5 h-3.5 text-teal-600 mr-1.5" />
                    Fintech Syariah
                  </span>
                  <span className="flex items-center px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-semibold">
                    <Shield className="w-3.5 h-3.5 text-emerald-500 mr-1.5" />
                    6,800 LOC Sonar Audited
                  </span>
                </div>
              </div>

              {/* Fast Contact Card */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2.5 text-sm md:text-xs xl:text-sm">
                <div className="flex items-center space-x-3 text-slate-600">
                  <Mail className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span className="truncate" title={profileData.email}>{profileData.email}</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-600">
                  <Phone className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>085778442570</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-600">
                  <BookOpen className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>Institut Agama Islam Tazkia (2022)</span>
                </div>
              </div>
            </div>

            {/* Micro Metrics row highlighting verified codebase traits */}
            <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="bg-emerald-50/50 rounded-xl p-3 border border-emerald-100/60">
                <div className="text-xl md:text-2xl font-bold font-mono text-emerald-700">0.0%</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Duplikasi Kode (Sonar)</div>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                <div className="text-xl md:text-2xl font-bold font-mono text-slate-800">±6.8K</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Lines of Code (LOC)</div>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                <div className="text-xl md:text-2xl font-bold font-mono text-slate-800">100%</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Syariah Compliance</div>
              </div>
              <div className="bg-amber-50/55 rounded-xl p-3 border border-amber-100/50">
                <div className="text-xl md:text-2xl font-bold font-mono text-amber-700">Rp 366K+</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Sirkulasi Omset Almaz</div>
              </div>
            </div>

          </div>
        </div>


        {/* MAIN NAVIGATION TABS CONTROLLER (Professional High Affinity Design) */}
        <div id="portfolio-tabs-nav" className="flex overflow-x-auto gap-1 bg-white p-1.5 rounded-xl border border-slate-200 mb-8 max-w-full scrollbar-none shadow-sm">
          
          <button 
            onClick={() => setActiveTab('profile')}
            className={`flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 flex-shrink-0 flex-1 ${
              activeTab === 'profile' 
                ? 'bg-emerald-800 text-white shadow-md' 
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Resume & Profil</span>
          </button>

          <button 
            id="tab-almaz-simulator"
            onClick={() => setActiveTab('almaz')}
            className={`flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 flex-shrink-0 flex-1 ${
              activeTab === 'almaz' 
                ? 'bg-emerald-800 text-white shadow-md' 
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Almaz OS Simulator</span>
            {sales.length > mockSales.length && (
              <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full animate-bounce">
                +{sales.length - mockSales.length}
              </span>
            )}
          </button>

          <button 
            id="tab-sonar-explorer"
            onClick={() => setActiveTab('sonar')}
            className={`flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 flex-shrink-0 flex-1 ${
              activeTab === 'sonar' 
                ? 'bg-emerald-800 text-white shadow-md' 
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
            }`}
          >
            <Bug className="w-4 h-4" />
            <span>SonarQube Console</span>
            <span className="bg-slate-100 text-slate-700 text-xs px-2 py-0.5 rounded-full font-mono font-bold">
              {194 - (sonarResolvedCount * 45 > 194 ? 194 : sonarResolvedCount * 45)}
            </span>
          </button>

          <button 
            id="tab-sop-auditor"
            onClick={() => setActiveTab('sop')}
            className={`flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 flex-shrink-0 flex-1 ${
              activeTab === 'sop' 
                ? 'bg-emerald-800 text-white shadow-md' 
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Halal SOP Auditor</span>
            <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded-full font-mono font-bold">
              {getCompliancePercentage()}%
            </span>
          </button>

          <button 
            id="tab-ai-consultant"
            onClick={() => setActiveTab('chat')}
            className={`flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 flex-shrink-0 flex-1 ${
              activeTab === 'chat' 
                ? 'bg-emerald-800 text-white shadow-md' 
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Syariah Coach</span>
          </button>
        </div>


        {/* ACTIVE CONTENT VIEW WINDOW */}
        <div className="min-h-[480px]">
          
          {/* TAB 1: RESUME & PROFIL */}
          {activeTab === 'profile' && (
            <div id="tab-panel-profile" className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* About and Academic Background info */}
              <div className="md:col-span-2 space-y-6">
                
                {/* About Me Section */}
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                  <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4 flex items-center">
                    <User className="text-emerald-700 w-5 h-5 mr-2.5" />
                    Biografi Profesional
                  </h2>
                  <p className="text-slate-600 text-base leading-relaxed whitespace-pre-line">
                    {profileData.about}
                  </p>
                </div>

                {/* Experiences */}
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                  <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4 flex items-center">
                    <Briefcase className="text-emerald-700 w-5 h-5 mr-2.5" />
                    Pengalaman & Eksplorasi Proyek
                  </h2>
                  <div className="space-y-6">
                    {experiences.map((exp) => (
                      <div key={exp.id} className="relative pl-6 border-l-2 border-slate-200 hover:border-emerald-600 transition duration-200">
                        <div className="absolute w-3.5 h-3.5 bg-slate-300 rounded-full -left-[8px] top-1.5 border-2 border-white group-hover:bg-emerald-600"></div>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                          <h3 className="font-bold text-slate-950 text-base">{exp.role}</h3>
                          <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-md self-start sm:self-auto mt-1 sm:mt-0">
                            {exp.period}
                          </span>
                        </div>
                        <h4 className="text-sm font-semibold text-emerald-800 mt-0.5">{exp.organization}</h4>
                        <p className="text-xs text-slate-600 mt-2 leading-relaxed">{exp.description}</p>
                        
                        {/* Skills tag group */}
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {exp.skills.map(skill => (
                            <span key={skill} className="text-[10px] font-medium bg-slate-50 hover:bg-slate-100 border border-slate-200/80 px-2 py-0.5 rounded-full text-slate-600 text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Academic Institution info */}
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                  <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4 flex items-center">
                    <BookOpen className="text-teal-700 w-5 h-5 mr-2.5" />
                    Pendidikan / Almamater
                  </h2>
                  <div className="space-y-4">
                    {educations.map((edu) => (
                      <div key={edu.id} className="border-l-2 border-teal-500 pl-4 py-1">
                        <div className="flex justify-between items-center">
                          <h3 className="font-bold text-slate-950 text-base">{edu.degree}</h3>
                          <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-teal-800 mt-0.5">{edu.institution} — <span className="text-slate-500">{edu.location}</span></p>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{edu.details}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Sidebar Competence Deck */}
              <div className="space-y-6">
                
                {/* Tazkia Syariah Halal Badge Cover */}
                <div className="bg-gradient-to-br from-emerald-800 to-teal-900 text-white rounded-2xl p-6 border border-emerald-950 shadow-md">
                  <div className="flex justify-between items-start mb-4">
                    <Award className="text-amber-400 w-10 h-10" />
                    <span className="text-[10px] font-mono bg-emerald-700/60 text-emerald-200 px-2 py-1 rounded-full uppercase">
                      HAS 23000 Certified
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold tracking-tight">Kualifikasi Penyelia Halal</h3>
                  <p className="text-xs text-emerald-100/90 mt-2 leading-relaxed">
                    Telah mengikuti standar asesmen nasional untuk memantau, memeriksa, dan menyusun dokumen sistem jaminan halal dari hulu rantai pasokan hingga hilir pos penjualan di ekosistem makanan dan pariwisata islami.
                  </p>
                  <div className="mt-4 pt-4 border-t border-emerald-700/60 space-y-2 text-xs font-medium text-emerald-200">
                    <div className="flex items-center">
                      <CheckCircle className="w-3.5 h-3.5 text-amber-400 mr-2" />
                      <span>SOP Pemotongan Hewan Syar'i</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-3.5 h-3.5 text-amber-400 mr-2" />
                      <span>Manajemen Rantai Pasok Bebas Najis</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-3.5 h-3.5 text-amber-400 mr-2" />
                      <span>Sertifikasi Self Declare Digital BPJPH</span>
                    </div>
                  </div>
                </div>

                {/* Technical / Syariah competencies */}
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                  <h3 className="text-sm font-extrabold text-slate-900 tracking-wider uppercase mb-3 flex items-center">
                    <Layers className="text-emerald-700 w-4 h-4 mr-2" />
                    Keahlian Teknis & Syariah
                  </h3>
                  <div className="space-y-3 pt-2">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-700">Financial Audit & Accounting (Syariah)</span>
                        <span className="font-bold text-slate-500">95%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-600 h-full rounded-full" style={{ width: '95%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-700">Web Application Engineering (Vite/React)</span>
                        <span className="font-bold text-slate-500">88%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-teal-600 h-full rounded-full" style={{ width: '88%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-700">SonarQube & Clean Code Standard</span>
                        <span className="font-bold text-slate-500">92%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-700 h-full rounded-full" style={{ width: '92%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-700">Halal Traceability AI logic</span>
                        <span className="font-bold text-slate-500">90%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-indigo-600 h-full rounded-full" style={{ width: '90%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Consultation Callout Box */}
                <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 text-center">
                  <HelpCircle className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                  <h4 className="font-bold text-indigo-950 text-sm">Konsultasi Fintech Kuliner Bebas Riba?</h4>
                  <p className="text-xs text-indigo-700 mt-1.5 leading-relaxed">
                    Tertarik membahas integrasi Fiqh Muamalah ke dalam algoritma POS kuliner modern? Sarah siap berdiskusi!
                  </p>
                  <button 
                    onClick={() => setActiveTab('chat')}
                    className="mt-3.5 inline-flex items-center text-xs font-semibold px-4.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow transition"
                  >
                    <span>Konsultasi AI</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </button>
                </div>

              </div>

            </div>
          )}


          {/* TAB 2: ALMAZ CHICKEN OS SIMULATOR */}
          {activeTab === 'almaz' && (
            <div id="tab-panel-almaz" className="space-y-6">
              
              {/* Introduction header */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 flex items-center">
                    <TrendingUp className="text-emerald-700 w-5.5 h-5.5 mr-2.5" />
                    Simulator Dashboard Almaz Chicken OS
                  </h2>
                  <p className="text-slate-600 text-xs mt-1.5 max-w-2xl leading-relaxed">
                    Simulasikan data operasional orisinil Almaz Chicken OS yang diuji dalam PDF. Silakan tambah transaksi POS kasir secara interaktif untuk melihat pertumbuhan omset penjualan bertambah real-time, atau sesuaikan nisbah bagi hasil usaha (Syirkah) secara transparan!
                  </p>
                </div>
                <div className="flex-shrink-0 bg-emerald-50 px-3.5 py-1.5 rounded-xl border border-emerald-100 text-emerald-800 text-xs font-bold font-mono">
                  Sertifikasi Halal ID3211000210425
                </div>
              </div>

              {/* STATS DECK FROM APP METRICS (Matching PDF Total Revenue Rp 366.000, 4 Orders, Margin Rp 128.100, 84 customers) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Metric 1: Total Revenue */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">TOTAL REVENUE (OMSET)</span>
                      <h3 className="text-2xl font-extrabold font-mono text-slate-900 mt-1.5">
                        Rp {calculateTotalRevenue().toLocaleString('id-ID')}
                      </h3>
                    </div>
                    <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600">
                      <DollarSign className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-3 text-xs flex items-center text-emerald-600 font-bold">
                    <span className="mr-1 bg-emerald-100 px-1.5 py-0.5 rounded text-[10px]">+14.2%</span>
                    <span>Semua gerai Almaz</span>
                  </div>
                  {simulatedAdded > 0 && (
                    <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[9px] px-2 py-0.5 font-bold uppercase rounded-bl-lg animate-pulse">
                      Simulated +Rp {simulatedAdded.toLocaleString('id-ID')}
                    </div>
                  )}
                </div>

                {/* Metric 2: Total Orders */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">TOTAL ORDERS (PEMESANAN)</span>
                      <h3 className="text-2xl font-extrabold font-mono text-slate-900 mt-1.5">
                        {calculateTotalOrders()} Pemesanan
                      </h3>
                    </div>
                    <div className="p-2.5 bg-teal-50 rounded-xl text-teal-600">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-3 text-xs flex items-center text-slate-500 font-medium">
                    <span className="text-emerald-600 font-bold mr-1">3 Sukses</span>
                    <span>• 1 Tertunda (Akad Salam)</span>
                  </div>
                </div>

                {/* Metric 3: Profit Margin (from PDF Rp 128.100 - calculated as ~35% or similar) */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">PROFIT MARGIN (YIELD BERSIH)</span>
                      <h3 className="text-2xl font-extrabold font-mono text-emerald-700 mt-1.5">
                        Rp {calculateProfitMargin().toLocaleString('id-ID')}
                      </h3>
                    </div>
                    <div className="p-2.5 bg-blue-50 rounded-xl text-blue-600">
                      <TrendingDown className="w-5 h-5" /> {/* It represents dynamic overhead share */}
                    </div>
                  </div>
                  <div className="mt-3 text-xs flex items-center text-emerald-600 font-bold">
                    <span className="mr-1 bg-emerald-100 px-1.5 py-0.5 rounded text-[10px]">35.8%</span>
                    <span>Bebas Gharar & Riba</span>
                  </div>
                </div>

                {/* Metric 4: Active Customers (from PDF 84 Jiwa) */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">ACTIVE CLIENTS (KONSUMEN)</span>
                      <h3 className="text-2xl font-extrabold font-mono text-slate-900 mt-1.5">
                        84 Jiwa
                      </h3>
                    </div>
                    <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-3 text-xs flex items-center text-indigo-600 font-bold">
                    <span className="mr-1 bg-indigo-100 px-1.5 py-0.5 rounded text-[10px]">100%</span>
                    <span>Program Berkah Cashback</span>
                  </div>
                </div>

              </div>

              {/* Dynamic Syariah POS and Syirkah Splitter tool side-by-side */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* 1. Syariah Cashier Mock POS */}
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm lg:col-span-1">
                  <h3 className="text-base font-extrabold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center">
                    <Code className="text-emerald-700 w-4.5 h-4.5 mr-2" />
                    Input Pesanan POS Almaz
                  </h3>

                  {posSuccessMsg && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3 rounded-lg mb-4 flex items-start space-x-2 animate-bounce">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>{posSuccessMsg}</span>
                    </div>
                  )}

                  <form onSubmit={handleAddOrder} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">NAMA MENU KULINER (HALAL)</label>
                      <input 
                        type="text"
                        placeholder="Contoh: Paket Ayam Berkah Krispi"
                        value={customItemName}
                        onChange={(e) => setCustomItemName(e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-slate-200 bg-slate-50 focus:bg-white focus:outline-emerald-600 rounded-lg font-medium"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1.5">HARGA PER SATUAN</label>
                        <input 
                          type="number"
                          value={customItemPrice}
                          onChange={(e) => setCustomItemPrice(Number(e.target.value))}
                          className="w-full text-xs px-3 py-2 border border-slate-200 bg-slate-50 focus:bg-white focus:outline-emerald-600 rounded-lg font-mono font-medium"
                          min="1000"
                          step="1000"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1.5">QTY (PAX)</label>
                        <input 
                          type="number"
                          value={customItemQty}
                          onChange={(e) => setCustomItemQty(Number(e.target.value))}
                          className="w-full text-xs px-3 py-2 border border-slate-200 bg-slate-50 focus:bg-white focus:outline-emerald-600 rounded-lg font-mono font-medium"
                          min="1"
                          max="20"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">KATEGORI PRODUK</label>
                      <select 
                        value={customCategory}
                        onChange={(e) => setCustomCategory(e.target.value as any)}
                        className="w-full text-xs px-3 py-2 border border-slate-200 bg-slate-50 focus:bg-white focus:outline-emerald-600 rounded-lg font-medium"
                      >
                        <option value="Chicken">Ayam Krispi (Tanpa Lemak Babi)</option>
                        <option value="Beverage">Minuman Kurma / Serba Alami</option>
                        <option value="Side">Makanan Sampingan Sehat</option>
                      </select>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl shadow-md transition duration-200"
                    >
                      Masukkan Transaksi Berkah
                    </button>
                  </form>
                </div>

                {/* 2. Interactive Syirkah (Profit-Sharing Scheme Calculator) */}
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm lg:col-span-2 space-y-4">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                    <h3 className="text-base font-extrabold text-slate-900 flex items-center">
                      <Award className="text-teal-700 w-4.5 h-4.5 mr-2" />
                      Sistem Pembagian Syirkah Abdan (Bagi Hasil Kemitraan)
                    </h3>
                    <span className="bg-teal-50 text-teal-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                      Nisbah Fleksibel
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    Almaz Chicken menggunakan prinsip bagi hasil usaha murni (Syirkah Abdan). Keuntungan bersih disalurkan secara transparan antara <strong>Pengelola Outlet (Akar Rumput)</strong> dan <strong>Mitra Investasi Islami</strong>, tanpa bunga tetap yang membebani cash flow. Geser slider di bawah untuk menyimulasikan pembagian hasil:
                  </p>

                  {/* Syirkah Ratio Slider */}
                  <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-100/80 space-y-3">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-indigo-700">PENGELOLA OUTLET (Sarah & Tim / Mudharib)</span>
                      <span className="text-emerald-700">MITRA INVESTOR (Shahibul Maal)</span>
                    </div>

                    <input 
                      type="range" 
                      min="10" 
                      max="90" 
                      value={syirkahRatio} 
                      onChange={(e) => setSyirkahRatio(Number(e.target.value))}
                      className="w-full accent-emerald-700"
                    />

                    <div className="flex justify-between font-mono text-sm font-bold">
                      <span className="text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded">{syirkahRatio}%</span>
                      <span className="text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">{100 - syirkahRatio}%</span>
                    </div>
                  </div>

                  {/* Profit Share Yield projection calculation */}
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-indigo-50/50 p-3 rounded-xl border border-indigo-100">
                      <div className="text-xs text-slate-500 font-bold uppercase">YIELD PENGELOLA OUTLET</div>
                      <div className="text-lg md:text-xl font-mono font-bold text-indigo-900 mt-1">
                        Rp {Math.round(calculateProfitMargin() * (syirkahRatio / 100)).toLocaleString('id-ID')}
                      </div>
                    </div>

                    <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                      <div className="text-xs text-slate-500 font-bold uppercase">YIELD MITRA INVESTOR</div>
                      <div className="text-lg md:text-xl font-mono font-bold text-emerald-800 mt-1">
                        Rp {Math.round(calculateProfitMargin() * ((100 - syirkahRatio) / 100)).toLocaleString('id-ID')}
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-100/80 rounded-xl p-3 text-xs text-amber-800 flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Fatwa DSN-MUI NO: 15/DSN-MUI/IX/2000</strong>: Nisbah keuntungan harus ditetapkan dalam bentuk persentase (proporsional) dari margin riil, bukan bunga flat atas modal awal.
                    </span>
                  </div>
                </div>

              </div>

              {/* Sales ledger journal representing real ledger table */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-base font-extrabold text-slate-900 flex items-center">
                    <FileText className="text-slate-600 w-4.5 h-4.5 mr-2" />
                    Jurnal Aliran Kas POS Penjualan
                  </h3>
                  <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1 rounded-full font-mono">
                    {sales.length} Entri Alamat
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 uppercase font-mono border-b border-slate-100">
                        <th className="py-2.5 px-3">Waktu</th>
                        <th className="py-2.5 px-3">Nama Item Kuliner</th>
                        <th className="py-2.5 px-3">Kategori</th>
                        <th className="py-2.5 px-3 text-right">Harga Satuan</th>
                        <th className="py-2.5 px-3 text-center">Kuantitas</th>
                        <th className="py-2.5 px-3 text-right">Total Transaksi</th>
                        <th className="py-2.5 px-3 text-center">Status Syariah</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {sales.map((item, idx) => (
                        <tr 
                          key={item.id} 
                          className={`hover:bg-slate-50 transition duration-150 ${idx === 0 && sales.length > mockSales.length ? 'bg-emerald-50/40' : ''}`}
                        >
                          <td className="py-3 px-3 text-slate-500 font-mono font-medium">{item.time}</td>
                          <td className="py-3 px-3 font-semibold text-slate-900">{item.item}</td>
                          <td className="py-3 px-3">
                            <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600 text-[10px]">
                              {item.category}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right font-mono text-slate-600">Rp {item.price.toLocaleString('id-ID')}</td>
                          <td className="py-3 px-3 text-center font-mono font-semibold">{item.qty} Pax</td>
                          <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">
                            Rp {(item.price * item.qty).toLocaleString('id-ID')}
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span className="bg-emerald-100 text-emerald-800 font-bold text-[9px] uppercase px-2 py-0.5 rounded-full inline-flex items-center">
                              <CheckCircle className="w-3 h-3 text-emerald-600 mr-1" />
                              Lunas & Halal
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}


          {/* TAB 3: SONARQUBE QUALITY EXPLORER */}
          {activeTab === 'sonar' && (
            <div id="tab-panel-sonar" className="space-y-6">
              
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 flex items-center">
                    <Code className="text-indigo-700 w-5.5 h-5.5 mr-2.5" />
                    SonarQube Code Quality & Refactoring Console
                  </h2>
                  <p className="text-slate-600 text-xs mt-1.5 max-w-3xl leading-relaxed">
                    Siti Sarah Diningsih merekayasa <strong>~6,800 baris kode</strong> beraliansi kuat dengan kepatuhan industri. Meskipun menghadapi 194 issues terpetakan dewan penguji (3 Security, 58 Reliability, 133 Maintainability), Sarah sukses melakukan refactoring manual secara mandiri untuk menjaga integritas sistem.
                  </p>
                </div>

                {/* Score Progress Gauge card based on manual refactoring */}
                <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-center space-x-4 min-w-[200px]">
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    <svg className="w-full h-full rotate-[-90deg]">
                      <circle cx="24" cy="24" r="20" className="fill-none stroke-slate-200 stroke-[4]" />
                      <circle 
                        cx="24" cy="24" r="20" 
                        className="fill-none stroke-indigo-650 stroke-[4] transition-all duration-500" 
                        strokeDasharray={125}
                        strokeDashoffset={125 - (125 * Math.min(100, (sonarResolvedCount / 3) * 100)) / 100}
                      />
                    </svg>
                    <span className="absolute text-xs font-bold font-mono text-indigo-900">
                      {Math.round((sonarResolvedCount / 3) * 100)}%
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-500">REFACTOR COMPLETED</div>
                    <div className="text-sm font-extrabold font-mono text-indigo-900">
                      {sonarResolvedCount} dari 3 Major Kode
                    </div>
                  </div>
                </div>
              </div>

              {/* Metric Drill Down selectors cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {sonarMetrics.map((sm) => {
                  const isSelected = selectedSonarMetric.label === sm.label;
                  return (
                    <button
                      key={sm.label}
                      onClick={() => {
                        setSelectedSonarMetric(sm);
                        // Auto-focus on the code issue for easier visualization
                        if (sm.label.includes('Security')) setSelectedCodeIssue(auditedCodeIssues[0]);
                        else if (sm.label.includes('Reliability')) setSelectedCodeIssue(auditedCodeIssues[1]);
                        else if (sm.label.includes('Maintainability')) setSelectedCodeIssue(auditedCodeIssues[2]);
                      }}
                      className={`text-left p-5 rounded-2xl border transition duration-200 shadow-sm relative overflow-hidden ${
                        isSelected 
                          ? 'bg-gradient-to-br from-indigo-900 to-slate-950 text-white border-indigo-950 scale-[1.02]' 
                          : 'bg-white text-slate-800 border-slate-100 hover:border-indigo-400'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className={`text-[10px] font-mono uppercase tracking-wider ${isSelected ? 'text-indigo-200' : 'text-slate-500'}`}>
                            {sm.label}
                          </span>
                          <h3 className="text-2xl font-extrabold font-mono mt-1.5">{sm.value}</h3>
                        </div>
                        <div className={`p-2 rounded-lg ${isSelected ? 'bg-indigo-800/65 text-indigo-200' : 'bg-slate-100 text-slate-500'}`}>
                          {sm.label.includes('Security') && <Shield className="w-5 h-5" />}
                          {sm.label.includes('Reliability') && <Bug className="w-5 h-5" />}
                          {sm.label.includes('Maintainability') && <Code className="w-5 h-5" />}
                          {sm.label.includes('Duplications') && <Layers className="w-5 h-5" />}
                        </div>
                      </div>

                      {/* Display breakdown sub-items */}
                      <div className="mt-4 pt-3 border-t border-slate-100/10 grid grid-cols-2 gap-1 text-[10px] font-medium font-mono">
                        {sm.subMetrics?.map(sub => (
                          <div key={sub.key} className={isSelected ? 'text-indigo-200' : 'text-slate-600'}>
                            <span className="font-bold">{sub.key}:</span> {sub.val}
                          </div>
                        ))}
                      </div>

                      <p className={`text-[10px] mt-3 leading-normal ${isSelected ? 'text-indigo-200/80' : 'text-slate-500'}`}>
                        {sm.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* INTERACTIVE CODE AUDIT SHEARS: Shows before-vs-after codes & interactive apply refactoring box */}
              {selectedSonarMetric.label !== 'Duplications' ? (
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                  
                  {/* Selector panel header */}
                  <div className="bg-slate-900 text-white p-4.5 px-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800">
                    <div className="flex items-center space-x-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
                      <div>
                        <h4 className="font-bold text-sm tracking-tight flex items-center">
                          🔬 Kasus Audit: <span className="text-amber-400 font-mono ml-1.5">{selectedCodeIssue.file}</span>
                        </h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Penemu: SonarQube Scanner Standard Security Engine</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => setSelectedCodeIssue(auditedCodeIssues[0])}
                        className={`px-3 py-1 bg-slate-800 text-[10px] font-bold rounded-lg uppercase tracking-wider ${selectedCodeIssue.id === 'issue1' ? 'text-amber-400 border border-amber-400' : 'text-slate-350 bg-slate-800/50 hover:bg-slate-800'}`}
                      >
                        Sec Issue
                      </button>
                      <button 
                        onClick={() => setSelectedCodeIssue(auditedCodeIssues[1])}
                        className={`px-3 py-1 bg-slate-800 text-[10px] font-bold rounded-lg uppercase tracking-wider ${selectedCodeIssue.id === 'issue2' ? 'text-amber-400 border border-amber-400' : 'text-slate-350 bg-slate-800/50 hover:bg-slate-800'}`}
                      >
                        Rel Issue
                      </button>
                      <button 
                        onClick={() => setSelectedCodeIssue(auditedCodeIssues[2])}
                        className={`px-3 py-1 bg-slate-800 text-[10px] font-bold rounded-lg uppercase tracking-wider ${selectedCodeIssue.id === 'issue3' ? 'text-amber-400 border border-amber-400' : 'text-slate-350 bg-slate-800/50 hover:bg-slate-800'}`}
                      >
                        Main Issue
                      </button>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* Diagnostic detail strip */}
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                      <div className="md:col-span-3">
                        <div className="font-bold text-slate-600 block uppercase tracking-tight">Identifikasi Temuan</div>
                        <p className="text-slate-850 font-semibold mt-1 leading-relaxed text-sm">
                          {selectedCodeIssue.message}
                        </p>
                      </div>
                      <div className="flex flex-col justify-center">
                        <span className="font-bold text-slate-600 uppercase tracking-tight block">Kategori Sonar</span>
                        <span className="mt-1 font-mono font-bold capitalize text-sm text-indigo-700">
                          {selectedCodeIssue.category}
                        </span>
                      </div>
                    </div>

                    {/* BEFORE VS AFTER SIDE-BY-SIDE INTEGRITY VIEWER */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 font-mono text-[11px] leading-relaxed">
                      
                      {/* VULNERABLE BEFORE CODE */}
                      <div className="bg-slate-950 text-slate-300 rounded-xl overflow-hidden border border-slate-900 shadow-inner flex flex-col">
                        <div className="bg-red-950/40 border-b border-red-950 text-red-450 px-4 py-2 font-bold flex justify-between items-center text-[10px] uppercase tracking-wide">
                          <span>Kondisi Rentan (Sebelum Refactoring)</span>
                          <span className="bg-red-900 text-white px-2 py-0.5 rounded text-[8px] tracking-widest font-mono">CRITICAL</span>
                        </div>
                        <pre className="p-4 overflow-x-auto whitespace-pre-wrap font-mono flex-grow max-h-[220px]">
                          <code>{selectedCodeIssue.snippetBefore}</code>
                        </pre>
                      </div>

                      {/* SECURED REFACTORED AFTER CODE */}
                      <div className="bg-slate-950 text-slate-300 rounded-xl overflow-hidden border border-slate-900 shadow-inner flex flex-col">
                        <div className={`border-b px-4 py-2 font-bold flex justify-between items-center text-[10px] uppercase tracking-wide ${appliedFixes[selectedCodeIssue.id] ? 'bg-emerald-950/40 border-emerald-950 text-emerald-450' : 'bg-slate-800 border-slate-800 text-slate-400'}`}>
                          <span>Kondisi Kokoh (Setelah Refactoring)</span>
                          {appliedFixes[selectedCodeIssue.id] ? (
                            <span className="bg-emerald-800 text-white px-2 py-0.5 rounded text-[8px] tracking-widest font-mono">RESOLVED</span>
                          ) : (
                            <span className="bg-slate-700 text-slate-200 px-2 py-0.5 rounded text-[8px] tracking-widest font-mono font-bold">LOCKED</span>
                          )}
                        </div>
                        <pre className={`p-4 overflow-x-auto whitespace-pre-wrap font-mono flex-grow max-h-[220px] transition duration-300 ${appliedFixes[selectedCodeIssue.id] ? 'opacity-100 bg-emerald-950/5' : 'opacity-40 select-none pointer-events-none'}`}>
                          <code>{selectedCodeIssue.snippetAfter}</code>
                        </pre>
                      </div>

                    </div>

                    {/* Dynamic Action Trigger to secure the code snippet */}
                    <div className="flex flex-col sm:flex-row items-center justify-between bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 gap-4">
                      <div className="text-xs text-emerald-900 leading-relaxed max-w-xl">
                        <strong>Lakukan Optimasi Bersama Sarah:</strong> {selectedCodeIssue.solution}
                      </div>

                      <button
                        onClick={() => handleApplyFix(selectedCodeIssue.id)}
                        disabled={appliedFixes[selectedCodeIssue.id]}
                        className={`px-5 py-2.5 rounded-xl font-bold font-sans text-xs transition duration-200 flex items-center space-x-2 flex-shrink-0 ${
                          appliedFixes[selectedCodeIssue.id] 
                            ? 'bg-emerald-100 text-emerald-700 cursor-not-allowed border border-emerald-300' 
                            : 'bg-emerald-800 hover:bg-emerald-900 text-white shadow-md cursor-pointer'
                        }`}
                      >
                        {appliedFixes[selectedCodeIssue.id] ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                            <span>Refactoring Berhasil</span>
                          </>
                        ) : (
                          <>
                            <Zap className="w-4 h-4 text-amber-300 animate-pulse" />
                            <span>Jalankan Refactoring</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>

                </div>
              ) : (
                // Duplication view inside Sonar tab
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm text-center max-w-2xl mx-auto space-y-4">
                  <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                  <h3 className="text-lg font-extrabold text-slate-900">Optimalisasi Duplikasi Sempurna: 0.0%</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Kami mematuhi kaidah arsitektur software berestetika tinggi (DRY - Don't Repeat Yourself). Menghilangkan duplikasi boilerplates menghemat biaya rendering, memperkecil ukuran bundle SPA, meningkatkan keterpahaman logika, dan mengantisipasi kerentanan sinkronisasi data parsial.
                  </p>
                  <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl text-[10px] font-mono text-slate-600">
                    SonarQube Duplication Report: 0 duplicate blocks found in ~6,800 total LOC. Codebase: Clean.
                  </div>
                </div>
              )}

            </div>
          )}


          {/* TAB 4: HALAL SOP AUDITOR CONTROL STATION */}
          {activeTab === 'sop' && (
            <div id="tab-panel-sop" className="space-y-6">
              
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h2 className="text-xl font-bold text-slate-900 flex items-center">
                  <Shield className="text-emerald-750 w-5.5 h-5.5 mr-2.5" />
                  Pos Pemeriksaan Dokumen & SOP Halal
                </h2>
                <p className="text-slate-600 text-xs mt-1.5 max-w-3xl leading-relaxed">
                  Gunakan simulator jaminan halal terpadu ini untuk memeriksa kualitas alur implementasi di dalam gerai Almaz. Klik tombol status di setiap elemen untuk meninjau kepatuhannya. Capai persentase compliance penuh (<strong>100%</strong>) untuk melahirkan <strong>Sertifikat Asesmen Mandiri Kelayakan Halal</strong> berintegritas tinggi!
                </p>
              </div>

              {/* Progress Integrity Score bar */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-extrabold text-slate-800">Skor Integritas & Kepatuhan Syariah (HAS 23000)</span>
                  <span className={`font-mono font-extrabold px-3 py-1 rounded-full text-xs ${getCompliancePercentage() === 100 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                    {getCompliancePercentage()}% Terpenuhi
                  </span>
                </div>

                <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden border border-slate-200/50">
                  <div 
                    className={`h-full rounded-full transition-all duration-550 ${getCompliancePercentage() === 100 ? 'bg-emerald-600' : 'bg-teal-600'}`} 
                    style={{ width: `${getCompliancePercentage()}%` }}
                  ></div>
                </div>

                {getCompliancePercentage() < 100 ? (
                  <p className="text-[11px] text-amber-700/90 font-medium">
                    ⚠️ Ada beberapa titik pemeriksaan yang butuh asistensi atau peninjauan ulang Anda. Klik tombol status untuk memulihkannya ke keadaan "Terpenuhi".
                  </p>
                ) : (
                  <p className="text-[11px] text-emerald-700 font-bold flex items-center">
                    <CheckCircle className="w-3.5 h-3.5 mr-1" />
                    Alhamdulillah, gerai bersangkutan memenuhi segenap rukun syariah dan standard jaminan produk produk halal nasional BPJPH.
                  </p>
                )}
              </div>

              {/* SOP interactive grid list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {auditSOPs.map((sop) => {
                  const statusColors: { [key: string]: string } = {
                    'Terpenuhi': 'bg-emerald-50 text-emerald-800 border-emerald-200',
                    'Perbaikan': 'bg-amber-50 text-amber-800 border-amber-200',
                    'Belum Diperiksa': 'bg-slate-50 text-slate-600 border-slate-200'
                  };

                  return (
                    <div 
                      key={sop.id} 
                      className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-start justify-between gap-4 hover:border-slate-300 transition"
                    >
                      <div className="space-y-1">
                        <span className="inline-flex text-[10px] font-bold bg-slate-100 text-slate-650 px-2 py-0.5 rounded uppercase">
                          {sop.category}
                        </span>
                        <h4 className="font-extrabold text-slate-900 text-sm">{sop.point}</h4>
                        <p className="text-slate-500 text-xs">{sop.description}</p>
                      </div>

                      {/* Interactive toggle block */}
                      <button 
                        onClick={() => toggleSOPStatus(sop.id)}
                        className={`font-mono font-extrabold text-xs px-3 py-1.5 rounded-lg border flex-shrink-0 transition cursor-pointer ${statusColors[sop.status]}`}
                        title="Klik untuk mengubah status pemeriksaan"
                      >
                        {sop.status}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* CERTIFICATE GENERATOR PANEL */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                {getCompliancePercentage() === 100 ? (
                  <div className="text-center space-y-4 max-w-xl mx-auto py-4">
                    <Award className="text-amber-500 w-16 h-16 mx-auto animate-pulse" />
                    <h3 className="text-lg font-bold text-slate-900">Sertifikat Kelayakan Halal Mandiri Siap Diterbitkan</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Luar biasa! Seluruh elemen standard HAS 23000 dan kepatuhan Fiqh Muamalah terverifikasi terpenuhi 100%. Masukkan nama penguji di bawah untuk mengunduh dokumen secara formal.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                      <input 
                        type="text" 
                        placeholder="Nama Lengkap Verifikator/Auditor"
                        value={certifiedName}
                        onChange={(e) => setCertifiedName(e.target.value)}
                        className="text-xs px-4 py-2 border border-slate-200 rounded-lg w-full sm:w-64 focus:outline-emerald-600"
                      />
                      <button
                        onClick={() => setCertificateGenerated(true)}
                        className="px-5 py-2 bg-emerald-800 hover:bg-emerald-950 text-white font-bold text-xs rounded-lg shadow-md transition whitespace-nowrap"
                      >
                        Terbitkan Sertifikat
                      </button>
                    </div>

                    {/* RENDER FORMAL CERTIFICATE IF REQUESTED */}
                    {certificateGenerated && (
                      <div className="mt-8 border-4 border-double border-emerald-800 p-8 rounded-xl bg-amber-50/20 text-left relative overflow-hidden shadow-lg font-mono">
                        {/* Background crest watermark overlay */}
                        <div className="absolute inset-0 opacity-[0.03] select-none pointer-events-none flex items-center justify-center">
                          <CheckCircle className="w-80 h-80" />
                        </div>

                        <div className="text-center space-y-1 mb-6">
                          <h4 className="font-bold text-sm tracking-widest text-emerald-800 uppercase">PIAGAM VERIFIKASI KEPATUHAN SYARIAH & HALAL</h4>
                          <h5 className="font-bold text-[10px] text-slate-500">EKOSISTEM FINTECH KULINER TAZKIA INTEGRASI</h5>
                          <div className="w-24 h-0.5 bg-emerald-800 mx-auto mt-2"></div>
                        </div>

                        <div className="text-xs space-y-3 leading-relaxed">
                          <p>
                            Diberikan dengan hormat kepada penanggung jawab platform:
                          </p>
                          <div className="border-b border-dashed border-slate-300 pb-1.5">
                            <span className="font-extrabold text-slate-900 text-sm tracking-wide block uppercase">
                              ALMAZ CHICKEN OS
                            </span>
                            <span className="text-[10px] text-slate-500">Penyedia: Siti Sarah Diningsih (Mahasiswi IAI Tazkia)</span>
                          </div>

                          <p>
                            Berdasarkan hasil uji kelayakan mandiri terotomasi tanggal <strong>21 Juni 2026</strong>, sistem Point Of Sale (POS), pencatatan audit bahan baku bertenaga AI, beserta standard jaminan halal gerai dinyatakan:
                          </p>

                          <div className="bg-emerald-800 text-white text-center py-2 rounded font-extrabold text-sm uppercase tracking-widest my-4">
                            LULUS VERIFIKASI 100% UNGGUL
                          </div>

                          <p>
                            Sesuai koridor fatwa Dewan Syariah Nasional (DSN-MUI) mengenai akad Syirkah serta bebas Riba semesta transaksi keuangan kuliner.
                          </p>
                        </div>

                        {/* Signatures section */}
                        <div className="grid grid-cols-2 gap-8 text-center text-[10px] mt-8 pt-6 border-t border-dashed border-slate-300">
                          <div>
                            <span className="text-slate-500 block">Pemberi Rekomendasi,</span>
                            <span className="font-extrabold text-slate-900 block mt-8">{certifiedName || 'Hamba Allah, M.E.'}</span>
                            <span className="text-[8px] text-slate-400 block mt-0.5">Auditor Eksternal</span>
                          </div>
                          <div>
                            <span className="text-slate-500 block">Pengembang & Penyelia Halal,</span>
                            <span className="font-extrabold text-emerald-800 block mt-8 font-serif italic">Siti Sarah Diningsih</span>
                            <span className="text-[8px] text-slate-400 block mt-0.5">IAI Tazkia Bogor</span>
                          </div>
                        </div>

                        <div className="mt-8 text-center">
                          <button 
                            onClick={() => window.print()}
                            className="inline-flex items-center text-[10px] font-bold text-slate-600 bg-white hover:bg-slate-100 px-3.5 py-1.5 border border-slate-200 rounded-lg shadow-sm"
                          >
                            <Printer className="w-3.5 h-3.5 mr-1.5" />
                            <span>Cetak Pengesahan</span>
                          </button>
                        </div>

                      </div>
                    )}

                  </div>
                ) : (
                  <div className="text-center p-6 space-y-2">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto" />
                    <h3 className="font-bold text-slate-600 text-sm">Sertifikat Kelayakan Terkunci</h3>
                    <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                      Sertifikat kelayakan formal dapat diterbitkan setelah Anda menyelesaikan segenap modul asesmen mandiri halal hingga meraih status compliance <strong>100% Terpenuhi</strong>.
                    </p>
                  </div>
                )}
              </div>

            </div>
          )}


          {/* TAB 5: AI CONSULTANT VIRTUAL CABINET CHATBOT */}
          {activeTab === 'chat' && (
            <div id="tab-panel-chat" className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:grid md:grid-cols-4 min-h-[500px]">
              
              {/* Question Suggestions bar */}
              <div className="p-5 border-b md:border-b-0 md:border-r border-slate-100 md:col-span-1 space-y-4 bg-slate-50/50">
                <div className="flex items-center space-x-2">
                  <BookOpen className="text-emerald-700 w-4.5 h-4.5" />
                  <h4 className="font-extrabold text-xs text-slate-900 tracking-wider uppercase">TOPIK ASISTENSI</h4>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Pilih klaster pertanyaan di bawah untuk merangsang asisten cerdas virtual Sarah membahas detil proyek:
                </p>

                <div className="space-y-2 md:pt-2">
                  {predefinedQuestions.map((q) => (
                    <button
                      key={q}
                      onClick={() => handleSendChat(q)}
                      className="w-full text-left p-2.5 text-[11px] font-semibold text-slate-700 hover:text-emerald-800 bg-white hover:bg-emerald-50/50 border border-slate-150 rounded-lg transition leading-snug shadow-sm flex items-start space-x-1.5"
                    >
                      <ChevronRight className="w-3 h-3 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>{q}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Viewport Area */}
              <div className="md:col-span-3 flex flex-col min-h-[460px] h-full bg-white relative">
                
                {/* Chat header bar */}
                <div className="p-4 px-6 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-800 flex items-center justify-center text-white">
                      <Sparkles className="w-4 h-4 text-emerald-300" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-xs text-slate-900">Sarah AI Counselor</h4>
                      <p className="text-[9px] text-emerald-600 font-bold tracking-wider uppercase">Online - Bertenaga Gemini 3.5 Flash</p>
                    </div>
                  </div>
                </div>

                {/* Chat History stack */}
                <div className="flex-grow p-6 overflow-y-auto space-y-4 max-h-[360px] text-xs">
                  {chatHistory.map((msg, idx) => {
                    const isBot = msg.sender === 'bot';
                    return (
                      <div 
                        key={idx} 
                        className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}
                      >
                        <div className={`max-w-[82%] px-4 py-3 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                          isBot 
                            ? 'bg-slate-100 text-slate-800 rounded-bl-none' 
                            : 'bg-emerald-800 text-white rounded-br-none shadow-sm'
                        }`}>
                          {msg.text}
                          <span className={`block text-[9px] mt-1.5 text-right ${isBot ? 'text-slate-400' : 'text-emerald-200'}`}>
                            {msg.timestamp.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {/* Typing loader component */}
                  {chatLoading && (
                    <div className="flex justify-start">
                      <div className="bg-slate-150 text-slate-600 px-4 py-2.5 rounded-2xl rounded-bl-none flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                      </div>
                    </div>
                  )}
                  <div ref={chatBottomRef}></div>
                </div>

                {/* Chat actions Footer form */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendChat(chatInput);
                  }}
                  className="p-4 border-t border-slate-100 flex items-center space-x-3.5"
                >
                  <input 
                    type="text" 
                    placeholder="Tanyakan mengenai korelasi Syariah Fintech dengan rekayasa Almaz OS..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    className="flex-grow text-xs px-4 py-2.5 border border-slate-200 bg-slate-50 focus:bg-white focus:outline-emerald-600 rounded-xl font-medium"
                    disabled={chatLoading}
                  />
                  <button 
                    type="submit"
                    disabled={!chatInput.trim() || chatLoading}
                    className="p-2.5 bg-emerald-850 text-white rounded-xl shadow hover:bg-emerald-900 transition flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

              </div>

            </div>
          )}

        </div>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-10 mt-auto border-t border-slate-800">
        <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="space-y-1">
            <div className="font-bold text-white flex items-center">
              <span className="bg-emerald-600 w-2 h-2 rounded-full mr-2"></span>
              Siti Sarah Diningsih — IAI Tazkia Alumnus Group Prototyping
            </div>
            <p className="text-[10px] text-slate-500">
              Pengembangan Almaz Chicken OS sebagai wujud pengabdian teknologi berbasis keuangan syariah bebas gharar, maysir, dan usury.
            </p>
          </div>
          <div className="flex space-x-4 text-[10px] uppercase font-mono font-bold tracking-widest text-slate-500">
            <span>Vite SPA Stack</span>
            <span>•</span>
            <span>Gemini Secure Proxy</span>
            <span>•</span>
            <span>HAS 23000 Checklist</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
