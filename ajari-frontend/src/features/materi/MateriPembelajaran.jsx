"use client";
import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen, Lightbulb } from "lucide-react";
import { FaBalanceScale, FaBook } from "react-icons/fa";
import Header from "../../components/Header";

export default function MateriPage() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/dashboard");
  };

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  const handleOpenSubmateri = (subId) => {
    navigate(`/materi/1/sub/${subId}`);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/30 overflow-hidden">
      {/* Ornamen */}
      <div className="absolute top-[-100px] left-[-100px] w-80 h-80 bg-[#279DDC]/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-120px] right-[-100px] w-96 h-96 bg-[#67C090]/10 blur-3xl rounded-full"></div>

      {/* Header */}
      <Header handleLogout={handleLogout} />

      {/* Main */}
      <main className="flex-1 relative z-10 w-full mt-16">
        {/* Container dengan padding yang sama seperti header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          {/* --- Section Halo --- */}
          <section className="relative w-full mt-8 bg-white border border-slate-200 text-slate-900 py-8 mb-12 rounded-2xl">
            <div className="px-4 sm:px-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6">
                {/* Kiri: Info Materi */}
                <div>
                  {/* Tombol kembali */}
                  <button
                    onClick={handleBack}
                    className="flex items-center text-slate-600 hover:text-[#279DDC] transition mb-3"
                  >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">
                      Kembali ke Dashboard
                    </span>
                  </button>

                  {/* Judul & Deskripsi */}
                  <h1 className="text-2xl md:text-3xl font-bold mb-2 text-slate-900">
                    Tes Wawasan Kebangsaan (TWK)
                  </h1>
                  <p className="text-slate-600 max-w-2xl text-sm md:text-base leading-relaxed">
                    Pelajari materi TWK untuk mengasah pemahamanmu tentang
                    nilai-nilai kebangsaan, Pancasila, UUD 1945, Bhinneka Tunggal
                    Ika, dan NKRI. Materi ini menjadi dasar penting dalam seleksi
                    CPNS.
                  </p>
                </div>

                {/* Kanan: XP Info */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl px-6 py-3 flex flex-col items-center text-center shrink-0">
                  <p className="text-2xl font-bold text-blue-700 mb-1">250 XP</p>
                  <span className="text-xs text-blue-600 font-medium">
                    Total Pengalaman
                  </span>
                </div>
              </div>

              {/* Dua Card Mini di Bawah Deskripsi */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Card Panduan */}
                <div className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4 hover:shadow-sm transition-all">
                  <BookOpen className="w-5 h-5 text-[#279DDC] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800 mb-1">
                      Panduan Materi
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Panduan lengkap untuk memahami topik TWK, termasuk contoh soal
                      dan pembahasan singkat agar kamu bisa belajar lebih efektif.
                    </p>
                  </div>
                </div>

                {/* Card Tips & Trick */}
                <div className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4 hover:shadow-sm transition-all">
                  <Lightbulb className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800 mb-1">
                      Tips & Trick
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Dapatkan strategi terbaik untuk menjawab soal TWK dengan cepat
                      dan tepat. Pelajari cara menganalisis opsi jawaban dan
                      mengelola waktu ujian dengan baik.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* === Section Daftar Bab TWK === */}
          <section className="mt-10 mb-20">
            <h2 className="text-lg md:text-xl font-bold text-slate-900 mb-5">
              Daftar Bab Materi TWK
            </h2>

            <div className="flex flex-col gap-4">
              {/* === Card 1: Pancasila === */}
              <div
                className="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-5 hover:border-[#279DDC]/40 hover:shadow-md cursor-pointer transition-all"
                onClick={() => handleOpenSubmateri(1)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#E8F5FF] flex items-center justify-center border border-blue-100">
                    <BookOpen className="w-6 h-6 text-[#279DDC]" />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-semibold text-slate-800">
                      Pancasila
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Mengenal nilai-nilai dasar dan penerapan Pancasila dalam
                      kehidupan berbangsa dan bernegara.
                    </p>
                  </div>
                </div>
                <div className="text-slate-400">
                  <ArrowLeft className="rotate-180 w-5 h-5" />
                </div>
              </div>

              {/* === Card 2: UUD 1945 === */}
              <div
                className="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-5 hover:border-[#279DDC]/40 hover:shadow-md cursor-pointer transition-all"
                onClick={() => handleOpenSubmateri(2)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#ECFDF5] flex items-center justify-center border border-green-100">
                    <FaBalanceScale className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-semibold text-slate-800">
                      Undang-Undang Dasar 1945
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Pembahasan seputar sejarah, perubahan, dan pasal-pasal
                      penting dalam UUD 1945.
                    </p>
                  </div>
                </div>
                <div className="text-slate-400">
                  <ArrowLeft className="rotate-180 w-5 h-5" />
                </div>
              </div>

              {/* === Card 3: Bhinneka Tunggal Ika === */}
              <div
                className="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-5 hover:border-[#279DDC]/40 hover:shadow-md cursor-pointer transition-all"
                onClick={() => handleOpenSubmateri(3)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#FFF9E8] flex items-center justify-center border border-yellow-100">
                    <FaBook className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-semibold text-slate-800">
                      Bhinneka Tunggal Ika
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Mempelajari makna semboyan nasional dan penerapannya dalam
                      menjaga persatuan bangsa.
                    </p>
                  </div>
                </div>
                <div className="text-slate-400">
                  <ArrowLeft className="rotate-180 w-5 h-5" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center text-slate-500 text-sm py-4">
        © {new Date().getFullYear()}{" "}
        <span className="text-[#279DDC] font-semibold">Ajari Aku</span>. Semua
        hak dilindungi.
      </footer>
    </div>
  );
}