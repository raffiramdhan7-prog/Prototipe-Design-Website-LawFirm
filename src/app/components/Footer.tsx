import { Scale, Linkedin, Youtube, MapPin, Mail, Phone } from "lucide-react";
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-[var(--dark-charcoal)] text-white">
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Scale className="w-8 h-8 text-[var(--brass-gold)]" />
              <div>
                <div className="font-['Playfair_Display'] text-lg">
                  Suryanegara & Partners
                </div>
                <div className="text-xs text-[var(--brass-gold)] tracking-wide">
                  LAW OFFICE
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Perlindungan hukum mutlak dengan integritas tanpa kompromi untuk
              kepentingan bisnis dan korporasi Anda.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 border border-[var(--brass-gold)] flex items-center justify-center hover:bg-[var(--brass-gold)] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-[var(--brass-gold)] flex items-center justify-center hover:bg-[var(--brass-gold)] transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-4 text-[var(--brass-gold)]">
              Navigasi
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-sm text-gray-400 hover:text-[var(--brass-gold)] transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/tentang-kami" className="text-sm text-gray-400 hover:text-[var(--brass-gold)] transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/bidang-keahlian" className="text-sm text-gray-400 hover:text-[var(--brass-gold)] transition-colors">
                  Bidang Keahlian
                </Link>
              </li>
              <li>
                <Link to="/tim-advokat" className="text-sm text-gray-400 hover:text-[var(--brass-gold)] transition-colors">
                  Tim Advokat
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-4 text-[var(--brass-gold)]">
              Kantor Jakarta
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--brass-gold)] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-400">
                  Pacific Century Place Tower<br />
                  SCBD Lot 10, Jakarta Selatan<br />
                  DKI Jakarta 12190
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[var(--brass-gold)]" />
                <p className="text-sm text-gray-400">+62 21 5790 8888</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-4 text-[var(--brass-gold)]">
              Kantor Surabaya
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--brass-gold)] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-400">
                  Pakuwon Center<br />
                  Jl. Embong Malang No. 1-5<br />
                  Surabaya 60261
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[var(--brass-gold)]" />
                <p className="text-sm text-gray-400">info@suryanegara.law</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 mt-8 md:mt-0">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-4 md:gap-0 text-center md:text-left">
            <p className="text-sm text-gray-500">
              © 2026 Suryanegara & Partners Law Office. Hak Cipta Dilindungi.
            </p>
            <p className="text-xs text-gray-600 max-w-2xl">
              Website ini hanya untuk tujuan informasi dan tidak merupakan nasihat
              hukum formal. Konsultasikan masalah hukum Anda dengan advokat kami.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
