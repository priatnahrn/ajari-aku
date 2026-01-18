import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation, useParams } from "react-router-dom"; // 🆕
import { ArrowLeft, BookOpen, Brain, Clock, ChevronRight, Search as SearchIcon, Heart } from "lucide-react";
import axios from "axios";
import Header from "../components/Header";
import Garuda from "../assets/icons/garuda.png";
import Fuzzy from "../assets/icons/fuzzy.png";
import Personality from "../assets/icons/personality.png";

const categories = [
    {
        id: "twk",
        title: "Tes Wawasan Kebangsaan",
        subtitle: "Sejarah, UUD 1945, Pancasila",
        icon: Garuda,
        bg: "bg-white",
        border: "border-slate-200",
        hoverBorder: "hover:border-[#279DDC]",
        accentText: "text-[#279DDC]",
        iconBg: "bg-blue-50",
        countLabel: "3.500+ Soal",
    },
    {
        id: "tiu",
        title: "Tes Intelegensi Umum",
        subtitle: "Logika, Numerik, Verbal",
        icon: Fuzzy,
        bg: "bg-white",
        border: "border-slate-200",
        hoverBorder: "hover:border-yellow-400",
        accentText: "text-yellow-600",
        iconBg: "bg-yellow-50",
        countLabel: "3.500+ Soal",
    },
    {
        id: "tkp",
        title: "Tes Karakteristik Pribadi",
        subtitle: "Pelayanan Publik, Integritas",
        icon: Personality,
        bg: "bg-white",
        border: "border-slate-200",
        hoverBorder: "hover:border-red-400",
        accentText: "text-red-500",
        iconBg: "bg-red-50",
        countLabel: "3.000+ Soal",
    },
];

const Latihan = () => {
    const navigate = useNavigate();
    const { categoryId } = useParams(); // 🆕 Get category from URL
    const [searchTerm, setSearchTerm] = useState("");
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(false);

    // Determine selected category based on URL param
    const selectedCategory = categoryId ? categories.find(c => c.id === categoryId) : null;

    // 🆕 Fetch packages from API
    useEffect(() => {
        if (selectedCategory) {
            const fetchPackages = async () => {
                setLoading(true);
                try {
                    const response = await axios.get(`http://localhost:5000/api/exercises?category=${selectedCategory.id.toUpperCase()}`, {
                        withCredentials: true
                    });
                    setPackages(response.data);
                } catch (error) {
                    console.error("Failed to fetch packages", error);
                    // Optional: toast.error("Gagal memuat paket soal");
                } finally {
                    setLoading(false);
                }
            };
            fetchPackages();
        } else {
            setPackages([]); // Clear packages when not in a category
            setLoading(false); // Ensure loading is false
        }
    }, [selectedCategory]);

    const [popularPackages, setPopularPackages] = useState([]);

    // 🆕 Fetch popular packages (limit 3)
    useEffect(() => {
        const fetchPopular = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/exercises?limit=3`, {
                    withCredentials: true
                });
                setPopularPackages(response.data);
            } catch (error) {
                console.error("Failed to fetch popular packages", error);
            }
        };
        fetchPopular();
    }, []);

    const currentPackages = packages;
    // const recentBundles = ... (Removed Mock)

    return (
        <div className="min-h-screen bg-slate-50 font-inter pt-24 pb-12">
            <Header />

            <main className="max-w-6xl mx-auto px-4">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => {
                                if (selectedCategory) {
                                    navigate("/latihan-soal");
                                } else {
                                    navigate("/dashboard");
                                }
                            }}
                            className="p-2 bg-white rounded-xl border border-slate-200 hover:bg-slate-50 transition-all"
                        >
                            <ArrowLeft className="text-slate-600" size={20} />
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">
                                {selectedCategory ? selectedCategory.title : "Bank Latihan Soal"}
                            </h1>
                            <p className="text-slate-500 text-sm">
                                {selectedCategory
                                    ? "Pilih paket latihan yang ingin kamu kerjakan."
                                    : "Ribuan latihan soal untuk persiapan ujianmu."}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                {!selectedCategory ? (
                    <>
                        {/* Categories Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
                            {categories.map((cat) => (
                                <div
                                    key={cat.id}
                                    onClick={() => navigate(`/latihan-soal/kategori/${cat.id}`)}
                                    className={`${cat.bg} border ${cat.border} ${cat.hoverBorder} rounded-xl p-6 hover:shadow-md transition-all cursor-pointer relative group`}
                                >
                                    <div className="flex flex-col h-full justify-between min-h-[140px]">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className={`${cat.iconBg} p-3 rounded-xl`}>
                                                <img src={cat.icon} alt={cat.title} className="w-10 h-10 object-contain" />
                                            </div>
                                            <span className="text-xs font-bold px-3 py-1.5 bg-slate-100 text-slate-600 rounded-full">
                                                {cat.countLabel}
                                            </span>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-1">
                                                {cat.title}
                                            </h3>
                                            <p className="text-xs text-slate-500">
                                                {cat.subtitle}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Recent Section */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                            <h2 className="text-xl font-bold text-slate-900">
                                🔥 Latihan Populer
                            </h2>
                            <div className="relative w-full md:w-72">
                                <SearchIcon
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                    size={18}
                                />
                                <input
                                    type="text"
                                    placeholder="Cari paket latihan..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#279DDC]"
                                />
                            </div>
                        </div>

                        <div className="grid gap-4 mb-10">
                            {popularPackages.length > 0 ? (
                                popularPackages
                                    .filter(item => item.title.toLowerCase().includes(searchTerm.toLowerCase()))
                                    .map((item) => (
                                        <div
                                            key={item.id}
                                            onClick={() => navigate(`/latihan-soal/paket/${item.id}`)}
                                            className="bg-white p-5 rounded-xl border border-slate-200 hover:border-[#279DDC] transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group cursor-pointer"
                                        >
                                            <div className="flex items-start gap-4">
                                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#279DDC]">
                                                    <BookOpen size={24} />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-slate-900 group-hover:text-[#279DDC] transition-colors">
                                                        {item.title}
                                                    </h3>
                                                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-1.5">
                                                        <span className="bg-slate-100 px-2.5 py-1 rounded-md text-slate-600 font-semibold">
                                                            {item.category}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Brain size={14} /> {item.totalQuestions} Soal
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Clock size={14} /> {item.duration} mnt
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto">
                                                <div className="flex gap-2">
                                                    {item.accessType === "PREMIUM" && (
                                                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-700">
                                                            Premium
                                                        </span>
                                                    )}
                                                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-green-100 text-green-700">
                                                        Baru
                                                    </span>
                                                </div>
                                                <ChevronRight className="text-slate-300 group-hover:text-[#279DDC] transition-colors" />
                                            </div>
                                        </div>
                                    ))
                            ) : (
                                <div className="text-center py-8 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
                                    <p className="text-slate-500 text-sm">Belum ada latihan populer saat ini.</p>
                                </div>
                            )}
                        </div>

                        {/* Donasi Section */}
                        <div className="flex justify-center border-t border-slate-200 pt-8">
                            <button className="flex items-center gap-2 bg-pink-50 text-pink-600 px-6 py-3 rounded-full font-semibold hover:bg-pink-100 transition-all border border-pink-100">
                                <Heart className="fill-pink-600" size={18} />
                                Mau berkontribusi soal? Donasi disini
                            </button>
                        </div>
                    </>
                ) : (
                    /* Package List View (Drill Down) */
                    <div className="animate-fade-in">
                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {[1, 2, 3, 4, 5, 6].map((i) => (
                                    <div key={i} className="bg-white rounded-xl border border-slate-200 p-5 h-40 animate-pulse">
                                        <div className="flex justify-between mb-4">
                                            <div className="w-8 h-8 bg-slate-200 rounded-xl"></div>
                                        </div>
                                        <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                                        <div className="h-3 bg-slate-200 rounded w-full mb-4"></div>
                                        <div className="h-8 bg-slate-200 rounded w-1/4 mt-auto"></div>
                                    </div>
                                ))}
                            </div>
                        ) : currentPackages.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {currentPackages.map((pkg) => (
                                    <div
                                        key={pkg.id}
                                        onClick={() => navigate(`/latihan-soal/paket/${pkg.id}`)}
                                        className="bg-white rounded-xl border border-slate-200 p-5 hover:border-[#279DDC] transition-all cursor-pointer group relative overflow-hidden"
                                    >
                                        {pkg.accessType === "PREMIUM" && (
                                            <div className="absolute top-0 right-0 bg-gradient-to-bl from-amber-200 to-amber-100 text-amber-800 text-[10px] font-bold px-3 py-1 rounded-bl-xl">
                                                PREMIUM
                                            </div>
                                        )}
                                        <div className="flex items-start justify-between mb-4">
                                            <div className={`${selectedCategory.iconBg} p-2 rounded-xl`}>
                                                <img src={selectedCategory.icon} alt={selectedCategory.title} className="w-8 h-8 object-contain" />
                                            </div>
                                        </div>
                                        <h3 className="font-bold text-slate-900 mb-1 group-hover:text-[#279DDC] transition-colors">
                                            {pkg.title}
                                        </h3>
                                        <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                                            {pkg.description || "Latihan intensif untuk maksimalkan skormu"}
                                        </p>
                                        <div className="flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 pt-3">
                                            <div className="flex items-center gap-3">
                                                <span className="flex items-center gap-1 font-medium">
                                                    <BookOpen size={14} className="text-slate-400" />
                                                    {pkg.totalQuestions} Soal
                                                </span>
                                                <span className="flex items-center gap-1 font-medium">
                                                    <Clock size={14} className="text-slate-400" />
                                                    {pkg.duration} mnt
                                                </span>
                                            </div>
                                            {pkg.attempts?.length > 0 ? (
                                                <span className={`font-bold px-3 py-1 rounded-full text-[10px] ${pkg.attempts[0].isPassed ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                                                    }`}>
                                                    Nilai: {pkg.attempts[0].score}
                                                </span>
                                            ) : (
                                                <button className="text-[#279DDC] font-semibold hover:underline">
                                                    Mulai
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-white rounded-xl border border-slate-200 border-dashed">
                                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <BookOpen className="text-slate-300" size={32} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-1">Belum Ada Paket Soal</h3>
                                <p className="text-slate-500 text-sm max-w-xs mx-auto">
                                    Maaf, belum ada paket soal tersedia untuk kategori ini saat ini. Silakan cek kembali nanti.
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Latihan;
