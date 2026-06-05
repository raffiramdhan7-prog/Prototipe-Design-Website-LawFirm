import { Link, useLocation } from "react-router";
import { Scale } from "lucide-react";

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { label: "Beranda", path: "/" },
    { label: "Tentang Kami", path: "/tentang-kami" },
    { label: "Bidang Keahlian", path: "/bidang-keahlian" },
    { label: "Tim Advokat", path: "/tim-advokat" },
    { label: "Publikasi", path: "/publikasi" },
    { label: "Kontak", path: "/kontak" },
  ];

  return (
    <nav className="bg-white border-b border-[var(--border)] sticky top-0 z-50">
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
          <Link to="/" className="flex items-center gap-3">
            <Scale className="w-8 h-8 text-[var(--brass-gold)]" />
            <div>
              <div className="font-['Playfair_Display'] text-xl text-[var(--midnight-navy)]">
                Suryanegara & Partners
              </div>
              <div className="text-xs text-[var(--brass-gold)] tracking-wide">
                LAW OFFICE
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-4 md:gap-8 w-full md:w-auto overflow-x-auto md:overflow-x-visible pb-2 md:pb-0">
            <div className="flex items-center gap-4 md:gap-8 min-w-max">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm transition-colors whitespace-nowrap ${
                    location.pathname === item.path
                      ? "text-[var(--brass-gold)]"
                      : "text-[var(--dark-charcoal)] hover:text-[var(--brass-gold)]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <button className="bg-[var(--midnight-navy)] text-white px-4 md:px-6 py-2 md:py-3 hover:border-2 hover:border-[var(--brass-gold)] transition-all whitespace-nowrap text-sm md:text-base">
                Jadwalkan Konsultasi
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
