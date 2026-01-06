import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validateEmail = (value) => {
    if (!value.trim()) return "Email wajib diisi";
    if (!/\S+@\S+\.\S+/.test(value)) return "Format email tidak valid";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailError = validateEmail(email);
    setError(emailError);
    setSuccess("");

    if (!emailError) {
      console.log("Link reset dikirim ke:", email);
      setSuccess("Link reset password telah dikirim ke email Anda 📩");
      setEmail("");
    }
  };

  return (
    <div className="flex min-h-screen bg-white justify-center items-center relative px-8 md:px-12">
      {/* Tombol kembali */}
      <button
        onClick={() => navigate("/login")}
        className="absolute top-6 left-6 flex items-center gap-2 text-[#279DDC] hover:text-[#1b8ac1] font-medium transition-all"
      >
        <FaArrowLeft className="text-sm" />
        <span className="text-sm md:text-base">Kembali</span>
      </button>

      {/* Card Form */}
      <div className="w-full max-w-md bg-white rounded-3xl p-8 md:p-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-[#279DDC]/10 rounded-2xl mb-4">
            <span className="text-[#279DDC] text-2xl font-bold">A</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            Lupa Password?
          </h1>
          <p className="text-slate-600 mt-2 text-sm">
            Masukkan alamat email Anda untuk menerima link reset password.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-0 ${
                error
                  ? "border-red-300 focus:border-red-500"
                  : "border-slate-300 focus:border-[#279DDC]"
              }`}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
            {success && (
              <p className="text-green-600 text-sm mt-2 font-medium">{success}</p>
            )}
          </div>

          {/* Tombol Submit */}
          <button
            type="submit"
            className="w-full bg-[#279DDC] hover:bg-[#1b8ac1] text-white py-3 rounded-xl font-semibold transition-all duration-300"
          >
            Kirim Link Reset
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center text-slate-600 text-sm">
          <p>
            Sudah ingat password?{" "}
            <Link
              to="/login"
              className="text-[#279DDC] hover:underline font-semibold"
            >
              Kembali ke Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
