import React from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import LatihanSoal from "../assets/brands/latihan-soal.png";
import CatImage from "../assets/brands/cat-simulation.png";
import ProgressImage from "../assets/brands/progress-latihan.png";
import Testimonials from "../components/Testimonials"; // Import Testimonials
import { FaLaptopCode, FaClock, FaChartBar } from "react-icons/fa";

function Home() {
  return (
    <>
      <Navbar />

      {/*Hero Section*/}
      <section className=" px-8 py-16 md:px-16 md:py-16 md:w-full bg-white flex items-center">
        <div className="max-w-3xl mx-auto text-center w-full">
          {/* Announcement Badge */}
          <div className="inline-flex items-center bg-slate-50 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-medium mb-6 sm:mb-8 border border-slate-200">
            <span className="w-2 h-2 bg-[#279DDC] rounded-full mr-2 sm:mr-3"></span>
            <span className="font-semibold text-[#279DDC]">Segera!</span>
            <span className="ml-1 text-slate-700">Persiapan CPNS 2026</span>
          </div>

          {/* Headline */}
          <h1 className="text-[28px] sm:text-[32px] md:text-[36px] lg:text-[45px] font-semibold tracking-tight text-slate-900 mb-4 sm:mb-6 leading-relaxed">
            Platform Latihan Lengkap
            <br />
            <span className="text-[#279DDC]">Untuk Persiapan Tes CPNS</span>
          </h1>

          {/* Subtitle */}
          <p className="text-[14px] sm:text-base md:text-base lg:text-lg text-slate-600 max-w-3xl mx-auto mb-8 sm:mb-10 px-2">
            Tersedia lengkap dengan{" "}
            <span className="font-semibold text-[#279DDC]">
              2000+ soal latihan
            </span>
            , simulasi CAT resmi, dan materi pembelajaran terkini untuk membantu
            Anda lolos seleksi CPNS dengan percaya diri.
          </p>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
            <button className="w-[250px] sm:w-auto bg-[#279DDC] hover:bg-[#2087ba] text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-semibold transition-all duration-200">
              <span className="flex items-center justify-center gap-2">
                Coba Latihan Gratis
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/*Section 1*/}
      <section className=" px-8 py-16 md:px-16 md:py-16  md:w-full  bg-slate-50 ">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text Content */}
            <div className="order-2 md:order-1">
              <div className="inline-block bg-[#279DDC]/10 text-[#279DDC] px-5 sm:px-6 py-2 rounded-full text-sm sm:text-base md:text-lg font-semibold mb-6 sm:mb-8">
                10.000+ SOAL
              </div>

              <h2 className="text-xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 mb-4 sm:mb-6 leading-snug">
                Latih Dirimu dengan{" "}
                <span className="text-[#279DDC]">10.000+ Soal CPNS</span>
              </h2>

              <p className="text-[14px] md:text-[16px] leading-relaxed text-slate-600 mb-6 sm:mb-8">
                Semakin banyak latihan yang kamu kerjakan, semakin besar
                peluangmu untuk lolos tes CPNS.
              </p>

              <div className="flex flex-col space-y-4">
                {[
                  {
                    title: "Soal Terbaru & Terlengkap",
                    desc: "Update berkala sesuai kisi-kisi CPNS terkini",
                  },
                  {
                    title: "Pembahasan Detail",
                    desc: "Setiap soal dilengkapi penjelasan lengkap",
                  },
                  {
                    title: "Semua Kategori Tersedia",
                    desc: "TWK, TIU, TKP, dan TKB lengkap",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-[#279DDC]/10 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6 text-[#279DDC]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 text-base mb-1">
                        {item.title}
                      </h4>
                      <p className="text-slate-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soal Image Preview */}
            <div className="order-1 md:order-2 flex justify-center">
              <div className="w-full">
                <img
                  src={LatihanSoal}
                  alt="Contoh Soal CPNS"
                  className="w-full  h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Section 2*/}
      <section className=" px-8 py-16 md:px-16 md:py-16  md:w-full  bg-white ">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Gambar CAT Simulation */}
            <div className="order-1 md:order-1 flex justify-center">
              <div className="w-full max-w-[550px] sm:max-w-[650px] md:max-w-[750px] lg:max-w-[800px] bg-white">
                <img
                  src={CatImage}
                  alt="Simulasi CAT CPNS"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

            {/* Teks Deskripsi */}
            <div className="order-2 md:order-2">
              <div className="inline-block bg-[#279DDC]/10 text-[#279DDC] px-5 sm:px-6 py-2 rounded-full text-sm sm:text-base md:text-lg font-semibold mb-6 sm:mb-8">
                CAT SIMULATION
              </div>

              <h2 className="text-xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 mb-4 sm:mb-6 leading-snug">
                Rasakan Pengalaman{" "}
                <span className="text-[#279DDC]">Ujian Sebenarnya</span>
              </h2>

              <p className="text-[14px] md:text-[16px] leading-relaxed text-slate-600 mb-8">
                Ujian simulasi berbasis CAT (Computer Assisted Test) membantu
                kamu membiasakan diri dengan format asli ujian CPNS sehingga
                lebih siap di hari ujian sesungguhnya.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 - Analisis & Rekomendasi */}
      <section className=" px-8 py-16 md:px-16 md:py-16 md:w-full bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content - Text */}
            <div className="order-2 md:order-1">
              <div className="inline-block bg-[#279DDC]/10 text-[#279DDC] px-5 sm:px-6 py-2 rounded-full text-sm sm:text-base md:text-lg font-semibold mb-6 sm:mb-8">
                AI RECOMMENDATION
              </div>

              <h2 className="text-xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 mb-4 sm:mb-6 leading-snug">
                Ketahui Kelebihan dan{" "}
                <span className="text-[#279DDC]">Kekuranganmu</span>
              </h2>

              <p className="text-[14px] md:text-[16px] leading-relaxed text-slate-600 mb-6 sm:mb-8">
                Dapatkan analisis otomatis berbasis AI, temukan materi yang
                perlu diperbaiki, dan tingkatkan skor kamu dari hari ke hari
                untuk hasil terbaik.
              </p>

              {/* Card rekomendasi */}
              <div className="bg-white rounded-2xl  border border-slate-200 p-6 mb-8">
                <h4 className="font-semibold text-slate-900 mb-4 flex items-center">
                  <span className="w-8 h-8 bg-[#279DDC]/10 rounded-full flex items-center justify-center mr-3 text-[#279DDC]">
                    🤖
                  </span>
                  Rekomendasi Belajar Personal
                </h4>

                <div className="space-y-3">
                  {/* TIU */}
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100">
                    <div>
                      <p className="font-medium text-slate-900">
                        Tes Intelegensi Umum
                      </p>
                      <p className="text-xs text-slate-600">Perlu perbaikan</p>
                    </div>
                    <p className="text-lg font-bold text-red-600">62%</p>
                  </div>

                  {/* TWK */}
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl border border-green-100">
                    <div>
                      <p className="font-medium text-slate-900">
                        Tes Wawasan Kebangsaan
                      </p>
                      <p className="text-xs text-slate-600">Sangat baik!</p>
                    </div>
                    <p className="text-lg font-bold text-green-600">89%</p>
                  </div>

                  {/* TKP */}
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-xl border border-yellow-100">
                    <div>
                      <p className="font-medium text-slate-900">
                        Tes Karakteristik Pribadi
                      </p>
                      <p className="text-xs text-slate-600">Cukup baik</p>
                    </div>
                    <p className="text-lg font-bold text-yellow-600">75%</p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <button className="w-[250px] sm:w-auto bg-[#279DDC] hover:bg-[#2087ba] text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-semibold transition-all duration-200">
                <span className="flex items-center justify-center gap-2">
                  Lihat Analisis Lengkap
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
              </button>
            </div>

            {/* Right Content - Gambar Progress */}
            <div className="order-1 md:order-2 flex justify-center">
              <div className="w-full">
                <img
                  src={ProgressImage} // 🖼️ ganti dengan gambar ilustrasi progress kamu, misal import ProgressImage from "../../assets/progress.png"
                  alt="Progress Belajar CPNS"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fitur Unggulan */}
      <section className=" px-8 py-16 md:px-16 md:py-16 md:w-full bg-white relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#67C090]/5 rounded-full blur-3xl"></div>

        <div className="relative max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 sm:mb-20">
            <div className="inline-block bg-[#279DDC]/10 text-[#279DDC] px-5 sm:px-6 py-2 rounded-full text-sm sm:text-base md:text-lg font-semibold mb-6 sm:mb-8">
              🚀 Fitur Unggulan
            </div>

            <h2 className="text-xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 mb-4 sm:mb-6 leading-snug">
              Fitur Unggulan untuk{" "}
              <span className="text-[#279DDC]">Kesuksesan Anda</span>
            </h2>

            <p className="text-[14px] md:text-[16px] leading-relaxed text-slate-600 max-w-3xl mx-auto">
              Platform pembelajaran CPNS yang dirancang dengan teknologi terkini
              untuk memaksimalkan peluang kelulusan Anda.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {/* Feature 1 */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 hover:shadow-sm transition-all duration-300 border border-blue-100">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-3">
                Bank Soal Terlengkap
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mb-3">
                2000+ soal terbaru dari semua kategori tes CPNS dengan
                pembahasan detail dan strategi penyelesaian.
              </p>
              <span className="text-blue-600 font-semibold text-sm sm:text-base">
                TWK • TIU • TKP • TKB
              </span>
            </div>

            {/* Feature 2 */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-sm transition-all duration-300 border border-green-100">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-3">
                Simulasi CAT Resmi
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mb-3">
                Pengalaman ujian yang sama persis dengan tes CPNS sesungguhnya
                dengan sistem Computer Assisted Test.
              </p>
              <span className="text-green-600 font-semibold text-sm sm:text-base">
                Real CAT Experience
              </span>
            </div>

            {/* Feature 3 */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-violet-50 hover:shadow-sm transition-all duration-300 border border-purple-100">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-purple-600 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-3">
                Analisis Mendalam
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mb-3">
                Laporan detail kemampuan Anda dengan rekomendasi belajar
                personal untuk meningkatkan skor.
              </p>
              <span className="text-purple-600 font-semibold text-sm sm:text-base">
                Smart Analytics
              </span>
            </div>

            {/* Feature 4 */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 hover:shadow-sm transition-all duration-300 border border-orange-100">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-orange-500 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-3">
                Materi Pembelajaran
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mb-3">
                E-book dan modul pembelajaran lengkap yang bisa diunduh untuk
                belajar offline.
              </p>
              <span className="text-orange-500 font-semibold text-sm sm:text-base">
                50+ Modul PDF
              </span>
            </div>

            {/* Feature 5 */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 hover:shadow-sm transition-all duration-300 border border-pink-100">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-pink-600 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-3">
                Akses 24/7
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mb-3">
                Belajar kapan saja dan di mana saja dengan platform yang
                mobile-friendly dan selalu online.
              </p>
              <span className="text-pink-600 font-semibold text-sm sm:text-base">
                Unlimited Access
              </span>
            </div>

            {/* Feature 6 */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 hover:shadow-sm transition-all duration-300 border border-teal-100">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-teal-600 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-3">
                Komunitas Aktif
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mb-3">
                Bergabung dengan ribuan peserta lain, berbagi tips, dan saling
                mendukung menuju kelulusan.
              </p>
              <span className="text-teal-600 font-semibold text-sm sm:text-base">
                50K+ Members
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* FAQ Section */}
      <section className=" px-8 py-16 md:px-16 md:py-16 md:w-full bg-white">
        <div className="max-w-6xl mx-auto">
          {/* React State untuk buka/tutup */}
          {(() => {
            const [activeIndex, setActiveIndex] = React.useState(null);
            const faqs = [
              {
                question:
                  "Apakah soal-soal di platform ini sesuai dengan kisi-kisi CPNS terbaru?",
                answer:
                  "Ya, seluruh soal di platform kami disusun berdasarkan kisi-kisi resmi CPNS terbaru dan diperbarui secara berkala oleh tim ahli berpengalaman.",
              },
              {
                question: "Berapa lama akses yang diberikan setelah mendaftar?",
                answer:
                  "Setelah mendaftar, Anda akan mendapatkan akses seumur hidup tanpa batasan waktu. Belajar dengan tenang sesuai kecepatan Anda sendiri.",
              },
              {
                question:
                  "Apakah tersedia simulasi untuk semua jenis tes CPNS?",
                answer:
                  "Tentu! Kami menyediakan simulasi lengkap untuk TWK, TIU, TKP, dan TKB sesuai format ujian sebenarnya.",
              },
              {
                question:
                  "Bagaimana cara mendapatkan sertifikat setelah menyelesaikan latihan?",
                answer:
                  "Setelah menyelesaikan latihan dan mencapai skor minimum, Anda akan otomatis mendapatkan sertifikat digital yang bisa diunduh.",
              },
              {
                question: "Apakah platform ini bisa diakses melalui mobile?",
                answer:
                  "Ya! Platform kami sepenuhnya responsif, dapat diakses melalui smartphone, tablet, maupun desktop dengan tampilan yang optimal.",
              },
            ];

            return (
              <>
                {/* Header */}
                <div className="text-center mb-16 sm:mb-20">
                  <div className="inline-block bg-[#279DDC]/10 text-[#279DDC] px-5 sm:px-6 py-2 rounded-full text-sm sm:text-base md:text-lg font-semibold mb-6 sm:mb-8">
                    ❓ FAQ
                  </div>

                  <h2 className="text-xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 mb-4 sm:mb-6 leading-snug">
                    Pertanyaan yang{" "}
                    <span className="text-[#279DDC]">Sering Diajukan</span>
                  </h2>

                  <p className="text-[14px] md:text-[16px] leading-relaxed text-slate-600 max-w-3xl mx-auto">
                    Temukan jawaban atas pertanyaan umum seputar platform
                    latihan dan persiapan CPNS kami.
                  </p>
                </div>

                {/* FAQ Items */}
                <div className="space-y-6">
                  {faqs.map((faq, index) => {
                    const isOpen = activeIndex === index;
                    return (
                      <div
                        key={index}
                        className={`group bg-white border border-slate-200 rounded-2xl transition-all duration-300 ${isOpen
                          ? "shadow-sm border-[#279DDC]/30"
                          : "hover:shadow-sm hover:border-[#279DDC]/20"
                          }`}
                      >
                        <button
                          onClick={() => setActiveIndex(isOpen ? null : index)}
                          className="w-full p-6 sm:p-8 flex items-center justify-between text-left"
                        >
                          <h3
                            className={`text-base sm:text-lg md:text-xl font-semibold pr-6 transition-colors duration-300 ${isOpen
                              ? "text-[#279DDC]"
                              : "text-slate-900 group-hover:text-[#279DDC]"
                              }`}
                          >
                            {faq.question}
                          </h3>
                          <div
                            className={`flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen
                              ? "bg-[#279DDC] text-white rotate-45"
                              : "bg-[#279DDC]/10 text-[#279DDC]"
                              }`}
                          >
                            <span className="text-xl sm:text-2xl font-light">
                              {isOpen ? "×" : "+"}
                            </span>
                          </div>
                        </button>

                        {/* Answer */}
                        <div
                          className={`overflow-hidden transition-all duration-500 ${isOpen
                            ? "max-h-[500px] opacity-100"
                            : "max-h-0 opacity-0"
                            }`}
                        >
                          <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                            <p className="text-[14px] sm:text-base md:text-[16px] text-slate-600 leading-relaxed pr-4">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className=" px-8 py-16 md:px-16 md:py-16 md:w-full bg-gradient-to-br from-[#279DDC]/10 via-white to-[#279DDC]/10 relative overflow-hidden">
        {/* Background dekorasi lembut */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#279DDC]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-300/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-6xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-block bg-[#279DDC]/10 text-[#279DDC] px-5 sm:px-6 py-2 rounded-full text-sm sm:text-base md:text-lg font-semibold mb-6 sm:mb-8">
            🎯 Siap Memulai?
          </div>

          {/* Headline */}
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 mb-4 sm:mb-6 leading-snug">
            Siap Memulai Perjalanan{" "}
            <span className="text-[#279DDC]">Menuju Kesuksesan?</span>
          </h2>

          {/* Subtitle */}
          <p className="text-[14px] md:text-[16px] leading-relaxed text-slate-600 max-w-3xl mx-auto mb-10">
            Bergabunglah dengan{" "}
            <span className="font-semibold text-[#279DDC]">
              ribuan peserta lain
            </span>{" "}
            yang sudah mempersiapkan diri lebih awal untuk tes CPNS 2026.
            Wujudkan impianmu menjadi ASN bersama platform latihan terbaik!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button className="group bg-[#279DDC] hover:bg-[#2087ba] text-white px-8 sm:px-10 py-4 rounded-full text-sm sm:text-base font-semibold shadow-md hover:shadow-sm transition-all duration-200">
              <span className="flex items-center justify-center gap-2">
                Mulai Belajar Gratis
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
            </button>

            <button className="group border border-[#279DDC] text-[#279DDC] px-8 sm:px-10 py-4 rounded-full text-sm sm:text-base font-semibold hover:bg-[#279DDC] hover:text-white transition-all duration-200">
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="w-5 h-5 group-hover:animate-pulse"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M12 5v.01M3 12a9 9 0 1018 0 9 9 0 00-18 0z"
                  />
                </svg>
                Lihat Demo Platform
              </span>
            </button>
          </div>

          {/* Highlight Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: "✅",
                text: "Trial Gratis 7 Hari",
                subtext: "Tanpa biaya tersembunyi",
              },
              {
                icon: "♾️",
                text: "Akses Selamanya",
                subtext: "Sekali bayar, akses selamanya",
              },
              {
                icon: "🏆",
                text: "Support 24/7",
                subtext: "Tim kami siap membantu kapan saja",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="flex items-center justify-center space-x-4 bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-all duration-300"
              >
                <div className="text-2xl sm:text-3xl">{feature.icon}</div>
                <div className="text-left">
                  <div className="font-semibold text-slate-900 text-sm sm:text-base">
                    {feature.text}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600">
                    {feature.subtext}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
