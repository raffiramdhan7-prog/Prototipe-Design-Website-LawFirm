import { Linkedin, Shield, Award, Lock, Scale } from "lucide-react";

export default function About() {
  const milestones = [
    { year: "2011", event: "Pendirian Suryanegara & Partners Law Office di Jakarta" },
    { year: "2015", event: "Ekspansi kantor kedua di Surabaya untuk melayani kawasan Jawa Timur" },
    { year: "2018", event: "Memenangkan kasus landmark senilai Rp 1,2 triliun dalam sengketa korporasi" },
    { year: "2021", event: "Dipercaya sebagai legal advisor untuk 15+ perusahaan multinasional" },
    { year: "2024", event: "Akreditasi sebagai Top Tier Law Firm oleh Legal500 Asia Pacific" },
    { year: "2026", event: "Mencapai 25+ advokat spesialis dengan total 1.200+ kasus terselesaikan" },
  ];

  const leadership = [
    {
      name: "Dr. Adisuryo Suryanegara, S.H., LL.M.",
      role: "Senior Managing Partner",
      credentials: "Harvard Law School LL.M. | 20+ Tahun Pengalaman",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Prof. Kartika Wijaya, S.H., Ph.D.",
      role: "Managing Partner - Litigation",
      credentials: "Universiteit Leiden Ph.D. | Certified Arbitrator",
      image: "https://images.unsplash.com/photo-1604904612715-47bf9d9bc670?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Budi Santoso, S.H., LL.M., MBA",
      role: "Managing Partner - Corporate",
      credentials: "Columbia Law School LL.M. | INSEAD MBA",
      image: "https://images.unsplash.com/photo-1718209881007-c0ecdfc00f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Diana Kusuma, S.H., LL.M.",
      role: "Senior Partner - IP & Technology",
      credentials: "Stanford Law School LL.M. | Technology Law Expert",
      image: "https://images.unsplash.com/photo-1573496130141-209d200cebd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMHBvcnRyYWl0JTIwY29ycG9yYXRlfGVufDF8fHx8MTc4MDQ2NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const values = [
    {
      icon: Shield,
      title: "Integritas Tanpa Batas",
      description: "Kami berkomitmen pada standar etika tertinggi dalam setiap representasi klien, tanpa toleransi terhadap praktik yang meragukan.",
    },
    {
      icon: Award,
      title: "Profesionalisme Mutlak",
      description: "Setiap kasus ditangani dengan keahlian teknis terbaik, riset mendalam, dan pendekatan strategis yang terukur.",
    },
    {
      icon: Lock,
      title: "Kerahasiaan Klien Terjamin",
      description: "Perlindungan informasi klien dengan protokol keamanan setara institusi keuangan global.",
    },
    {
      icon: Scale,
      title: "Keadilan Berkelanjutan",
      description: "Kami tidak hanya memenangkan kasus, tetapi memastikan solusi yang adil dan berkelanjutan untuk semua pihak.",
    },
  ];

  return (
    <div className="bg-[var(--off-white)]">
      {/* Hero */}
      <section className="relative h-[300px] md:h-[400px] flex items-center justify-center px-4 md:px-0">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1775144657626-29ff0a46ca90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsYXclMjBvZiUyMGp1c3RpY2UlMjBsZWdhbCUyMGxhd3xlbnwxfHx8fDE3ODA0NjY1NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="About Us Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[var(--midnight-navy)]/70"></div>
        </div>
        <div className="relative z-10 text-center">
          <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl text-white mb-4">
            Tentang Kami
          </h1>
          <p className="text-xl text-gray-300">
            Dedikasi terhadap keunggulan hukum sejak 2011
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="w-full max-w-[1200px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[var(--midnight-navy)] mb-4">
            Perjalanan Kami
          </h2>
          <p className="text-lg text-[var(--muted-foreground)]">
            Dari firma lokal hingga menjadi salah satu law office terkemuka di Indonesia
          </p>
        </div>
        <div className="space-y-8">
          {milestones.map((milestone, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-4 md:gap-8 items-start">
              <div className="flex-shrink-0 w-32">
                <div className="bg-[var(--brass-gold)] text-[var(--midnight-navy)] px-6 py-3 font-['Playfair_Display'] text-2xl text-center">
                  {milestone.year}
                </div>
              </div>
              <div className="flex-1 w-full bg-white border-l-4 border-[var(--brass-gold)] p-6">
                <p className="text-lg text-[var(--dark-charcoal)]">{milestone.event}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-white py-12 md:py-20">
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
            <div>
              <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[var(--midnight-navy)] mb-4 md:mb-6">
                Visi
              </h2>
              <p className="text-lg text-[var(--dark-charcoal)] leading-relaxed">
                Menjadi firma hukum terdepan di Indonesia yang dikenal secara internasional atas keunggulan dalam memberikan solusi hukum inovatif, strategis, dan berintegritas tinggi untuk kepentingan korporasi dan masyarakat.
              </p>
            </div>
            <div>
              <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[var(--midnight-navy)] mb-4 md:mb-6">
                Misi
              </h2>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="w-2 h-2 bg-[var(--brass-gold)] mt-2 flex-shrink-0"></div>
                  <p className="text-[var(--dark-charcoal)]">
                    Memberikan nasihat hukum yang akurat, komprehensif, dan strategis
                  </p>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 bg-[var(--brass-gold)] mt-2 flex-shrink-0"></div>
                  <p className="text-[var(--dark-charcoal)]">
                    Melindungi kepentingan klien dengan standar etika profesi tertinggi
                  </p>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 bg-[var(--brass-gold)] mt-2 flex-shrink-0"></div>
                  <p className="text-[var(--dark-charcoal)]">
                    Mengembangkan talenta hukum terbaik Indonesia melalui pembelajaran berkelanjutan
                  </p>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 bg-[var(--brass-gold)] mt-2 flex-shrink-0"></div>
                  <p className="text-[var(--dark-charcoal)]">
                    Berkontribusi pada pengembangan sistem hukum Indonesia yang lebih baik
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="w-full max-w-[1200px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[var(--midnight-navy)] mb-4">
            Kepemimpinan
          </h2>
          <p className="text-lg text-[var(--muted-foreground)]">
            Dipimpin oleh para ahli hukum berpengalaman internasional
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leadership.map((leader, index) => (
            <div key={index} className="bg-white border border-[var(--border)] overflow-hidden hover:border-[var(--brass-gold)] transition-all group">
              <div className="h-80 overflow-hidden">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="font-['Playfair_Display'] text-2xl text-[var(--midnight-navy)] mb-2">
                  {leader.name}
                </h3>
                <p className="text-[var(--brass-gold)] font-medium mb-3">
                  {leader.role}
                </p>
                <p className="text-sm text-[var(--muted-foreground)] mb-4">
                  {leader.credentials}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-[var(--midnight-navy)] hover:text-[var(--brass-gold)] transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm">LinkedIn Profile</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[var(--midnight-navy)] py-12 md:py-20">
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-white mb-4">
              Nilai-Nilai Kami
            </h2>
            <p className="text-xl text-gray-300">
              Prinsip yang memandu setiap tindakan kami
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white/5 border border-[var(--brass-gold)]/30 p-8 hover:bg-white/10 transition-all"
                >
                  <Icon className="w-12 h-12 text-[var(--brass-gold)] mb-6" />
                  <h3 className="font-['Playfair_Display'] text-2xl text-white mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
