import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { FaArrowLeft, FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

// 🖼️ Import gambar ilustrasi onboarding
import Slide1 from "../../assets/brands/latihan-soal.png";
import Slide2 from "../../assets/brands/cat-simulation.png";
import Slide3 from "../../assets/brands/progress-latihan.png";

function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);

  // 🔹 Data slide onboarding
  const slides = [
    {
      image: Slide1,
      title: "Bergabung Bersama Kami",
      subtitle:
        "Persiapkan dirimu lebih awal untuk CPNS 2026 dengan latihan dan analisis lengkap.",
    },
    {
      image: Slide2,
      title: "Belajar Lebih Cerdas",
      subtitle:
        "Rasakan simulasi CAT yang realistis dan tingkatkan kepercayaan diri sebelum ujian.",
    },
    {
      image: Slide3,
      title: "Pantau Progres Belajarmu",
      subtitle:
        "Lihat analisis kemampuan dan rekomendasi belajar otomatis dari sistem kami.",
    },
  ];

  // 🔹 Ganti slide otomatis
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // 🔹 Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "password") {
      checkPasswordStrength(value);
    }
  };

  // 🔹 Cek Kekuatan Password
  const checkPasswordStrength = (password) => {
    if (password.length < 8) {
      setPasswordStrength("Lemah");
    } else if (!/[0-9]/.test(password) || !/[!@#$%^&*]/.test(password)) {
      setPasswordStrength("Sedang");
    } else {
      setPasswordStrength("Kuat");
    }
  };

  // 🔹 Validasi sederhana
  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim())
      newErrors.fullName = "Nama lengkap wajib diisi";
    if (!formData.email.trim()) newErrors.email = "Email wajib diisi";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Format email tidak valid";
    if (!formData.password.trim()) newErrors.password = "Password wajib diisi";
    else if (formData.password.length < 8)
      newErrors.password = "Password minimal 8 karakter";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🔹 Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData,
        { withCredentials: true }
      );

      if (data.status === "success") {
        toast.success(data.message || "Registrasi berhasil");
        login(data.data);
        navigate("/lengkapi-profil");
      } else {
        toast.error(data.message || "Registrasi gagal");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Terjadi kesalahan saat registrasi"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* ================= LEFT SLIDER ================= */}
      <div className="hidden lg:flex flex-col justify-center items-center w-1/2 bg-gradient-to-br from-[#279DDC]/5 to-white px-10 relative overflow-hidden">
        <div className="absolute top-[-80px] left-[-60px] w-80 h-80 bg-[#279DDC]/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 bg-[#67C090]/10 blur-3xl rounded-full"></div>

        {/* Gambar dan teks */}
        <div className="relative z-10 text-center max-w-md mx-auto transition-all duration-700 ease-in-out">
          <img
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            className="w-full max-w-sm mx-auto mb-8 drop-shadow-none"
          />
          <h2 className="text-2xl font-semibold text-slate-900 mb-3">
            {slides[currentSlide].title}
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            {slides[currentSlide].subtitle}
          </p>
        </div>

        {/* Indicator dots */}
        <div className="flex gap-2 mt-10">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === currentSlide ? "bg-[#279DDC]" : "bg-slate-300"
                }`}
            ></div>
          ))}
        </div>
      </div>

      {/* ================= RIGHT REGISTER FORM ================= */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 relative px-8 md:px-12">
        {/* Tombol kembali */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-6 left-6 flex items-center gap-2 text-[#279DDC] hover:text-[#1b8ac1] font-medium transition-all"
        >
          <FaArrowLeft className="text-sm" />
          <span className="text-sm md:text-base">Kembali</span>
        </button>

        {/* Card Form */}
        <div className="w-full max-w-xl bg-white rounded-3xl p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              Daftar Akun Baru
            </h1>
            <p className="text-slate-600 mt-2 text-sm">
              Mulai perjalanan suksesmu bersama{" "}
              <span className="text-[#279DDC] font-semibold">Ajari Aku</span>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Nama */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap Anda"
                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-0 ${errors.fullName
                  ? "border-red-300 focus:border-red-500"
                  : "border-slate-300 focus:border-[#279DDC]"
                  }`}
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="nama@email.com"
                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-0 ${errors.email
                  ? "border-red-300 focus:border-red-500"
                  : "border-slate-300 focus:border-[#279DDC]"
                  }`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimal 8 karakter"
                  className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-0 ${errors.password
                    ? "border-red-300 focus:border-red-500"
                    : "border-slate-300 focus:border-[#279DDC]"
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {/* Indikator Kekuatan Password */}
              {formData.password && (
                <div className="mt-2 text-xs font-semibold">
                  Kekuatan Password:{" "}
                  <span
                    className={`${passwordStrength === "Lemah"
                      ? "text-red-500"
                      : passwordStrength === "Sedang"
                        ? "text-yellow-500"
                        : "text-green-500"
                      }`}
                  >
                    {passwordStrength}
                  </span>
                </div>
              )}
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Tombol Daftar */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${loading
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-[#279DDC] hover:bg-[#1b8ac1] text-white"
                }`}
            >
              {loading ? "Memproses..." : "Daftar Sekarang"}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-slate-600 text-sm mt-6">
            Sudah punya akun?{" "}
            <Link
              to="/login"
              className="text-[#279DDC] hover:underline font-semibold"
            >
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
