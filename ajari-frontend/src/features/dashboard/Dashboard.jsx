import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Search } from "lucide-react";
import Header from "../../components/Header";
import PromoSection from "../../components/dashboard/PromoSection";

// 👇 Import icon untuk card statistik
import PoinIcon from "../../assets/icons/poin-icon.png";
import XPIcon from "../../assets/icons/xp-icon.png"; // pastikan ada
import StreakIcon from "../../assets/icons/streak-icon.png"; // pastikan ada
import BadgeIcon from "../../assets/icons/badge-icon.png"; // pastikan ada

import Garuda from "../../assets/icons/garuda.png";
import Fuzzy from "../../assets/icons/fuzzy.png";
import Personality from "../../assets/icons/personality.png";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({});
  const [recentProgress, setRecentProgress] = useState([]);
  const [badges, setBadges] = useState({ earned: [], progress: [] });
  const [quizPerformance, setQuizPerformance] = useState({});
  const [recommendedMaterials, setRecommendedMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔍 Ambil data user & dashboard dari backend
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const savedUser = JSON.parse(localStorage.getItem("user"));
        if (!savedUser) {
          navigate("/login");
          return;
        }
        setUser(savedUser);

        // Ambil data dashboard dari backend
        const { data } = await axios.get(
          "http://localhost:5000/api/dashboard/overview",
          { withCredentials: true }
        );

        const dashData = data.data;

        // Set semua state sesuai response controller
        setUser(dashData.user);
        setProfile(dashData.profile);
        setStats(dashData.stats);
        setRecentProgress(dashData.recentProgress);
        setBadges(dashData.badges);
        setQuizPerformance(dashData.quizPerformance);
        setRecommendedMaterials(dashData.recommendedMaterials);
      } catch (error) {
        console.error("Gagal memuat dashboard:", error);
        toast.error("Gagal memuat data dashboard");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    toast.success("Berhasil logout 👋");
    navigate("/login");
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen text-slate-600">
        Memuat dashboard...
      </div>
    );

  if (!user) return null;

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/30 overflow-hidden">
      {/* Ornamen blur lembut */}
      <div className="absolute top-[-100px] left-[-100px] w-80 h-80 bg-[#279DDC]/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-120px] right-[-100px] w-96 h-96 bg-[#67C090]/10 blur-3xl rounded-full"></div>

      {/* Header Navbar */}
      <Header handleLogout={handleLogout} />

      {/* Main Dashboard */}
      <main className="flex-1 relative z-10 mx-auto w-full">
        {/* Halo Section */}
        <section className="relative w-full px-2 md:px-4 mt-16 bg-white border border-slate-200 text-slate-900 py-4 md:py-6 mb-10">
          <div className="max-w-6xl mx-auto px-6 md:px-8 pb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              {/* Kiri: Profil User */}
              <div className="flex items-center gap-5">
                <img
                  src={
                    profile?.photoUrl ||
                    `https://api.dicebear.com/7.x/identicon/svg?seed=${user.email}`
                  }
                  alt="User Avatar"
                  className="w-8 h-8 md:w-12 md:h-12 rounded-full border border-slate-200 bg-slate-100 object-cover"
                />

                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-lg md:text-xl font-semibold">
                      {user.fullName || "Pengguna"}
                    </h2>

                    {profile?.examTarget && (
                      <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full">
                        {profile.examTarget}
                      </span>
                    )}
                  </div>

                  {/* Rank dan Stats */}
                  <div className="flex items-center gap-3 mt-2 text-sm font-medium text-slate-600">
                    <p className="bg-white rounded-full text-slate-800 px-4 py-1 border border-slate-200 font-semibold">
                      {profile?.rank || "Pemula"}
                    </p>
                    {quizPerformance?.averageScore !== undefined && (
                      <p>Rata-rata Nilai: {quizPerformance.averageScore}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Kanan: Card Statistik */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-center   w-full md:w-auto">
                {/* Card Poin - MENGGUNAKAN GAMBAR */}
                <div className="flex bg-white flex-col items-center justify-center text-center border border-slate-200 rounded-lg px-6 py-3 w-full md:min-w-[120px] hover:shadow-md transition-all duration-300">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xl font-bold text-slate-900">
                      {stats?.points || 0}
                    </p>
                    {/* 👇 Ganti emoji dengan gambar */}
                    <img
                      src={PoinIcon}
                      alt="Poin Icon"
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                  <p className="text-sm text-slate-600 mt-0.5">Poin</p>
                </div>

                {/* Card Streak - MENGGUNAKAN GAMBAR */}
                <div className="flex bg-white flex-col items-center justify-center text-center border border-slate-200 rounded-lg px-6 py-3 w-full md:min-w-[120px]">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xl font-bold text-slate-900">
                      {stats?.streak || 0}
                    </p>
                    <img
                      src={StreakIcon}
                      alt="Streak Icon"
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                  <p className="text-sm text-slate-600 mt-0.5">Streak</p>
                </div>

                {/* Card XP - MENGGUNAKAN GAMBAR */}
                <div className="flex bg-white flex-col items-center justify-center text-center border border-slate-200 rounded-lg px-6 py-3 w-full md:min-w-[120px]">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xl font-bold text-slate-900">
                      {stats?.totalXP || 0}
                    </p>
                    <img
                      src={XPIcon}
                      alt="XP Icon"
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                  <p className="text-sm text-slate-600 mt-0.5">Total XP</p>
                </div>

                {/* Card Badges - MENGGUNAKAN GAMBAR */}
                <div className="flex bg-white flex-col items-center justify-center text-center border border-slate-200 rounded-lg px-6 py-3 w-full md:min-w-[120px]">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xl font-bold text-slate-900">
                      {stats?.totalBadges || 0}
                    </p>
                    <img
                      src={BadgeIcon}
                      alt="Badge Icon"
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                  <p className="text-sm text-slate-600 mt-0.5">Badge</p>
                </div>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="absolute bottom-[-45px] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center bg-white w-full max-w-[450px] sm:max-w-lg md:max-w-3xl lg:max-w-5xl xl:max-w-6xl border border-slate-200 rounded-full px-5 py-2 transition-all duration-300 focus-within:shadow-lg">
            <Search className="text-slate-400 w-5 h-5 mr-3" />
            <input
              type="text"
              placeholder="Cari materi, try out, atau blog..."
              className="flex-1 outline-none text-slate-700 text-sm placeholder-slate-400 bg-transparent"
            />
            <button className="bg-[#279DDC] text-white text-sm px-4 py-1.5 rounded-full hover:bg-[#208cc2] transition-all">
              Cari
            </button>
          </div>
        </section>

        {/* Stats Overview Section */}
        <section className="mt-14 max-w-[450px] sm:max-w-lg md:max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Materi Selesai */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-xl">
                  📚
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">
                    {stats?.completedMaterials || 0}
                  </p>
                  <p className="text-xs text-slate-600">Materi Selesai</p>
                </div>
              </div>
            </div>

            {/* Quiz Dikerjakan */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-xl">
                  ✅
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">
                    {stats?.totalQuizzes || 0}
                  </p>
                  <p className="text-xs text-slate-600">Quiz Lulus</p>
                </div>
              </div>
            </div>

            {/* Profile Completeness */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-xl">
                  👤
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">
                    {stats?.profileCompleteness || 0}%
                  </p>
                  <p className="text-xs text-slate-600">Profil Lengkap</p>
                </div>
              </div>
            </div>

            {/* Quiz Performance */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center text-xl">
                  📊
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">
                    {quizPerformance?.averageScore || 0}
                  </p>
                  <p className="text-xs text-slate-600">Rata-rata Skor</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Progress Section */}
        {recentProgress && recentProgress.length > 0 && (
          <section className="mt-10 max-w-[450px] sm:max-w-lg md:max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto px-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                📈 Aktivitas Terakhir
              </h3>
              <div className="space-y-3">
                {recentProgress.map((progress) => (
                  <div
                    key={progress.id}
                    className="flex items-start gap-4 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all"
                  >
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                      ✨
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-900 text-sm truncate">
                        {progress.materialTitle}
                      </p>
                      <p className="text-xs text-slate-600">
                        {progress.materiTitle} • {progress.chapterTitle}
                      </p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                        <span>⭐ +{progress.xpEarned} XP</span>
                        <span>⏱️ {progress.timeSpent} menit</span>
                        <span>
                          {new Date(progress.completionDate).toLocaleDateString(
                            "id-ID",
                            { day: "numeric", month: "short" }
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Recommended Materials Section */}
        {recommendedMaterials && recommendedMaterials.length > 0 && (
          <section className="mt-10 max-w-[450px] sm:max-w-lg md:max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto px-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                💡 Rekomendasi Materi Untukmu
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recommendedMaterials.map((material) => (
                  <div
                    key={material.id}
                    className="border border-slate-200 rounded-xl p-4 hover:shadow-md hover:border-blue-300 transition-all cursor-pointer"
                  >
                    <h4 className="font-semibold text-slate-900 text-sm mb-2">
                      {material.title}
                    </h4>
                    <p className="text-xs text-slate-600 mb-3">
                      {material.materiTitle} • {material.chapterTitle}
                    </p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">
                        ⏱️ {material.duration} menit
                      </span>
                      <span className="text-blue-600 font-semibold">
                        +{material.xpReward} XP
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Badges Section */}
        {badges && badges.progress && badges.progress.length > 0 && (
          <section className="mt-10 max-w-[450px] sm:max-w-lg md:max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto px-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                🏆 Badge & Pencapaian
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {badges.progress.slice(0, 8).map((badge) => (
                  <div
                    key={badge.id}
                    className={`border rounded-xl p-4 text-center transition-all ${
                      badge.isEarned
                        ? "border-yellow-300 bg-yellow-50"
                        : "border-slate-200 bg-slate-50 opacity-60"
                    }`}
                  >
                    <div className="text-3xl mb-2">{badge.icon}</div>
                    <p className="font-semibold text-xs text-slate-900 mb-1">
                      {badge.name}
                    </p>
                    <p className="text-[10px] text-slate-600 mb-2">
                      {badge.description}
                    </p>
                    {!badge.isEarned && (
                      <div className="w-full bg-slate-200 rounded-full h-1.5">
                        <div
                          className="bg-blue-500 h-1.5 rounded-full transition-all"
                          style={{ width: `${badge.progress}%` }}
                        ></div>
                      </div>
                    )}
                    {badge.isEarned && (
                      <span className="text-[10px] text-green-600 font-semibold">
                        ✓ Tercapai
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Latihan Soal Gratis Section */}
        <section className="mt-10 max-w-[450px] sm:max-w-lg md:max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto px-6 bg-white rounded-2xl border border-slate-200 p-6 md:p-8">
          <div className="relative bg-[#279DDC]/10 border border-[#279DDC]/30 rounded-xl flex items-center justify-between px-5 md:px-8 py-5 md:py-6">
            <div className="absolute -top-3 left-5 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-t-md rounded-b-sm shadow-sm">
              LATIHAN SOAL GRATIS!
            </div>
            <div className="flex items-center gap-4 md:gap-5">
              <span className="text-4xl md:text-5xl">🏋️</span>
              <p className="text-slate-800 text-base md:text-lg font-medium">
                Mau makin <span className="font-bold">siap ujian?</span> Yuk,
                latihan terus bersama{" "}
                <span className="text-[#279DDC] font-semibold">Ajari Aku!</span>
              </p>
            </div>
            <button
              onClick={() => navigate("/latihan-soal")}
              className="hidden md:flex items-center justify-center w-10 h-10 bg-gradient-to-br from-[#279DDC] to-[#1b8ac1] text-white rounded-full shadow-sm hover:scale-105 transition-all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </section>

        {/* Daftar Materi Section */}
        <section className="mt-10 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 max-w-[450px] sm:max-w-lg md:max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900">
              Daftar Materi
            </h2>
            <p className="text-sm text-slate-500 mt-1 sm:mt-0">
              Pilih materi ujian untuk mulai belajar ✨
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-5">
            {/* TWK */}
            <Link
              to="/materi/twk"
              className="flex flex-col items-center justify-center bg-gradient-to-br from-[#E8F5FF] to-[#F6FBFF] border border-blue-200 rounded-xl p-4 hover:shadow-md hover:border-[#279DDC]/40 cursor-pointer transition-all"
            >
              <img src={Garuda} alt="TWK" className="w-10 h-10 mb-2" />
              <p className="font-semibold text-slate-800 text-xs md:text-sm">
                TWK
              </p>
              <span className="text-[10px] text-slate-500 mt-1 text-center">
                Wawasan Kebangsaan
              </span>
            </Link>

            {/* TIU */}
            <Link
              to="/materi/tiu"
              className="flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF7E8] to-[#FFFDF6] border border-yellow-200 rounded-xl p-4 hover:shadow-md hover:border-yellow-400/40 cursor-pointer transition-all"
            >
              <img src={Fuzzy} alt="TIU" className="w-10 h-10 mb-2" />
              <p className="font-semibold text-slate-800 text-xs md:text-sm">
                TIU
              </p>
              <span className="text-[10px] text-slate-500 mt-1 text-center">
                Intelegensi Umum
              </span>
            </Link>

            {/* TKP */}
            <Link
              to="/materi/tkp"
              className="flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF0F0] to-[#FFF8F8] border border-red-200 rounded-xl p-4 hover:shadow-md hover:border-red-400/40 cursor-pointer transition-all"
            >
              <img src={Personality} alt="TKP" className="w-10 h-10 mb-2" />
              <p className="font-semibold text-slate-800 text-xs md:text-sm">
                TKP
              </p>
              <span className="text-[10px] text-slate-500 mt-1 text-center">
                Karakteristik Pribadi
              </span>
            </Link>
          </div>
        </section>

        <h1 className="mt-12 max-w-[450px] sm:max-w-lg md:max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto text-slate-800 text-base md:text-2xl font-semibold mb-4">
          ⚡ Promo <span className="text-[#279DDC]">#HanyaUntukmu</span>
        </h1>

        {/* Promo Section */}
        <PromoSection />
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

export default Dashboard;
