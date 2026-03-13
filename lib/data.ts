export interface Lead {
  id: string
  title: string
  company: string
  date: string
  source: string
  sourceUrl: string
  status: "new" | "followed_up" | "closed" | "not_relevant"
  aiStatus: "relevant" | "not_relevant"
  aiSummary: string
  safeSolution: string
  category: string
}

export const mockLeads: Lead[] = [
  {
    id: "1",
    title: "PT Maju Jaya Terkena Serangan Ransomware, Data Pelanggan Bocor",
    company: "PT Maju Jaya",
    date: "2024-03-12",
    source: "Kompas Cyber",
    sourceUrl: "https://example.com/news/1",
    status: "new",
    aiStatus: "relevant",
    aiSummary: "PT Maju Jaya mengalami serangan ransomware yang mengakibatkan kebocoran data 50.000 pelanggan. Perusahaan sedang melakukan investigasi dan recovery sistem.",
    safeSolution: "Tawarkan solusi endpoint protection dan backup recovery. Highlight fitur ransomware protection dan real-time threat detection.",
    category: "Cybersecurity"
  },
  {
    id: "2",
    title: "Bank Sentosa Tingkatkan Keamanan Digital Pasca Insiden Phishing",
    company: "Bank Sentosa",
    date: "2024-03-11",
    source: "Bisnis Indonesia",
    sourceUrl: "https://example.com/news/2",
    status: "new",
    aiStatus: "relevant",
    aiSummary: "Bank Sentosa mengumumkan peningkatan sistem keamanan setelah beberapa nasabah menjadi korban phishing. Bank berencana investasi besar di bidang cybersecurity.",
    safeSolution: "Tawarkan solusi email security dan anti-phishing training untuk karyawan. Sertakan demo threat simulation.",
    category: "Banking"
  },
  {
    id: "3",
    title: "Startup Fintech ABC Kehilangan Dana Rp 5M Akibat Hacker",
    company: "Fintech ABC",
    date: "2024-03-10",
    source: "Tech in Asia",
    sourceUrl: "https://example.com/news/3",
    status: "followed_up",
    aiStatus: "relevant",
    aiSummary: "Fintech ABC menjadi korban hacking dengan kerugian Rp 5 miliar. CEO mengakui kelemahan sistem keamanan dan berjanji melakukan upgrade.",
    safeSolution: "Tawarkan full security audit dan penetration testing. Follow up dengan managed security services.",
    category: "Fintech"
  },
  {
    id: "4",
    title: "E-commerce XYZ Hadapi Serangan DDoS Selama 3 Hari",
    company: "E-commerce XYZ",
    date: "2024-03-09",
    source: "Daily Tech",
    sourceUrl: "https://example.com/news/4",
    status: "closed",
    aiStatus: "relevant",
    aiSummary: "E-commerce XYZ mengalami downtime 3 hari akibat serangan DDoS masif. Kerugian diperkirakan mencapai Rp 10 miliar.",
    safeSolution: "Tawarkan DDoS protection dan CDN services. Highlight 24/7 SOC monitoring.",
    category: "E-commerce"
  },
  {
    id: "5",
    title: "Perusahaan Manufaktur Delta Rilis Produk Baru",
    company: "Manufaktur Delta",
    date: "2024-03-08",
    source: "Industri News",
    sourceUrl: "https://example.com/news/5",
    status: "new",
    aiStatus: "not_relevant",
    aiSummary: "Manufaktur Delta meluncurkan produk baru berupa mesin press otomatis. Tidak ada kaitan dengan kebutuhan cybersecurity.",
    safeSolution: "-",
    category: "Manufacturing"
  },
  {
    id: "6",
    title: "Rumah Sakit Omega Cari Vendor IT Security Setelah Data Breach",
    company: "RS Omega",
    date: "2024-03-08",
    source: "Health Tech Daily",
    sourceUrl: "https://example.com/news/6",
    status: "new",
    aiStatus: "relevant",
    aiSummary: "RS Omega mengalami data breach yang mempengaruhi 100.000 rekam medis pasien. Manajemen membuka tender untuk vendor keamanan IT.",
    safeSolution: "Tawarkan healthcare security compliance package. Sertakan HIPAA-like compliance dan data encryption solutions.",
    category: "Healthcare"
  },
  {
    id: "7",
    title: "Universitas Negeri Terkena Serangan Malware",
    company: "Universitas Negeri",
    date: "2024-03-07",
    source: "Education Post",
    sourceUrl: "https://example.com/news/7",
    status: "followed_up",
    aiStatus: "relevant",
    aiSummary: "Sistem akademik Universitas Negeri lumpuh akibat serangan malware. Ribuan mahasiswa tidak bisa mengakses portal.",
    safeSolution: "Tawarkan education sector security package dengan harga khusus. Include endpoint protection dan network security.",
    category: "Education"
  },
  {
    id: "8",
    title: "Perusahaan Logistik Beta Buka Cabang Baru",
    company: "Logistik Beta",
    date: "2024-03-06",
    source: "Bisnis Hari Ini",
    sourceUrl: "https://example.com/news/8",
    status: "new",
    aiStatus: "not_relevant",
    aiSummary: "Logistik Beta membuka 5 cabang baru di Jawa Timur. Ekspansi bisnis untuk meningkatkan jangkauan layanan.",
    safeSolution: "-",
    category: "Logistics"
  },
  {
    id: "9",
    title: "Pemerintah Kota Cyber Alami Kebocoran Data Warga",
    company: "Pemkot Cyber",
    date: "2024-03-05",
    source: "Kabar Daerah",
    sourceUrl: "https://example.com/news/9",
    status: "new",
    aiStatus: "relevant",
    aiSummary: "Data 500.000 warga Kota Cyber bocor ke dark web. Pemerintah kota sedang mencari solusi keamanan untuk mencegah kejadian serupa.",
    safeSolution: "Tawarkan government security solution dengan compliance framework. Include data protection dan citizen data encryption.",
    category: "Government"
  },
  {
    id: "10",
    title: "Asuransi Prima Tingkatkan Budget IT Security 200%",
    company: "Asuransi Prima",
    date: "2024-03-04",
    source: "Finance Weekly",
    sourceUrl: "https://example.com/news/10",
    status: "new",
    aiStatus: "relevant",
    aiSummary: "Asuransi Prima mengumumkan peningkatan budget IT security sebesar 200% setelah hampir menjadi korban cyber attack.",
    safeSolution: "Tawarkan comprehensive security assessment dan multi-year contract. Hot prospect dengan budget ready.",
    category: "Insurance"
  }
]

export const getLeadById = (id: string): Lead | undefined => {
  return mockLeads.find(lead => lead.id === id)
}

export const getStats = (leads: Lead[]) => {
  const today = new Date().toISOString().split('T')[0]
  const todayLeads = leads.filter(l => l.date === today)
  const relevantLeads = leads.filter(l => l.aiStatus === "relevant")
  const followedUp = leads.filter(l => l.status === "followed_up" || l.status === "closed")
  
  return {
    totalToday: todayLeads.length,
    totalRelevant: relevantLeads.length,
    totalFollowUp: followedUp.length,
    totalLeads: leads.length
  }
}
