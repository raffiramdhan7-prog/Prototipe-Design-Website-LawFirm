import { useState } from "react";
import { Clock, Search, BookOpen, FileText, Newspaper } from "lucide-react";

export default function Publications() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const categories = ["Semua", "Opini Hukum", "Regulasi Baru", "Analisis Kasus", "Tax Update"];

  const articles = [
    {
      title: "Analisis Implikasi Hukum Pajak dan Ketenagakerjaan terhadap UU Cipta Kerja Terbaru 2026",
      category: "Regulasi Baru",
      readTime: "15 menit",
      date: "28 Mei 2026",
      excerpt: "Perubahan mendasar dalam regulasi ketenagakerjaan dan perpajakan yang wajib dipahami oleh setiap korporasi di Indonesia untuk memastikan kepatuhan penuh.",
      image: "https://images.unsplash.com/photo-1779700210487-a01758a3c55a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGF0dG9ybmV5cyUyMGNvcnBvcmF0ZSUyMG1lZXRpbmclMjBib2FyZHJvb218ZW58MXx8fHwxNzgwNDY2NTU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Panduan Lengkap Corporate Governance untuk Perusahaan Terbuka",
      category: "Opini Hukum",
      readTime: "12 menit",
      date: "20 Mei 2026",
      excerpt: "Best practices dalam penerapan tata kelola korporasi yang baik sesuai regulasi OJK dan standar internasional untuk perusahaan publik.",
      image: "https://images.unsplash.com/photo-1777264935754-aa53096c2d68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxidXNpbmVzcyUyMGF0dG9ybmV5cyUyMGNvcnBvcmF0ZSUyMG1lZXRpbmclMjBib2FyZHJvb218ZW58MXx8fHwxNzgwNDY2NTU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Strategi Mitigasi Risiko dalam Merger & Akuisisi Lintas Negara",
      category: "Analisis Kasus",
      readTime: "18 menit",
      date: "15 Mei 2026",
      excerpt: "Studi kasus dan strategi hukum untuk memastikan transaksi M&A internasional berjalan lancar dengan risiko minimal.",
      image: "https://images.unsplash.com/photo-1758518730037-a16581a040e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMGF0dG9ybmV5cyUyMGNvcnBvcmF0ZSUyMG1lZXRpbmclMjBib2FyZHJvb218ZW58MXx8fHwxNzgwNDY2NTU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Update Perpajakan 2026: PPh Pasal 21 dan Insentif Pajak Startup",
      category: "Tax Update",
      readTime: "10 menit",
      date: "10 Mei 2026",
      excerpt: "Penjelasan detail mengenai perubahan ketentuan PPh Pasal 21 dan skema insentif pajak baru untuk perusahaan teknologi dan startup.",
      image: "https://images.unsplash.com/photo-1769740333462-9a63bfa914bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxidXNpbmVzcyUyMGF0dG9ybmV5cyUyMGNvcnBvcmF0ZSUyMG1lZXRpbmclMjBib2FyZHJvb218ZW58MXx8fHwxNzgwNDY2NTU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Perlindungan Data Pribadi: Kewajiban Perusahaan di Era UU PDP",
      category: "Regulasi Baru",
      readTime: "14 menit",
      date: "5 Mei 2026",
      excerpt: "Panduan compliance UU Perlindungan Data Pribadi untuk perusahaan, termasuk kewajiban hukum dan sanksi yang harus diantisipasi.",
      image: "https://images.unsplash.com/photo-1779700210487-a01758a3c55a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGF0dG9ybmV5cyUyMGNvcnBvcmF0ZSUyMG1lZXRpbmclMjBib2FyZHJvb218ZW58MXx8fHwxNzgwNDY2NTU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Arbitrase vs Litigasi: Memilih Forum Penyelesaian Sengketa Bisnis",
      category: "Opini Hukum",
      readTime: "11 menit",
      date: "1 Mei 2026",
      excerpt: "Analisis komparatif antara arbitrase dan litigasi dalam konteks sengketa bisnis, beserta rekomendasi pemilihan forum yang tepat.",
      image: "https://images.unsplash.com/photo-1777264935754-aa53096c2d68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxidXNpbmVzcyUyMGF0dG9ybmV5cyUyMGNvcnBvcmF0ZSUyMG1lZXRpbmclMjBib2FyZHJvb218ZW58MXx8fHwxNzgwNDY2NTU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const filteredArticles = articles.filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Semua" || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredArticle = articles[0];

  return (
    <div className="bg-[var(--off-white)]">
      {/* Hero */}
      <section className="relative h-[300px] md:h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb250cmFjdCUyMHNpZ25pbmclMjBsZWdhbCUyMHBhcGVycyUyMGJ1c2luZXNzJTIwZG9jdW1lbnRzfGVufDF8fHx8MTc4MDU0MTM2NXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Publications Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[var(--midnight-navy)]/70"></div>
        </div>
        <div className="relative z-10 text-center max-w-3xl px-4 md:px-8">
          <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl text-white mb-4">
            Publikasi & Edukasi
          </h1>
          <p className="text-xl text-gray-300">
            Insight hukum terkini untuk membantu Anda membuat keputusan bisnis yang tepat
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="bg-white border-b border-[var(--border)]">
        <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 py-6 md:py-8">
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center">
            <div className="w-full md:flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-foreground)]" />
              <input
                type="text"
                placeholder="Cari artikel, topik hukum, atau kata kunci..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-[var(--border)] focus:outline-none focus:border-[var(--brass-gold)]"
              />
            </div>
            <div className="flex gap-2 md:gap-3 w-full overflow-x-auto pb-2 md:pb-0">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-3 text-sm transition-all ${
                    selectedCategory === category
                      ? "bg-[var(--midnight-navy)] text-white"
                      : "bg-white border border-[var(--border)] text-[var(--dark-charcoal)] hover:border-[var(--brass-gold)]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="w-full max-w-[1200px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="bg-white border border-[var(--border)] overflow-hidden hover:border-[var(--brass-gold)] hover:shadow-xl transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="h-[250px] lg:h-[400px]">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-[var(--brass-gold)] text-white text-xs px-4 py-1 font-medium">
                  FEATURED
                </span>
                <span className="text-[var(--brass-gold)] text-sm font-medium">
                  {featuredArticle.category}
                </span>
              </div>
              <h2 className="font-['Playfair_Display'] text-2xl md:text-4xl text-[var(--midnight-navy)] mb-4 leading-tight">
                {featuredArticle.title}
              </h2>
              <p className="text-[var(--dark-charcoal)] mb-6 leading-relaxed">
                {featuredArticle.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-[var(--muted-foreground)] mb-6">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {featuredArticle.readTime}
                </div>
                <span>•</span>
                <span>{featuredArticle.date}</span>
              </div>
              <button className="bg-[var(--midnight-navy)] text-white px-8 py-3 hover:bg-[var(--navy-hover)] transition-colors inline-flex items-center gap-2 self-start">
                <BookOpen className="w-5 h-5" />
                Baca Artikel Lengkap
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="w-full max-w-[1200px] mx-auto px-4 md:px-8 pb-12 md:pb-20">
        <div className="mb-6 md:mb-8">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[var(--midnight-navy)]">
            Artikel Terbaru
          </h2>
        </div>
        {filteredArticles.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="w-16 h-16 text-[var(--muted-foreground)] mx-auto mb-4" />
            <p className="text-lg text-[var(--muted-foreground)]">
              Tidak ada artikel yang ditemukan untuk pencarian Anda
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredArticles.map((article, index) => (
              <div
                key={index}
                className="bg-white border border-[var(--border)] overflow-hidden hover:border-[var(--brass-gold)] hover:shadow-lg transition-all group"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-[var(--off-white)] text-[var(--brass-gold)] text-xs px-3 py-1 border border-[var(--brass-gold)]">
                      {article.category}
                    </span>
                  </div>
                  <h3 className="font-['Playfair_Display'] text-xl text-[var(--midnight-navy)] mb-3 leading-tight line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[var(--muted-foreground)] mb-4 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-[var(--muted-foreground)] mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </div>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>
                  <button className="text-[var(--brass-gold)] font-medium text-sm hover:text-[var(--midnight-navy)] transition-colors">
                    Baca Selengkapnya →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter CTA */}
      <section className="bg-[var(--midnight-navy)] py-12 md:py-20">
        <div className="w-full max-w-[800px] mx-auto px-4 md:px-8 text-center">
          <Newspaper className="w-12 md:w-16 h-12 md:h-16 text-[var(--brass-gold)] mx-auto mb-4 md:mb-6" />
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-white mb-4">
            Dapatkan Update Hukum Terbaru
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Berlangganan newsletter kami untuk mendapatkan analisis hukum, regulasi terbaru, dan insight eksklusif langsung ke inbox Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Email bisnis Anda"
              className="flex-1 px-6 py-4 focus:outline-none"
            />
            <button className="bg-[var(--brass-gold)] text-[var(--midnight-navy)] px-8 py-4 hover:bg-[var(--gold-light)] transition-colors font-medium">
              Berlangganan
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
