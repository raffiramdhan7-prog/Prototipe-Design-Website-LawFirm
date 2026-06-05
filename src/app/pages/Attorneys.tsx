import { useState } from "react";
import { Linkedin, Award } from "lucide-react";

export default function Attorneys() {
  const [activeFilter, setActiveFilter] = useState("Semua");

  const filters = ["Semua", "Partners", "Senior Associates", "Associates", "Of Counsel"];

  const attorneys = [
    {
      name: "Dr. Adisuryo Suryanegara, S.H., LL.M.",
      position: "Senior Managing Partner",
      expertise: ["Corporate M&A", "Arbitration", "Investment Law"],
      category: "Partners",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Prof. Kartika Wijaya, S.H., Ph.D.",
      position: "Managing Partner - Litigation",
      expertise: ["Commercial Litigation", "Dispute Resolution", "Arbitration"],
      category: "Partners",
      image: "https://images.unsplash.com/photo-1604904612715-47bf9d9bc670?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Budi Santoso, S.H., LL.M., MBA",
      position: "Managing Partner - Corporate",
      expertise: ["Corporate Law", "Banking & Finance", "Capital Markets"],
      category: "Partners",
      image: "https://images.unsplash.com/photo-1718209881007-c0ecdfc00f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Diana Kusuma, S.H., LL.M.",
      position: "Senior Partner - IP & Technology",
      expertise: ["Intellectual Property", "Technology Law", "Data Privacy"],
      category: "Partners",
      image: "https://images.unsplash.com/photo-1573496130141-209d200cebd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Reza Firmansyah, S.H., LL.M.",
      position: "Senior Associate - Employment Law",
      expertise: ["Labor Law", "Employment Disputes", "Industrial Relations"],
      category: "Senior Associates",
      image: "https://images.unsplash.com/photo-1589386417686-0d34b5903d23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Siti Nurhaliza, S.H.",
      position: "Senior Associate - Insolvency",
      expertise: ["Bankruptcy", "Restructuring", "Creditor Rights"],
      category: "Senior Associates",
      image: "https://images.unsplash.com/photo-1573496130141-209d200cebd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Ahmad Hidayat, S.H.",
      position: "Associate - Corporate Compliance",
      expertise: ["Regulatory Compliance", "Corporate Governance", "Risk Management"],
      category: "Associates",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Linda Maharani, S.H.",
      position: "Associate - Contract Law",
      expertise: ["Contract Drafting", "Commercial Transactions", "Negotiation"],
      category: "Associates",
      image: "https://images.unsplash.com/photo-1604904612715-47bf9d9bc670?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Prof. Dr. Andi Hamzah, S.H., M.H.",
      position: "Of Counsel - Criminal Law",
      expertise: ["White Collar Crime", "Criminal Defense", "Investigation"],
      category: "Of Counsel",
      image: "https://images.unsplash.com/photo-1718209881007-c0ecdfc00f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const filteredAttorneys =
    activeFilter === "Semua"
      ? attorneys
      : attorneys.filter((attorney) => attorney.category === activeFilter);

  return (
    <div className="bg-[var(--off-white)]">
      {/* Hero */}
      <section className="relative h-[300px] md:h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1777264935754-aa53096c2d68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxidXNpbmVzcyUyMGF0dG9ybmV5cyUyMGNvcnBvcmF0ZSUyMG1lZXRpbmclMjBib2FyZHJvb218ZW58MXx8fHwxNzgwNDY2NTU3fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Attorneys Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[var(--midnight-navy)]/70"></div>
        </div>
        <div className="relative z-10 text-center max-w-3xl px-4 md:px-8">
          <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl text-white mb-4">
            Tim Advokat
          </h1>
          <p className="text-xl text-gray-300">
            Didukung oleh Advokat Spesialis dan Praktisi Hukum Senior Berpengalaman
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-white border-b border-[var(--border)] sticky top-[72px] z-40">
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 py-4 md:py-6 overflow-x-auto">
          <div className="flex gap-2 md:gap-4 justify-start md:justify-center min-w-max pb-2 md:pb-0">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 md:px-6 py-2 md:py-3 text-sm md:text-base transition-all ${
                  activeFilter === filter
                    ? "bg-[var(--midnight-navy)] text-white"
                    : "bg-white border border-[var(--border)] text-[var(--dark-charcoal)] hover:border-[var(--brass-gold)]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Attorney Grid */}
      <section className="w-full max-w-[1200px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredAttorneys.map((attorney, index) => (
            <div
              key={index}
              className="bg-white border border-[var(--border)] overflow-hidden hover:border-[var(--brass-gold)] hover:shadow-xl transition-all group"
            >
              <div className="h-80 overflow-hidden">
                <img
                  src={attorney.image}
                  alt={attorney.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="font-['Playfair_Display'] text-xl text-[var(--midnight-navy)] mb-2 leading-tight">
                  {attorney.name}
                </h3>
                <p className="text-[var(--brass-gold)] font-medium text-sm mb-4">
                  {attorney.position}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {attorney.expertise.map((exp, expIndex) => (
                    <span
                      key={expIndex}
                      className="bg-[var(--off-white)] text-[var(--dark-charcoal)] text-xs px-3 py-1 border border-[var(--border)]"
                    >
                      {exp}
                    </span>
                  ))}
                </div>
                <a
                  href="#"
                  className="text-[var(--midnight-navy)] hover:text-[var(--brass-gold)] transition-colors text-sm font-medium inline-flex items-center gap-2"
                >
                  <Linkedin className="w-4 h-4" />
                  Lihat Profil Hukum Lengkap
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Credentials */}
      <section className="bg-[var(--midnight-navy)] py-12 md:py-20">
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-white mb-4">
              Kredensial Profesional
            </h2>
            <p className="text-xl text-gray-300">
              Tim kami memiliki kualifikasi dan sertifikasi internasional
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white/5 border border-[var(--brass-gold)]/30 p-8">
              <Award className="w-12 h-12 text-[var(--brass-gold)] mb-4" />
              <h3 className="font-['Playfair_Display'] text-2xl text-white mb-3">
                Pendidikan Global
              </h3>
              <p className="text-gray-300 mb-4">
                Alumni dari universitas ternama:
              </p>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>• Harvard Law School</li>
                <li>• Stanford Law School</li>
                <li>• Columbia Law School</li>
                <li>• Universiteit Leiden</li>
                <li>• Universitas Indonesia</li>
              </ul>
            </div>
            <div className="bg-white/5 border border-[var(--brass-gold)]/30 p-8">
              <Award className="w-12 h-12 text-[var(--brass-gold)] mb-4" />
              <h3 className="font-['Playfair_Display'] text-2xl text-white mb-3">
                Sertifikasi Profesional
              </h3>
              <p className="text-gray-300 mb-4">
                Certified di berbagai bidang:
              </p>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>• Certified Arbitrator (BANI)</li>
                <li>• Chartered Secretary</li>
                <li>• Corporate Governance Expert</li>
                <li>• Data Privacy Professional</li>
                <li>• Insolvency Practitioner</li>
              </ul>
            </div>
            <div className="bg-white/5 border border-[var(--brass-gold)]/30 p-8">
              <Award className="w-12 h-12 text-[var(--brass-gold)] mb-4" />
              <h3 className="font-['Playfair_Display'] text-2xl text-white mb-3">
                Publikasi & Riset
              </h3>
              <p className="text-gray-300 mb-4">
                Kontribusi akademis:
              </p>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>• 15+ Buku Hukum Diterbitkan</li>
                <li>• 50+ Jurnal Internasional</li>
                <li>• Speaker di Konferensi Global</li>
                <li>• Dosen Tamu di Universitas</li>
                <li>• Legal Analyst Media Nasional</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
