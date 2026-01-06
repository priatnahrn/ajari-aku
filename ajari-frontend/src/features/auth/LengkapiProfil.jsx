import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function LengkapiProfil() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    username: "",
    bio: "",
    gender: "",
    education: "",
    examTarget: "",
  });

  // Ambil user dari localStorage
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser) {
      navigate("/login");
      return;
    }
    setUser(savedUser);
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Cek apakah ada field yang masih kosong
  const isFormIncomplete = Object.values(formData).some((value) => !value.trim());

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isFormIncomplete) return; // Jangan submit kalau belum lengkap

    setLoading(true);
    const toastId = toast.loading("Menyimpan profil... ⏳");

    try {
      await axios.put("http://localhost:5000/api/profile/update", formData, {
        withCredentials: true,
      });

      toast.dismiss(toastId);
      toast.success("Profil berhasil disimpan 🎉");
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error.response?.data?.message || "Gagal menyimpan profil 😢");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-white justify-center items-center relative px-8 md:px-12">
      {/* Tombol kembali */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 flex items-center gap-2 text-[#279DDC] hover:text-[#1b8ac1] font-medium transition-all"
      >
        <FaArrowLeft className="text-sm" />
        <span className="text-sm md:text-base">Kembali</span>
      </button>

      {/* Card Form */}
      <div className="w-full max-w-5xl bg-white rounded-3xl p-8 md:p-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            Lengkapi Profil <span className="text-[#279DDC]">Ajari Aku</span>
          </h1>
          <p className="text-slate-600 mt-2 text-sm">
            Yuk, isi beberapa informasi untuk melanjutkan 🚀
          </p>
        </div>

        {user && (
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6 relative">
            {/* Kolom Kiri */}
            <div className="space-y-5">
              {/* Nama */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  value={user.fullName}
                  readOnly
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-100 text-slate-600 cursor-not-allowed"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email
                </label>
                <input
                  type="text"
                  value={user.email}
                  readOnly
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-100 text-slate-600 cursor-not-allowed"
                />
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Username <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Masukkan username unik"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#279DDC] transition-all duration-300 focus:outline-none"
                />
              </div>
            </div>

            {/* Kolom Kanan */}
            <div className="space-y-5">
              {/* Pendidikan */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Pendidikan Terakhir
                </label>
                <input
                  type="text"
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  placeholder="Contoh: S1 Informatika"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#279DDC] transition-all duration-300 focus:outline-none"
                />
              </div>

              {/* Gender */}
              <div className="relative">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Jenis Kelamin
                </label>
                <div className="relative">
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="appearance-none w-full px-4 py-3 pr-10 rounded-xl border border-slate-300 focus:border-[#279DDC] transition-all duration-300 focus:outline-none cursor-pointer bg-white"
                  >
                    <option value="">Pilih jenis kelamin</option>
                    <option value="MALE">Laki-laki</option>
                    <option value="FEMALE">Perempuan</option>
                    <option value="OTHER">Lainnya</option>
                  </select>

                  <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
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
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Target Ujian */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Target Ujian
                </label>
                <input
                  type="text"
                  name="examTarget"
                  value={formData.examTarget}
                  onChange={handleChange}
                  placeholder="Contoh: CPNS 2026"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#279DDC] transition-all duration-300 focus:outline-none"
                />
              </div>
            </div>

            {/* Bio - full width */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Bio
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Ceritakan sedikit tentang dirimu..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#279DDC] transition-all duration-300 focus:outline-none"
                rows={3}
              />
            </div>

            {/* Tombol Simpan (pojok kanan bawah) */}
            <div className="md:col-span-2 flex justify-end pt-4">
              <button
                type="submit"
                disabled={loading || isFormIncomplete}
                className={`px-6 py-2 rounded-lg font-semibold text-white text-sm transition-all duration-300 ${
                  loading || isFormIncomplete
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-[#279DDC] hover:bg-[#1b8ac1]"
                }`}
              >
                {loading ? "Menyimpan..." : "Simpan Profil"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default LengkapiProfil;
