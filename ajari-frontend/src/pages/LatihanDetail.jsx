import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Clock, HelpCircle, AlertCircle, Play, FileText, CheckCircle } from "lucide-react";
import Header from "../components/Header";
import toast from "react-hot-toast";
import axios from "axios"; // 🆕

const LatihanDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const categoryId = location.state?.categoryId;

    const [packageData, setPackageData] = useState(null); // 🆕
    const [loading, setLoading] = useState(true); // 🆕

    // 🆕 Fetch package details
    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/exercises/${id}`, {
                    withCredentials: true
                });
                setPackageData(response.data);
            } catch (error) {
                console.error("Failed to fetch details", error);
                toast.error("Gagal memuat data latihan");
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchDetail();
    }, [id]);

    const handleStart = () => {
        toast.loading("Menyiapkan soal...");
        setTimeout(() => {
            toast.dismiss();
            navigate(`/latihan-soal/sesi/${id}`);
        }, 1000);
    };

    if (loading) return <div className="text-center pt-32">Loading...</div>;
    if (!packageData) return <div className="text-center pt-32">Paket tidak ditemukan</div>;

    // Use fetched data instead of mock
    const { title, description, category, totalQuestions, duration, passingGrade } = packageData;

    // Default instructions if not from API
    const instructions = [
        "Pastikan koneksi internetmu stabil.",
        "Waktu akan berjalan otomatis saat kamu klik 'Mulai'.",
        "Dilarang membuka tab lain atau melakukan kecurangan.",
        "Skor akan langsung muncul setelah kamu menyelesaikan latihan.",
    ];

    return (
        <div className="min-h-screen bg-slate-50 font-inter pt-24 pb-12">
            <Header />

            <main className="max-w-4xl mx-auto px-4">
                <button
                    onClick={() => navigate(category ? `/latihan-soal/kategori/${category.toLowerCase()}` : "/latihan-soal")}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-6 transition-colors"
                >
                    <ArrowLeft size={20} />
                    <span>Kembali</span>
                </button>

                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    {/* Header Banner */}
                    <div className="bg-gradient-to-r from-[#279DDC] to-[#1b8ac1] p-8 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold mb-3 border border-white/20">
                                {category}
                            </span>
                            <h1 className="text-3xl font-bold mb-2">{title}</h1>
                            <p className="text-blue-100 max-w-xl">{description}</p>
                        </div>
                        {/* Decorative */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    </div>

                    <div className="p-8">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                                    <FileText size={24} />
                                </div>
                                <div>
                                    <p className="text-slate-500 text-xs font-medium">Jumlah Soal</p>
                                    <p className="text-lg font-bold text-slate-900">
                                        {packageData.subPackages && packageData.subPackages.length > 0
                                            ? `${packageData.subPackages.length} Bagian`
                                            : `${totalQuestions} Soal`
                                        }
                                    </p>
                                </div>
                            </div>
                            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center gap-4">
                                <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <p className="text-slate-500 text-xs font-medium">Durasi Waktu</p>
                                    <p className="text-lg font-bold text-slate-900">{duration} Menit</p>
                                </div>
                            </div>
                            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center gap-4">
                                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
                                    <CheckCircle size={24} />
                                </div>
                                <div>
                                    <p className="text-slate-500 text-xs font-medium">Passing Grade</p>
                                    <p className="text-lg font-bold text-slate-900">
                                        {packageData.subPackages && packageData.subPackages.length > 0
                                            ? "Sesuai Sub-test"
                                            : `${passingGrade} Poin`
                                        }
                                    </p>
                                </div>
                            </div>
                        </div>

                        {packageData.subPackages && packageData.subPackages.length > 0 ? (
                            /* Bundle View: List Sub-Tests */
                            <div className="mb-8">
                                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <AlertCircle size={20} className="text-[#279DDC]" />
                                    Daftar Sub-Test
                                </h3>
                                <div className="space-y-4">
                                    {packageData.subPackages.map((sub, idx) => (
                                        <div key={sub.id} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#279DDC] transition-colors group">
                                            <div className="flex items-start gap-4">
                                                <div className="w-10 h-10 bg-slate-100 text-slate-500 rounded-lg flex items-center justify-center font-bold text-sm shrink-0">
                                                    {idx + 1}
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-slate-900 text-lg group-hover:text-[#279DDC] transition-colors">{sub.title}</h4>
                                                    <div className="flex flex-wrap gap-3 mt-1 text-sm text-slate-500">
                                                        <span className="flex items-center gap-1"><FileText size={14} /> {sub.totalQuestions || sub.questions?.length || 0} Soal</span>
                                                        <span className="flex items-center gap-1"><Clock size={14} /> {sub.duration || 30} Menit</span>
                                                        <span className="flex items-center gap-1 text-green-600 font-medium"><CheckCircle size={14} /> PG: {sub.passingGrade}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    toast.loading("Menyiapkan sub-test...");
                                                    setTimeout(() => {
                                                        toast.dismiss();
                                                        navigate(`/latihan-soal/sesi/${sub.id}`); // Navigate to sub-test session
                                                    }, 1000);
                                                }}
                                                className="px-6 py-2.5 bg-[#279DDC] text-white rounded-lg font-bold hover:bg-[#208cc2] transition-colors flex items-center gap-2 shrink-0 whitespace-nowrap"
                                            >
                                                <Play size={18} fill="currentColor" /> Kerjakan
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            /* Single View: Instructions & Big Button */
                            <>
                                <div className="mb-8">
                                    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                        <AlertCircle size={20} className="text-[#279DDC]" />
                                        Petunjuk Pengerjaan
                                    </h3>
                                    <ul className="space-y-3">
                                        {instructions.map((inst, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm">
                                                <span className="flex-shrink-0 w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold text-slate-500 mt-0.5">
                                                    {idx + 1}
                                                </span>
                                                <span className="leading-relaxed">{inst}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-col md:flex-row gap-4 pt-6 border-t border-slate-100">
                                    <button
                                        onClick={handleStart}
                                        className="flex-1 bg-[#279DDC] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#218bbd] transition-all flex items-center justify-center gap-3"
                                    >
                                        <Play size={24} fill="currentColor" />
                                        Mulai Kerjakan Sekarang
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LatihanDetail;
