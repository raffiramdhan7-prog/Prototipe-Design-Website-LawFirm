import { Link } from "react-router";
import { ArrowRight, Scale, FileText, Users, Award, Building2, Gavel, Briefcase } from "lucide-react";

export default function Home() {
  const stats = [
    { number: "1.200+", label: "Kasus Terselesaikan" },
    { number: "25+", label: "Advokat Spesialis" },
    { number: "95%", label: "Tingkat Keberhasilan" },
    { number: "15+", label: "Tahun Reputasi Teruji" },
  ];

  const practiceAreas = [
    {
      icon: Building2,
      title: "Hukum Korporasi & Investasi",
      description: "Pendampingan strategis untuk merger, akuisisi, joint ventures, dan compliance korporasi tingkat enterprise dengan standar internasional.",
    },
    {
      icon: Gavel,
      title: "Litigasi Perdata & Pidana Siber",
      description: "Representasi hukum agresif dalam sengketa perdata kompleks, pidana ekonomi, dan cybercrime dengan track record kemenangan tinggi.",
    },
    {
      icon: Briefcase,
      title: "Hubungan Industrial & Ketenagakerjaan",
      description: "Solusi hukum komprehensif untuk masalah ketenagakerjaan, PHK massal, dispute resolution, dan compliance UU Cipta Kerja.",
    },
  ];

  return (
    <div className="bg-[var(--off-white)]">
      {/* Hero Section */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl text-[var(--midnight-navy)] mb-4 md:mb-6 leading-tight">Perlindungan Hukum yang Berintegritas</h1>
            <p className="text-base md:text-lg text-[var(--dark-charcoal)] mb-6 md:mb-8 leading-relaxed">
              Kami memberikan layanan konsultasi korporasi ahli dan litigasi strategis untuk melindungi kepentingan bisnis Anda dengan pendekatan hukum yang tidak tertandingi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/kontak"
                className="bg-[var(--midnight-navy)] text-white px-8 py-4 hover:bg-[var(--navy-hover)] transition-colors inline-flex items-center gap-2"
              >
                Hubungi Advokat Kami
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/bidang-keahlian"
                className="border-2 border-[var(--brass-gold)] text-[var(--midnight-navy)] px-8 py-4 hover:bg-[var(--brass-gold)] hover:text-white transition-colors"
              >
                Pelajari Bidang Keahlian
              </Link>
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <img
              src="https://images.unsplash.com/photo-1589578527966-fdac0f44566c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxzY2FsZXMlMjBvZiUyMGp1c3RpY2UlMjBsZWdhbCUyMGxhd3xlbnwxfHx8fDE3ODA0NjY1NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Suryanegara & Partners Legal Team"
              className="w-full h-[300px] md:h-[600px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--midnight-navy)]/20 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Credentials & Badges */}
      <section className="bg-white py-8 border-y border-[var(--border)] overflow-hidden">
        <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-6 md:gap-4 opacity-60">
            <div className="flex items-center gap-2 md:gap-3">
              <Scale className="w-8 h-8 text-[var(--brass-gold)]" />
              <span className="text-sm font-medium text-[var(--dark-charcoal)]">PERADI</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8 text-[var(--brass-gold)]" />
              <span className="text-sm font-medium text-[var(--dark-charcoal)]">HKHPM</span>
            </div>
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-[var(--brass-gold)]" />
              <span className="text-sm font-medium text-[var(--dark-charcoal)]">AKPI</span>
            </div>
            <div className="flex items-center gap-3">
              <Building2 className="w-8 h-8 text-[var(--brass-gold)]" />
              <span className="text-sm font-medium text-[var(--dark-charcoal)]">ICC Indonesia</span>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-[var(--brass-gold)]" />
              <span className="text-sm font-medium text-[var(--dark-charcoal)]">IBA Member</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white border-2 border-[var(--brass-gold)] p-8 text-center hover:shadow-lg transition-shadow"
            >
              <div className="font-['Playfair_Display'] text-5xl text-[var(--brass-gold)] mb-3">
                {stat.number}
              </div>
              <div className="text-sm text-[var(--dark-charcoal)] font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1769740333462-9a63bfa914bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxidXNpbmVzcyUyMGF0dG9ybmV5cyUyMGNvcnBvcmF0ZSUyMG1lZXRpbmclMjBib2FyZHJvb218ZW58MXx8fHwxNzgwNDY2NTU3fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Strategic Legal Defense Meeting"
              className="w-full h-[300px] md:h-[500px] object-cover"
            />
          </div>
          <div>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[var(--midnight-navy)] mb-4 md:mb-6">
              Keadilan, Kepastian Hukum, dan Kepercayaan
            </h2>
            <p className="text-lg text-[var(--dark-charcoal)] mb-6 leading-relaxed">
              Suryanegara & Partners didirikan dengan misi memberikan perlindungan hukum terdepan untuk korporasi, BUMN, dan individu berprofil tinggi di Indonesia.
            </p>
            <p className="text-base text-[var(--muted-foreground)] mb-8 leading-relaxed">
              Dengan pengalaman lebih dari 15 tahun menangani kasus-kasus kompleks tingkat nasional dan internasional, kami memahami bahwa setiap keputusan hukum memiliki implikasi bisnis yang signifikan.
            </p>
            <Link
              to="/tentang-kami"
              className="inline-flex items-center gap-2 text-[var(--brass-gold)] font-medium hover:gap-4 transition-all"
            >
              Selengkapnya Tentang Kami
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Practice Areas Highlights */}
      <section className="bg-white py-12 md:py-20">
        <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[var(--midnight-navy)] mb-4">
              Bidang Keahlian Utama
            </h2>
            <p className="text-lg text-[var(--muted-foreground)]">
              Solusi hukum komprehensif untuk setiap tantangan bisnis Anda
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {practiceAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <div
                  key={index}
                  className="border border-[var(--border)] p-8 hover:border-[var(--brass-gold)] hover:shadow-lg transition-all group"
                >
                  <Icon className="w-12 h-12 text-[var(--brass-gold)] mb-6" />
                  <h3 className="font-['Playfair_Display'] text-2xl text-[var(--midnight-navy)] mb-4">
                    {area.title}
                  </h3>
                  <p className="text-[var(--muted-foreground)] mb-6 leading-relaxed">
                    {area.description}
                  </p>
                  <Link
                    to="/bidang-keahlian"
                    className="text-[var(--brass-gold)] font-medium inline-flex items-center gap-2 group-hover:gap-4 transition-all"
                  >
                    Pelajari Selengkapnya
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <div className="bg-white border-l-4 border-[var(--brass-gold)] p-6 md:p-10">
            <div className="text-6xl text-[var(--brass-gold)] mb-4">"</div>
            <p className="text-lg text-[var(--dark-charcoal)] italic mb-6 leading-relaxed">
              Tim Suryanegara & Partners memberikan pendampingan hukum yang luar biasa dalam proses merger perusahaan kami senilai Rp 2,5 triliun. Profesionalisme dan ketelitian mereka tidak tertandingi.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[var(--brass-gold)] flex items-center justify-center text-white font-bold">
                A
              </div>
              <div>
                <div className="font-medium text-[var(--midnight-navy)]">Direktur Utama</div>
                <div className="text-sm text-[var(--muted-foreground)]">PT Energi Nusantara Tbk</div>
              </div>
            </div>
          </div>
          <div className="bg-white border-l-4 border-[var(--brass-gold)] p-6 md:p-10">
            <div className="text-6xl text-[var(--brass-gold)] mb-4">"</div>
            <p className="text-lg text-[var(--dark-charcoal)] italic mb-6 leading-relaxed">
              Ketika perusahaan kami menghadapi sengketa korporasi kompleks, Suryanegara & Partners berhasil mempertahankan kepentingan kami dengan strategi litigasi yang sangat efektif.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[var(--brass-gold)] flex items-center justify-center text-white font-bold">
                B
              </div>
              <div>
                <div className="font-medium text-[var(--midnight-navy)]">General Counsel</div>
                <div className="text-sm text-[var(--muted-foreground)]">Multinational Technology Corporation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[var(--midnight-navy)] py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 hidden md:block">
          <div className="absolute top-10 right-20 w-64 h-64 border-2 border-[var(--brass-gold)] rotate-45"></div>
          <div className="absolute bottom-10 left-20 w-48 h-48 border-2 border-[var(--brass-gold)] rotate-12"></div>
        </div>
        <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 text-center relative z-10">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-white mb-4 md:mb-6">
            Butuh Perlindungan Hukum Strategis untuk Bisnis Anda?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Konsultasikan tantangan hukum Anda dengan para ahli terbaik di bidangnya
          </p>
          <Link
            to="/kontak"
            className="bg-[var(--brass-gold)] text-[var(--midnight-navy)] px-10 py-4 inline-flex items-center gap-3 hover:bg-[var(--gold-light)] transition-colors font-medium"
          >
            Jadwalkan Sesi Pertama
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
