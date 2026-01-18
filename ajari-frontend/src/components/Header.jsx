import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, LogOut } from "lucide-react";
import toast from "react-hot-toast";
import Logo from "../assets/brands/logo-ajari-3.png";

const Header = ({ user: userProp, handleLogout: handleLogoutProp }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Beranda", to: "/dashboard" },
    { name: "Materi Saya", to: "/materi" },
    { name: "Try Out Saya", to: "/riwayat-tryout" },
    { name: "Latihan Saya", to: "/riwayat-latihan" },
    // { name: "Blog", to: "/blog" },
    // { name: "Tentang", to: "/tentang" },
  ];

  // Fungsi ambil inisial dari nama
  const getInitials = (name) => {
    if (!name) return "U"; // default jika belum ada nama
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full border-b border-slate-200 transition-all duration-300 ${isScrolled ? "bg-white shadow-sm" : "bg-white/80 backdrop-blur-md"
        }`}
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <div className="flex justify-center items-center py-3 md:py-4">
        <div className="flex items-center justify-between w-[90%] xl:w-[80%]">
          {/* Logo */}
          <div
            onClick={() => navigate("/dashboard")}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <img
              src={Logo}
              alt="AJARI Logo"
              className="h-8 md:h-10 object-contain"
            />
          </div>

          {/* Desktop Navigation */}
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

          {/* Right Section */}
          <div className="hidden lg:flex items-center gap-4 relative">
            {/* Profile Section */}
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
        <div className="lg:hidden bg-white">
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
            <div className="pt-4 w-full">
              <button
                onClick={onLogout}
                className="w-full py-2 text-left text-red-500 font-medium flex items-center gap-2"
              >
                <LogOut size={16} />
                Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
