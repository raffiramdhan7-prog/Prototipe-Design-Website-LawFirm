import { Outlet, Link } from "react-router";
import { Phone } from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Root() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      {/* Sticky Floating Contact Button */}
      <Link
        to="/kontak"
        className="fixed bottom-8 right-8 bg-[var(--brass-gold)] text-[var(--midnight-navy)] px-6 py-4 shadow-2xl hover:bg-[var(--gold-light)] transition-all flex items-center gap-3 group z-50"
      >
        <Phone className="w-5 h-5" />
        <span className="font-medium max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
          Hubungi Hotline Advokat
        </span>
      </Link>
    </div>
  );
}
