import { Link } from "react-router";
import { Building2, Gavel, FileText, Users, Scale, TrendingDown, Shield, Lightbulb } from "lucide-react";

export default function PracticeAreas() {
  const practiceAreas = [
    {
      icon: Building2,
      title: "Hukum Korporasi & M&A",
      description: "Pendampingan menyeluruh untuk merger, akuisisi, joint ventures, due diligence, corporate governance, dan restructuring korporasi dengan standar internasional.",
      target: "Perusahaan Multinasional, BUMN, & Konglomerat",
    },
    {
      icon: Gavel,
      title: "Litigasi Komersial",
      description: "Representasi agresif dalam sengketa kontrak bisnis, perselisihan pemegang saham, fraud investigation, dan gugatan perdata kompleks tingkat pengadilan hingga kasasi.",
      target: "Korporasi, Institusi Keuangan, & Investor",
    },
    {
      icon: FileText,
      title: "Hak Kekayaan Intelektual (HAKI)",
      description: "Perlindungan dan enforcement trademark, patent, copyright, trade secrets, serta dispute resolution untuk pelanggaran IP di platform digital dan offline.",
      target: "Startup Teknologi, Creative Industry, & Brand Owner",
    },
    {
      icon: Users,
      title: "Hubungan Industrial & Ketenagakerjaan",
      description: "Solusi komprehensif untuk compliance UU Cipta Kerja, PHK massal, investigasi internal, perjanjian kerja eksekutif, dan sengketa PHI/PTUN.",
      target: "Perusahaan dengan 100+ Karyawan & HR Leaders",
    },
    {
      icon: Scale,
      title: "Arbitrase & Penyelesaian Sengketa",
      description: "Strategi dispute resolution melalui arbitrase domestik/internasional (BANI, SIAC, ICC), mediasi komersial, dan alternatif dispute resolution.",
      target: "Kontraktor, Developer, & Perusahaan Konstruksi",
    },
    {
      icon: TrendingDown,
      title: "Kepailitan & Restrukturisasi",
      description: "Pendampingan hukum dalam proses PKPU, kepailitan, debt restructuring, likuidasi perusahaan, dan perlindungan kreditor/debitor di Pengadilan Niaga.",
      target: "Perusahaan Distress, Kreditor, & Investor Restrukturisasi",
    },
  ];

  const metrics = [
    { number: "99%", label: "Kepatuhan Regulasi Perusahaan" },
    { number: "Rp 12T+", label: "Nilai Transaksi Korporasi yang Dikawal" },
    { number: "150+", label: "Kontrak Internasional Difasilitasi" },
    { number: "85%", label: "Kasus Litigasi Dimenangkan" },
  ];

  return (
    <div className="bg-[var(--off-white)]">
      {/* Hero */}
      <section className="relative h-[300px] md:h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1589994965851-a8f479c573a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxzY2FsZXMlMjBvZiUyMGp1c3RpY2UlMjBsZWdhbCUyMGxhd3xlbnwxfHx8fDE3ODA0NjY1NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Practice Areas Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[var(--midnight-navy)]/70"></div>
        </div>
        <div className="relative z-10 text-center max-w-3xl px-4 md:px-8">
          <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl text-white mb-4">
            Bidang Keahlian
          </h1>
          <p className="text-xl text-gray-300">
            Solusi hukum komprehensif untuk setiap tantangan bisnis Anda
          </p>
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section className="w-full max-w-[1200px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {practiceAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={index}
                className="bg-white border border-[var(--border)] p-8 hover:border-[var(--brass-gold)] hover:shadow-xl transition-all group"
              >
                <Icon className="w-14 h-14 text-[var(--brass-gold)] mb-6" />
                <h3 className="font-['Playfair_Display'] text-3xl text-[var(--midnight-navy)] mb-4">
                  {area.title}
                </h3>
                <p className="text-[var(--dark-charcoal)] mb-6 leading-relaxed">
                  {area.description}
                </p>
                <div className="bg-[var(--off-white)] border-l-2 border-[var(--brass-gold)] px-4 py-3 mb-6">
                  <div className="text-xs text-[var(--brass-gold)] font-medium mb-1">
                    COCOK UNTUK:
                  </div>
                  <div className="text-sm text-[var(--dark-charcoal)]">
                    {area.target}
                  </div>
                </div>
                <Link
                  to="/kontak"
                  className="bg-[var(--midnight-navy)] text-white px-6 py-3 inline-block hover:bg-[var(--navy-hover)] transition-colors"
                >
                  Ajukan Konsultasi Kasus
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Client Impact Metrics */}
      <section className="bg-[var(--midnight-navy)] py-12 md:py-20">
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-white mb-4">
              Dampak untuk Klien
            </h2>
            <p className="text-xl text-gray-300">
              Hasil terukur yang kami berikan untuk kepentingan bisnis Anda
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="bg-white/5 border-2 border-[var(--brass-gold)] p-8 text-center hover:bg-white/10 transition-all"
              >
                <div className="font-['Playfair_Display'] text-5xl text-[var(--brass-gold)] mb-3">
                  {metric.number}
                </div>
                <div className="text-sm text-white font-medium leading-tight">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="w-full max-w-[1200px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[var(--midnight-navy)] mb-4">
            Layanan Tambahan
          </h2>
          <p className="text-lg text-[var(--muted-foreground)]">
            Dukungan hukum holistik untuk kebutuhan spesifik Anda
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="bg-white border border-[var(--border)] p-6 hover:border-[var(--brass-gold)] transition-all">
            <Shield className="w-10 h-10 text-[var(--brass-gold)] mb-4" />
            <h4 className="font-['Playfair_Display'] text-xl text-[var(--midnight-navy)] mb-3">
              Compliance Audit
            </h4>
            <p className="text-sm text-[var(--muted-foreground)]">
              Audit kepatuhan regulasi menyeluruh untuk mitigasi risiko hukum perusahaan
            </p>
          </div>
          <div className="bg-white border border-[var(--border)] p-6 hover:border-[var(--brass-gold)] transition-all">
            <Lightbulb className="w-10 h-10 text-[var(--brass-gold)] mb-4" />
            <h4 className="font-['Playfair_Display'] text-xl text-[var(--midnight-navy)] mb-3">
              Legal Workshop
            </h4>
            <p className="text-sm text-[var(--muted-foreground)]">
              Training hukum korporasi untuk direksi, komisaris, dan manajemen senior
            </p>
          </div>
          <div className="bg-white border border-[var(--border)] p-6 hover:border-[var(--brass-gold)] transition-all">
            <FileText className="w-10 h-10 text-[var(--brass-gold)] mb-4" />
            <h4 className="font-['Playfair_Display'] text-xl text-[var(--midnight-navy)] mb-3">
              Contract Management
            </h4>
            <p className="text-sm text-[var(--muted-foreground)]">
              Sistem pengelolaan kontrak bisnis terpadu dengan review berkala
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
