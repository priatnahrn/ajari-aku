import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CheckCircle2 } from "lucide-react";

function Langganan() {
  const plans = [
    {
      title: "12 Bulan",
      oldPrice: "Rp 4.200.000",
      price: "Rp 179.000",
      desc: "Akses penuh ke semua fitur AJARI, setara Rp 14.916/bulan.",
      features: [
        "Akses 2000+ Soal & Pembahasan Lengkap",
        "Simulasi CAT Resmi Tanpa Batas",
        "Analisis & Rekomendasi Belajar AI",
        "Grup Komunitas Belajar Aktif",
        "Free Webinar & Tryout Eksklusif",
        "Diskon Spesial untuk Bootcamp",
      ],
      highlight: false,
      buttonText: "Langganan 12 Bulan",
    },
    {
      title: "6 Bulan",
      oldPrice: "Rp 2.100.000",
      price: "Rp 99.000",
      desc: "Paket paling hemat & populer, setara Rp 16.500/bulan.",
      features: [
        "Akses 2000+ Soal & Pembahasan Lengkap",
        "Simulasi CAT Real Time",
        "Analisis & Progress Otomatis",
        "Grup Komunitas Belajar Aktif",
        "Free Webinar 6x",
        "Diskon untuk Bootcamp",
      ],
      highlight: true,
      buttonText: "Langganan 6 Bulan",
    },
    {
      title: "1 Bulan",
      oldPrice: "Rp 350.000",
      price: "Rp 29.000",
      desc: "Akses semua fitur AJARI selama 30 hari.",
      features: [
        "Akses Semua Materi & Soal",
        "Simulasi CAT Harian",
        "Analisis Hasil Latihan",
        "Komunitas Diskusi Belajar",
      ],
      highlight: false,
      buttonText: "Langganan 1 Bulan",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-gradient-to-br from-white via-blue-50/40 to-cyan-50/30 overflow-hidden">
        {/* Background dekoratif lembut */}
        <div className="absolute top-[-80px] left-[-100px] w-80 h-80 bg-[#279DDC]/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-[#67C090]/10 blur-3xl rounded-full"></div>

        {/* Header Section */}
        <section className="relative z-10 text-center py-20 px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Langganan Sekarang dan{" "}
            <span className="text-[#279DDC]">Raih Impian ASN-mu!</span>
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Pilih paket belajar terbaik sesuai kebutuhanmu. Akses semua fitur AJARI
            — soal, simulasi, analisis, dan komunitas — tanpa batas!
          </p>
        </section>

        {/* Pricing Plans */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24 grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white border rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                plan.highlight
                  ? "border-[#279DDC]/60 bg-gradient-to-br from-cyan-50 via-white to-blue-50"
                  : "border-slate-200 bg-white/80 backdrop-blur-md"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#FFD700] text-slate-900 font-semibold text-xs px-4 py-1 rounded-full">
                  TERPOPULER!
                </div>
              )}

              <h3 className="text-2xl font-bold text-slate-900 mb-1">
                {plan.title}
              </h3>
              <p className="text-sm text-slate-500 mb-4">
                PAKET LATIHAN CPNS
              </p>

              <p className="line-through text-slate-400 text-sm mb-1">
                {plan.oldPrice}
              </p>
              <div className="text-3xl font-extrabold text-[#279DDC] mb-2">
                {plan.price}
              </div>
              <p className="text-sm text-slate-600 mb-8">{plan.desc}</p>

              <ul className="space-y-3 text-left mb-8">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-slate-700 text-sm"
                  >
                    <CheckCircle2 className="text-[#279DDC]" size={18} />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                  plan.highlight
                    ? "bg-[#279DDC] text-white hover:bg-[#2087ba]"
                    : "bg-[#279DDC]/10 text-[#279DDC] hover:bg-[#279DDC]/20"
                }`}
              >
                {plan.buttonText}
              </button>

              <div className="text-sm text-red-500 font-semibold mt-4">
                Segera Habis 🔥
              </div>
            </div>
          ))}
        </section>

        {/* CTA Bawah */}
        <section className="text-center pb-20 px-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4">
            Belajar Lebih Lama, Hemat Lebih Banyak 💪
          </h2>
          <p className="text-slate-600 mb-8">
            Raih kesempatan lebih besar lolos CPNS 2026 dengan latihan intensif di AJARI.
          </p>
          <button className="bg-[#279DDC] hover:bg-[#2087ba] text-white px-10 py-4 rounded-full text-sm sm:text-base font-semibold transition-all duration-200">
            Mulai Latihan Sekarang
          </button>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default Langganan;
