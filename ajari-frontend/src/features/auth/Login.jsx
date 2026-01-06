import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { FaArrowLeft, FaEye, FaEyeSlash } from "react-icons/fa";

// 🖼️ Import gambar ilustrasi onboarding
import Slide1 from "../../assets/brands/latihan-soal.png";
import Slide2 from "../../assets/brands/cat-simulation.png";
import Slide3 from "../../assets/brands/progress-latihan.png";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // 🔹 Data slide onboarding
  const slides = [
    {
      image: Slide1,
      title: "Latihan Soal CPNS Terlengkap",
      subtitle:
        "Tingkatkan peluang kelulusanmu dengan ribuan soal dan pembahasan terkini.",
    },
    {
      image: Slide2,
      title: "Simulasi CAT Resmi",
      subtitle:
        "Rasakan pengalaman ujian seperti sesungguhnya dan atasi rasa gugup sebelum tes.",
    },
    {
      image: Slide3,
      title: "Analisis & Rekomendasi Belajar",
      subtitle:
        "AI akan membantumu mengetahui kelemahan dan area yang perlu ditingkatkan.",
    },
  ];

  // 🔹 Ganti slide otomatis
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // 🔹 Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 Validasi sederhana
  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = "Email wajib diisi";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password wajib diisi";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password minimal 8 karakter";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🔹 Handle submit login
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData,
        { withCredentials: true }
      );

      if (data.status === "success") {
        localStorage.setItem("user", JSON.stringify(data.data));
        toast.success("Login berhasil! Selamat datang 👋");
        navigate("/dashboard");
      } else {
        toast.error(data.message || "Login gagal");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Terjadi kesalahan saat login"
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
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === currentSlide ? "bg-[#279DDC]" : "bg-slate-300"
              }`}
            ></div>
          ))}
        </div>
      </div>

      {/* ================= RIGHT LOGIN FORM ================= */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 relative px-8 md:px-12">
        {/* Card Form */}
        <div className="w-full max-w-xl bg-white rounded-3xl p-8 md:p-10">
          {/* Tombol kembali */}
          <button
            onClick={() => navigate("/")}
            className="absolute top-6 left-6 flex items-center gap-2 text-[#279DDC] hover:text-[#1b8ac1] font-medium transition-all"
          >
            <FaArrowLeft className="text-sm" />
            <span className="text-sm md:text-base">Kembali</span>
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              Selamat Datang Kembali
            </h1>
            <p className="text-slate-600 mt-2 text-sm">
              Masuk untuk melanjutkan perjalanan belajarmu bersama{" "}
              <span className="text-[#279DDC] font-semibold">Ajari Aku</span>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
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
                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-0 ${
                  errors.email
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
                  placeholder="Masukkan password Anda"
                  className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-0 ${
                    errors.password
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
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Tombol Login */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                loading
                  ? "bg-gray-400 cursor-not-allowed text-white"
                  : "bg-[#279DDC] hover:bg-[#1b8ac1] text-white"
              }`}
            >
              {loading ? "Memproses..." : "Masuk Sekarang"}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center text-slate-600 text-sm">
            <p>
              Belum punya akun?{" "}
              <Link
                to="/register"
                className="text-[#279DDC] hover:underline font-semibold"
              >
                Daftar di sini
              </Link>
            </p>
            <p className="mt-2">
              <Link
                to="/lupa-password"
                className="text-[#279DDC]/80 hover:text-[#279DDC] font-medium hover:underline"
              >
                Lupa Password?
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
