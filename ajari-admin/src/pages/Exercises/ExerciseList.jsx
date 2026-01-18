import { useState, useEffect } from "react";
import { Plus, Search, Edit, Trash2, BookOpen, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getPackages, deletePackage } from "../../services/exerciseService";
import toast from "react-hot-toast";

const ExerciseList = () => {
    const navigate = useNavigate();
    const [exercises, setExercises] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [categoryFilter, setCategoryFilter] = useState("");

    const fetchExercises = async () => {
        try {
            setIsLoading(true);
            const params = categoryFilter ? { category: categoryFilter } : {};
            const data = await getPackages(params);
            setExercises(data);
        } catch (error) {
            console.error(error);
            toast.error("Gagal memuat daftar latihan soal");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchExercises();
    }, [categoryFilter]);

    const handleDelete = async (id) => {
        if (!window.confirm("Apakah Anda yakin ingin menghapus paket soal ini?")) return;

        try {
            await deletePackage(id);
            toast.success("Paket soal berhasil dihapus");
            fetchExercises();
        } catch (error) {
            console.error(error);
            toast.error("Gagal menghapus paket soal");
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Latihan Soal</h1>
                    <p className="text-slate-500">Kelola paket soal, kuis, dan tryout</p>
                </div>
                <button
                    onClick={() => navigate("/exercises/new")}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-[#279DDC] text-white rounded-lg hover:bg-[#208cc2] transition-colors font-medium"
                >
                    <Plus size={18} />
                    Buat Paket Baru
                </button>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-200">
                <div className="flex items-center gap-2 text-slate-500">
                    <Filter size={18} />
                    <span className="text-sm font-medium">Filter:</span>
                </div>
                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="bg-gray-50 border border-gray-200 text-slate-700 text-sm rounded-lg focus:ring-[#279DDC] focus:border-[#279DDC] p-2.5 outline-none transition-all"
                >
                    <option value="">Semua Kategori</option>
                    <option value="TWK">TWK</option>
                    <option value="TIU">TIU</option>
                    <option value="TKP">TKP</option>
                    <option value="SKD">SKD (Campuran)</option>
                </select>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-200 text-slate-600 text-xs uppercase font-semibold">
                            <tr>
                                <th className="px-6 py-4">Judul Paket</th>
                                <th className="px-6 py-4">Kategori</th>
                                <th className="px-6 py-4 text-center">Jumlah Soal</th>
                                <th className="px-6 py-4 text-center">Passing Grade</th>
                                <th className="px-6 py-4 text-center">Status</th>
                                <th className="px-6 py-4 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {isLoading ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-8 text-center text-slate-500">
                                        Memuat data...
                                    </td>
                                </tr>
                            ) : exercises.length > 0 ? (
                                exercises.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-[#279DDC]/10 rounded-lg text-[#279DDC]">
                                                    <BookOpen size={18} />
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-slate-900">{item.title}</p>
                                                    <p className="text-xs text-slate-500 line-clamp-1">{item.description || "Tidak ada deskripsi"}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold
                                                ${item.category === 'TWK' ? 'bg-red-100 text-red-600' :
                                                    item.category === 'TIU' ? 'bg-yellow-100 text-yellow-600 line-through decoration-transparent' : // line-through trick to reset style if needed, but standard tailwind is fine
                                                        item.category === 'TKP' ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600'
                                                }
                                            `}>
                                                {item.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center text-slate-600">
                                            {item.totalQuestions || 0} Soal
                                        </td>
                                        <td className="px-6 py-4 text-center text-slate-600 font-medium">
                                            {item.passingGrade}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-2 py-0.5 rounded text-xs font-medium border
                                                ${item.isActive
                                                    ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                                                    : "bg-slate-50 text-slate-500 border-slate-200"
                                                }
                                            `}>
                                                {item.isActive ? "Aktif" : "Tidak Aktif"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => navigate(`/exercises/${item.id}`)}
                                                    className="p-2 text-slate-400 hover:text-[#279DDC] hover:bg-blue-50 rounded-lg transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Hapus"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                                        <div className="flex flex-col items-center gap-2">
                                            <BookOpen size={32} className="text-gray-300" />
                                            <p>Belum ada paket soal. Silakan buat baru.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ExerciseList;
