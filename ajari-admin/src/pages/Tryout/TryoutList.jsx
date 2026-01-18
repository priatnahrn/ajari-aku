import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Search, Filter, BookOpen, Clock, AlertCircle, Layers } from "lucide-react";
import toast from "react-hot-toast";
import { getPackages, deletePackage } from "../../services/exerciseService";

const TryoutList = () => {
    const navigate = useNavigate();
    const [packages, setPackages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filter, setFilter] = useState("ALL"); // ALL, TWK, TIU, TKP, SKD
    const [searchTerm, setSearchTerm] = useState("");

    const fetchPackages = async () => {
        try {
            setIsLoading(true);
            const data = await getPackages(filter === "ALL" ? "" : filter, "TRYOUT");
            setPackages(data);
        } catch (error) {
            toast.error("Gagal memuat data tryout");
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchPackages();
    }, [filter]);

    const handleDelete = async (id) => {
        if (window.confirm("Apakah Anda yakin ingin menghapus tryout ini?")) {
            try {
                await deletePackage(id);
                toast.success("Tryout berhasil dihapus");
                fetchPackages();
            } catch (error) {
                toast.error("Gagal menghapus tryout");
            }
        }
    };

    const filteredPackages = packages.filter(pkg =>
        pkg.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 font-inter">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Manajemen Tryout</h1>
                    <p className="text-slate-500 mt-1">Kelola simulasi ujian CAT (Computer Assisted Test)</p>
                </div>
                <button
                    onClick={() => navigate("/tryout/new")}
                    className="flex items-center gap-2 px-5 py-2.5 bg-[#279DDC] text-white rounded-xl hover:bg-[#208cc2] transition-all shadow-lg shadow-blue-200 font-medium"
                >
                    <Plus size={20} />
                    Buat Tryout Baru
                </button>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                    {["ALL", "SKD", "TWK", "TIU", "TKP"].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${filter === cat
                                ? "bg-[#279DDC] text-white shadow-md shadow-blue-100"
                                : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                                }`}
                        >
                            {cat === "ALL" ? "Semua Kategori" : cat}
                        </button>
                    ))}
                </div>

                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Cari tryout..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#279DDC]/20 focus:border-[#279DDC] transition-all text-sm"
                    />
                </div>
            </div>

            {/* Content */}
            {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map((n) => (
                        <div key={n} className="h-48 bg-slate-100 rounded-xl animate-pulse"></div>
                    ))}
                </div>
            ) : filteredPackages.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-200">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <BookOpen className="text-slate-300" size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">Belum ada Tryout</h3>
                    <p className="text-slate-500 max-w-sm mx-auto mt-2 mb-6">
                        {searchTerm ? "Tidak ditemukan tryout dengan kata kunci tersebut." : "Mulai buat tryout pertama Anda untuk simulasi ujian."}
                    </p>
                    <button
                        onClick={() => navigate("/tryout/new")}
                        className="text-[#279DDC] font-bold hover:underline"
                    >
                        Buat Tryout Sekarang
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPackages.map((pkg) => (
                        <div key={pkg.id} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg hover:border-blue-200 transition-all duration-300 group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-50 to-transparent rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide ${pkg.category === 'TWK' ? 'bg-red-50 text-red-600' :
                                        pkg.category === 'TIU' ? 'bg-yellow-50 text-yellow-600' :
                                            pkg.category === 'TKP' ? 'bg-green-50 text-green-600' :
                                                'bg-purple-50 text-purple-600'
                                        }`}>
                                        {pkg.category}
                                    </span>
                                    <span className={`flex items-center gap-1.5 text-xs font-bold ${pkg.isActive ? "text-emerald-500" : "text-slate-400"}`}>
                                        <span className={`w-2 h-2 rounded-full ${pkg.isActive ? "bg-emerald-500" : "bg-slate-300"}`}></span>
                                        {pkg.isActive ? "Aktif" : "Draft"}
                                    </span>
                                </div>

                                <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-[#279DDC] transition-colors">
                                    {pkg.title}
                                </h3>
                                <p className="text-slate-500 text-sm mb-6 line-clamp-2 h-10">
                                    {pkg.description || "Tidak ada deskripsi"}
                                </p>

                                <div className="flex items-center gap-4 mb-6 text-xs text-slate-500 font-medium">
                                    {(pkg._count?.subPackages > 0 || (pkg.subPackages && pkg.subPackages.length > 0)) ? (
                                        <div className="flex items-center gap-1.5 bg-purple-50 px-2.5 py-1.5 rounded-md text-purple-600 font-bold border border-purple-100">
                                            <Layers size={14} />
                                            {pkg._count?.subPackages || pkg.subPackages.length} Sub-Test
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-md">
                                            <BookOpen size={14} className="text-[#279DDC]" />
                                            {pkg.totalQuestions || pkg._count?.questions || 0} Soal
                                        </div>
                                    )}

                                    <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-md">
                                        <Clock size={14} className="text-[#279DDC]" />
                                        {pkg.duration} Menit
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-4 border-t border-slate-100">
                                    <button
                                        onClick={() => navigate(`/tryout/${pkg.id}`)}
                                        className="flex-1 px-4 py-2 bg-slate-50 text-slate-700 rounded-lg text-sm font-bold hover:bg-slate-100 transition-colors"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(pkg.id)}
                                        className="px-4 py-2 text-red-500 bg-red-50 rounded-lg text-sm font-bold hover:bg-red-100 transition-colors"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default TryoutList;
