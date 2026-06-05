import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    namaLengkap: "",
    namaPerusahaan: "",
    emailBisnis: "",
    nomorWhatsApp: "",
    kategoriKasus: "",
    deskripsiMasalah: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Terima kasih! Tim advokat kami akan segera menghubungi Anda.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-[var(--off-white)]">
      {/* Hero */}
      <section className="relative h-[300px] md:h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FsZXMlMjBvZiUyMGp1c3RpY2UlMjBsZWdhbCUyMGxhd3xlbnwxfHx8fDE3ODA0NjY1NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Contact Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[var(--midnight-navy)]/70"></div>
        </div>
        <div className="relative z-10 text-center max-w-3xl px-4 md:px-8">
          <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl text-white mb-4">
            Hubungi Kami
          </h1>
          <p className="text-xl text-gray-300">
            Jadwalkan konsultasi dengan tim advokat kami hari ini
          </p>
        </div>
      </section>

      {/* Contact Form & Information */}
      <section className="w-full max-w-[1200px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Left: Form */}
          <div className="bg-white border border-[var(--border)] p-6 md:p-10 order-2 lg:order-1">
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[var(--midnight-navy)] mb-4 md:mb-6">
              Ajukan Konsultasi
            </h2>
            <p className="text-[var(--muted-foreground)] mb-8">
              Isi formulir di bawah ini dan tim kami akan segera menghubungi Anda untuk menjadwalkan pertemuan konsultasi.
            </p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[var(--dark-charcoal)] mb-2">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="namaLengkap"
                  value={formData.namaLengkap}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[var(--border)] focus:outline-none focus:border-[var(--brass-gold)]"
                  placeholder="Masukkan nama lengkap Anda"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--dark-charcoal)] mb-2">
                  Nama Perusahaan (Opsional)
                </label>
                <input
                  type="text"
                  name="namaPerusahaan"
                  value={formData.namaPerusahaan}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-[var(--border)] focus:outline-none focus:border-[var(--brass-gold)]"
                  placeholder="PT. Nama Perusahaan Anda"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--dark-charcoal)] mb-2">
                  Email Bisnis <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="emailBisnis"
                  value={formData.emailBisnis}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[var(--border)] focus:outline-none focus:border-[var(--brass-gold)]"
                  placeholder="email@perusahaan.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--dark-charcoal)] mb-2">
                  Nomor WhatsApp Aktif <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="nomorWhatsApp"
                  value={formData.nomorWhatsApp}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[var(--border)] focus:outline-none focus:border-[var(--brass-gold)]"
                  placeholder="+62 812-3456-7890"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--dark-charcoal)] mb-2">
                  Kategori Kasus <span className="text-red-500">*</span>
                </label>
                <select
                  name="kategoriKasus"
                  value={formData.kategoriKasus}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[var(--border)] focus:outline-none focus:border-[var(--brass-gold)] bg-white"
                >
                  <option value="">Pilih kategori kasus</option>
                  <option value="korporasi">Hukum Korporasi & M&A</option>
                  <option value="perdata">Litigasi Perdata</option>
                  <option value="ketenagakerjaan">Hubungan Industrial & Ketenagakerjaan</option>
                  <option value="kepailitan">Kepailitan & Restrukturisasi</option>
                  <option value="ip">Hak Kekayaan Intelektual</option>
                  <option value="arbitrase">Arbitrase & Dispute Resolution</option>
                  <option value="lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--dark-charcoal)] mb-2">
                  Deskripsi Masalah Singkat <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="deskripsiMasalah"
                  value={formData.deskripsiMasalah}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-[var(--border)] focus:outline-none focus:border-[var(--brass-gold)] resize-none"
                  placeholder="Jelaskan secara singkat permasalahan hukum yang Anda hadapi..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[var(--midnight-navy)] text-white px-8 py-4 hover:bg-[var(--navy-hover)] transition-colors font-medium"
              >
                Ajukan Pertemuan Terjadwal
              </button>

              <p className="text-xs text-[var(--muted-foreground)] text-center">
                Dengan mengirimkan formulir ini, Anda menyetujui{" "}
                <a href="#" className="text-[var(--brass-gold)] hover:underline">
                  Kebijakan Privasi
                </a>{" "}
                kami
              </p>
            </form>
          </div>

          {/* Right: Information */}
          <div className="space-y-6 md:space-y-8 order-1 lg:order-2">
            {/* Jakarta Office */}
            <div className="bg-white border border-[var(--border)] p-6 md:p-8">
              <h3 className="font-['Playfair_Display'] text-xl md:text-2xl text-[var(--midnight-navy)] mb-4 md:mb-6">
                Kantor Jakarta (Pusat)
              </h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-[var(--brass-gold)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-[var(--dark-charcoal)] leading-relaxed">
                      Pacific Century Place Tower<br />
                      SCBD Lot 10, Level 45<br />
                      Jl. Jend. Sudirman Kav. 52-53<br />
                      Jakarta Selatan 12190
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-[var(--brass-gold)] flex-shrink-0" />
                  <div>
                    <p className="text-[var(--dark-charcoal)]">+62 21 5790 8888</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Hotline Advokat</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-[var(--brass-gold)] flex-shrink-0" />
                  <div>
                    <p className="text-[var(--dark-charcoal)]">info@suryanegara.law</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Email Resmi</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock className="w-6 h-6 text-[var(--brass-gold)] flex-shrink-0" />
                  <div>
                    <p className="text-[var(--dark-charcoal)]">Senin - Jumat: 09:00 - 18:00</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Sabtu: 09:00 - 14:00 (By Appointment)</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 h-48 bg-gray-200 flex items-center justify-center">
                <MapPin className="w-12 h-12 text-gray-400" />
                <p className="text-sm text-gray-500 ml-2">Google Maps Placeholder</p>
              </div>
            </div>

            {/* Surabaya Office */}
            <div className="bg-white border border-[var(--border)] p-6 md:p-8">
              <h3 className="font-['Playfair_Display'] text-xl md:text-2xl text-[var(--midnight-navy)] mb-4 md:mb-6">
                Kantor Surabaya
              </h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-[var(--brass-gold)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-[var(--dark-charcoal)] leading-relaxed">
                      Pakuwon Center<br />
                      Jl. Embong Malang No. 1-5, Unit 21A<br />
                      Tegalsari, Surabaya 60261
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-[var(--brass-gold)] flex-shrink-0" />
                  <div>
                    <p className="text-[var(--dark-charcoal)]">+62 31 9988 7766</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Hotline Surabaya</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-[var(--brass-gold)] flex-shrink-0" />
                  <div>
                    <p className="text-[var(--dark-charcoal)]">surabaya@suryanegara.law</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Email Kantor Surabaya</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-[var(--midnight-navy)] text-white p-6 md:p-8">
              <MessageSquare className="w-10 md:w-12 h-10 md:h-12 text-[var(--brass-gold)] mb-4" />
              <h3 className="font-['Playfair_Display'] text-xl md:text-2xl mb-4">
                Konsultasi Darurat 24/7
              </h3>
              <p className="text-gray-300 mb-6">
                Untuk kasus mendesak yang memerlukan penanganan segera, hubungi hotline darurat kami
              </p>
              <a
                href="tel:+6281234567890"
                className="bg-[var(--brass-gold)] text-[var(--midnight-navy)] px-6 py-3 inline-block hover:bg-[var(--gold-light)] transition-colors font-medium"
              >
                Hubungi Hotline Advokat
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
