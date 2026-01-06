import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Timer, Trophy, Calendar, ArrowRight } from "lucide-react";

function TryOut() {
  const ongoingTryouts = [
    {
      title: "Try Out Gratis Nasional",
      desc: "Ikuti try out gratis skala nasional dan bandingkan hasilmu dengan ribuan peserta lainnya.",
      duration: "90 Menit",
      questionCount: "100 Soal",
      startDate: "Sedang Berlangsung",
      type: "Gratis",
      icon: <Trophy className="text-[#279DDC]" size={28} />,
      button: "Ikuti Sekarang",
    },
  ];

  const upcomingTryouts = [
    {
      title: "Try Out CPNS Batch Oktober",
      desc: "Persiapkan dirimu untuk simulasi resmi CAT CPNS dengan soal-soal terbaru.",
      duration: "100 Soal",
      startDate: "15 Oktober 2025",
      type: "Premium",
      icon: <Calendar className="text-[#279DDC]" size={28} />,
      button: "Daftar Sekarang",
    },
    {
      title: "Try Out SKD Khusus TWK",
      desc: "Uji kemampuanmu di Tes Wawasan Kebangsaan (TWK) dengan simulasi real-time.",
      duration: "60 Soal",
      startDate: "28 Oktober 2025",
      type: "Premium",
      icon: <Calendar className="text-[#279DDC]" size={28} />,
      button: "Daftar Sekarang",
    },
  ];

  const paidTryouts = [
    {
      title: "Try Out Eksklusif ASN Expert",
      desc: "Paket try out khusus dengan analisis mendalam, pembahasan tiap soal, dan sertifikat hasil.",
      price: "Rp 25.000",
      duration: "100 Soal",
      icon: <Trophy className="text-[#279DDC]" size={28} />,
      button: "Beli Sekarang",
    },
    {
      title: "Try Out Full CAT System",
      desc: "Simulasi full CAT dengan waktu dan sistem penilaian sama seperti tes CPNS asli.",
      price: "Rp 19.000",
      duration: "110 Soal",
      icon: <Trophy className="text-[#279DDC]" size={28} />,
      button: "Beli Sekarang",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-gradient-to-br from-white via-blue-50/40 to-cyan-50/30 overflow-hidden">
        {/* Ornamen blur */}
        <div className="absolute top-[-100px] left-[-80px] w-80 h-80 bg-[#279DDC]/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-[#67C090]/10 blur-3xl rounded-full"></div>

        {/* Header */}
        <section className="relative z-10 text-center py-20 px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Simulasi <span className="text-[#279DDC]">Try Out CPNS</span>
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Ikuti berbagai try out untuk mengukur kesiapanmu menghadapi seleksi CPNS 2026.
            Tersedia sesi gratis, premium, hingga paket berbayar eksklusif.
          </p>
        </section>

        {/* Function for Card Rendering */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
          <TryoutSection title="🔥 Try Out yang Sedang Berlangsung" data={ongoingTryouts} />
          <TryoutSection title="📅 Try Out yang Akan Datang" data={upcomingTryouts} />
          <TryoutSection title="💼 Try Out Premium Berbayar" data={paidTryouts} paid />
        </section>
      </div>

      <Footer />
    </>
  );
}

function TryoutSection({ title, data, paid = false }) {
  return (
    <div className="mb-16">
      <h2 className="text-2xl font-semibold text-slate-900 mb-8">{title}</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {data.map((item, index) => (
          <div
            key={index}
            className="bg-white border border-[#279DDC]/20 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#279DDC]/40"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[#279DDC]/10 flex items-center justify-center">
                {item.icon}
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-3 text-center">
              {item.title}
            </h3>
            <p className="text-slate-600 text-center mb-6">{item.desc}</p>

            <div className="flex justify-center gap-6 text-sm text-slate-700 mb-6">
              {item.duration && (
                <div className="flex items-center gap-2">
                  <Timer size={18} className="text-[#279DDC]" />
                  {item.duration}
                </div>
              )}
              {item.startDate && (
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-[#279DDC]" />
                  {item.startDate}
                </div>
              )}
            </div>

            {paid && (
              <p className="text-center text-[#279DDC] font-semibold text-lg mb-4">
                {item.price}
              </p>
            )}

            <div className="flex justify-center">
              <button
                className={`flex items-center gap-2 ${
                  paid
                    ? "bg-[#279DDC] text-white hover:bg-[#2087ba]"
                    : "bg-[#279DDC]/10 text-[#279DDC] hover:bg-[#279DDC]/20"
                } px-6 py-3 rounded-xl font-semibold transition-all duration-200`}
              >
                {item.button} <ArrowRight size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TryOut;
