import React, { useState, useEffect } from "react";
import { Menu, X, LogOut } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import Logo from "../assets/brands/logo-ajari-3.png";

const Navbar = ({ user: userProp, handleLogout: handleLogoutProp }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(userProp || null);

  useEffect(() => {
    // Cek user dari props atau localStorage
    if (userProp) {
      setCurrentUser(userProp);
    } else {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        try {
          setCurrentUser(JSON.parse(storedUser));
        } catch (error) {
          console.error("Error parsing user data:", error);
        }
      }
    }
  }, [userProp]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onLogout = () => {
    if (handleLogoutProp) {
      handleLogoutProp();
    } else {
      localStorage.removeItem("user");
      setCurrentUser(null);
      toast.success("Berhasil keluar");
      navigate("/login");
    }
    setIsProfileMenuOpen(false);
    setIsMenuOpen(false);
  };

  const navItems = [
    { name: "Beranda", to: "/" },
    { name: "Langganan", to: "/langganan" },
    { name: "Blog", to: "/blog" },
    { name: "Try Out", to: "/try-out" },
    // { name: "Tentang", to: "/tentang" },
  ];

  // Fungsi untuk ambil inisial nama
  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 w-full border-b border-slate-200 transition-all duration-300 ${isScrolled ? "bg-white shadow-sm" : "bg-white/90 backdrop-blur-md"
          }`}
        style={{ fontFamily: "var(--font-inter)" }}
      >
        <div className="flex justify-center items-center py-3 md:py-4">
          <div className="flex items-center justify-between w-[90%] xl:w-[80%]">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 cursor-pointer">
              <img
                src={Logo}
                alt="AJARI Logo"
                className="h-6 md:h-8 object-contain"
              />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-6">
              {navItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.to}
                  className={`text-sm transition-colors duration-200 ${location.pathname === item.to
                    ? "text-[#279DDC] font-semibold"
                    : "text-slate-600 hover:text-[#279DDC]"
                    }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-4 relative">
              {currentUser ? (
                <>
                  {/* Profil saat login */}
                  <div
                    className="flex items-center space-x-2 cursor-pointer"
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  >
                    {currentUser?.photo ? (
                      <img
                        src={currentUser.photo}
                        alt="Profile"
                        className="w-9 h-9 rounded-full object-cover border border-slate-200"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-[#279DDC] flex items-center justify-center text-white font-semibold border border-slate-200">
                        {getInitials(currentUser?.fullName || currentUser?.name)}
                      </div>
                    )}
                    <span className="text-sm font-medium text-slate-700">
                      {currentUser?.fullName || currentUser?.name || "Pengguna"}
                    </span>
                  </div>

                  {/* Dropdown Menu */}
                  {isProfileMenuOpen && (
                    <div className="absolute top-12 right-0 bg-white border border-slate-200 rounded-xl shadow-md w-44 py-2">
                      <button
                        onClick={() => navigate("/dashboard")}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 text-slate-700"
                      >
                        Dashboard
                      </button>
                      <button
                        onClick={() => navigate("/lengkapi-profil")}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 text-slate-700"
                      >
                        Profil Saya
                      </button>
                      <button
                        onClick={onLogout}
                        className="w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-slate-50 text-red-500"
                      >
                        <LogOut size={15} />
                        Keluar
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {/* Jika belum login */}
                  <Link
                    to="/login"
                    className="px-5 py-2 rounded-full text-slate-600 border border-slate-200 hover:border-[#279DDC] hover:text-[#279DDC] transition-all duration-300"
                  >
                    Masuk
                  </Link>
                  <Link
                    to="/register"
                    className="px-5 py-2 rounded-full bg-[#279DDC] text-white font-semibold hover:bg-[#208cc2] transition-all duration-300"
                  >
                    Daftar
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-all duration-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-slate-600" />
              ) : (
                <Menu className="w-6 h-6 text-slate-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white">
            <div className="flex flex-col items-start px-5 py-4 space-y-3">
              {navItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-[15px] w-full py-2 ${location.pathname === item.to
                    ? "text-[#279DDC] font-semibold"
                    : "text-slate-700 hover:text-[#279DDC]"
                    }`}
                >
                  {item.name}
                </Link>
              ))}

              {currentUser ? (
                <>
                  <div className="pt-4 border-t w-full">
                    <button
                      onClick={onLogout}
                      className="w-full py-2 text-left text-red-500 font-medium flex items-center gap-2"
                    >
                      <LogOut size={16} />
                      Keluar
                    </button>
                  </div>
                </>
              ) : (
                <div className="pt-4 w-full flex flex-col space-y-2">
                  <Link
                    to="/login"
                    className="w-full py-2 border border-slate-200 rounded-full text-center text-slate-700 hover:border-[#279DDC] hover:text-[#279DDC] transition-all duration-300"
                  >
                    Masuk
                  </Link>
                  <Link
                    to="/register"
                    className="w-full py-2 rounded-full bg-[#279DDC] text-white text-center font-semibold hover:bg-[#208cc2] transition-all duration-300"
                  >
                    Daftar
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Spacer untuk menghindari tumpang tindih konten */}
      <div className="h-20 md:h-24"></div>
    </>
  );
};

export default Navbar;
