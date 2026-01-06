import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const menuLinks = [
    { name: "Beranda", href: "/" },
    { name: "Langganan", href: "/langganan" },
    { name: "Blog", href: "/blog" },
    { name: "Try Out", href: "/try-out" },
    { name: "Tentang", href: "/tentang" },
  ];

  const supportLinks = [
    { name: "FAQ", href: "/faq" },
    { name: "Panduan", href: "/panduan" },
    { name: "Kontak Support", href: "/support" },
    { name: "Kebijakan Privasi", href: "/privacy" },
    { name: "Syarat & Ketentuan", href: "/terms" },
  ];

  return (
    <footer
      className="w-full bg-white border-t border-slate-200 text-slate-600 px-8 py-16 md:px-16 md:py-16"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Grid Top */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex flex-col leading-tight">
              <span className="font-extrabold text-2xl text-[#279DDC]">
                AJARI
              </span>
              <span className="text-[13px] text-slate-500 font-medium">
                Platform Belajar Digital Seru
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-slate-500 max-w-xs">
              AJARI adalah platform interaktif untuk belajar CPNS, menyediakan
              latihan soal, simulasi CAT, dan materi lengkap untuk kesuksesan
              Anda.
            </p>

            {/* Socials */}
            <div className="flex space-x-3">
              {["Facebook", "Twitter", "Instagram", "YouTube"].map(
                (social, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label={social}
                    className="w-9 h-9 border border-slate-200 rounded-lg flex items-center justify-center hover:border-[#279DDC] hover:text-[#279DDC] transition-all duration-300"
                  >
                    <span className="text-xs font-semibold">
                      {social[0]}
                    </span>
                  </a>
                )
              )}
            </div>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Navigasi</h4>
            <div className="space-y-3">
              {menuLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.href}
                  className="block text-sm hover:text-[#279DDC] transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Bantuan</h4>
            <div className="space-y-3">
              {supportLinks.map((support, index) => (
                <Link
                  key={index}
                  to={support.href}
                  className="block text-sm hover:text-[#279DDC] transition-colors duration-200"
                >
                  {support.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">
              Dapatkan Update
            </h4>
            <p className="text-sm text-slate-500 mb-3">
              Langganan newsletter untuk mendapatkan tips dan update terbaru.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email Anda"
                className="flex-1 px-4 py-2 border border-slate-300 rounded-l-lg text-sm focus:outline-none focus:border-[#279DDC] transition-colors"
              />
              <button className="px-5 py-2 bg-[#279DDC] text-white rounded-r-lg text-sm font-medium hover:bg-[#2087ba] transition-colors">
                Kirim
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-slate-500 text-center md:text-left">
            © {new Date().getFullYear()} AJARI. Semua hak dilindungi. Made with ❤️
            in Indonesia.
          </div>

          <div className="flex items-center space-x-4 text-sm text-slate-500">
            <div className="flex items-center space-x-2">
              <span className="text-lg">🇮🇩</span>
              <span>Indonesia</span>
            </div>
            <span className="hidden md:block">•</span>
            <span>Platform Belajar Digital Seru</span>
          </div>
        </div>

        {/* Back to Top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 w-12 h-12 bg-[#279DDC] hover:bg-[#2087ba] text-white rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-110 z-50"
          aria-label="Kembali ke atas"
        >
          <svg
            className="w-6 h-6 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
