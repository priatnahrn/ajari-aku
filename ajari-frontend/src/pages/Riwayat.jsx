import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react"; // Added icons
import Header from "../components/Header";
import axios from "axios";
import toast from "react-hot-toast";

const Riwayat = () => {
    const location = useLocation();
    const isTryout = location.pathname.includes("tryout");
    const title = isTryout ? "Riwayat Try Out" : "Riwayat Latihan Soal";
    const typeLabel = isTryout ? "Try Out" : "Latihan";

    const [historyData, setHistoryData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const { data } = await axios.get("http://localhost:5000/api/exercises/history", {
                    withCredentials: true
                });

                // Filter based on route to distinguish between "Try Out" and regular "Latihan"
                const filteredData = data.filter(item => {
                    const isItemTryout = item.title.toLowerCase().includes("try out") || item.category === "SKD" || item.category === "TRYOUT";
                    return isTryout ? isItemTryout : !isItemTryout;
                });

                setHistoryData(filteredData);
            } catch (error) {
                console.error("Failed to fetch history", error);
                toast.error("Gagal memuat riwayat");
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, [isTryout]);

    return (
        <div className="min-h-screen bg-slate-50 font-inter pt-28 pb-12">
            <Header />

            <main className="max-w-6xl mx-auto px-4">
                <div className="flex items-center gap-4 mb-8">
                    <Link to="/dashboard" className="p-2 bg-white rounded-xl border border-slate-200 hover:bg-slate-50 transition-all">
                        <ArrowLeft className="text-slate-600" size={20} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
                        <p className="text-slate-500 text-sm">{isTryout ? "Lihat hasil try out yang telah kamu kerjakan." : "Daftar riwayat latihan soal yang telah selesai."}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {loading ? (
                        <div className="col-span-full text-center py-12 text-slate-500">Memuat riwayat...</div>
                    ) : historyData.length > 0 ? (
                        historyData.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-[#279DDC] transition-all cursor-pointer relative group flex flex-col justify-between min-h-[180px]"
                            >
                                <div>
                                    <div className="flex justify-between items-start mb-4">
                                        <div className={`p-3 rounded-2xl flex items-center justify-center ${item.isPassed ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                            {item.isPassed ? <CheckCircle size={24} /> : <XCircle size={24} />}
                                        </div>
                                        <span className="bg-slate-50 border border-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-600">
                                            {item.score} Poin
                                        </span>
                                    </div>

                                    <h3 className="text-lg font-bold text-slate-900 mb-1 leading-snug line-clamp-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-xs text-slate-500 mb-4">
                                        {new Date(item.date).toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })} • {item.duration}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-auto">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.isPassed
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                        }`}>
                                        {item.status}
                                    </span>
                                    <Link
                                        to={`/latihan-soal/hasil/${item.id}`}
                                        state={{ result: { ...item, attemptId: item.id, correctCount: 0, totalQuestions: 0 } }}
                                        className="text-[#279DDC] font-bold text-sm hover:underline"
                                    >
                                        Lihat Detail
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-slate-200 border-dashed">
                            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                                <AlertCircle className="text-slate-300 w-10 h-10" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Belum Ada Riwayat {typeLabel}</h3>
                            <p className="text-slate-500 max-w-xs mx-auto mb-6">Kamu belum mengerjakan {typeLabel.toLowerCase()} apapun. Yuk mulai asah kemampuanmu!</p>
                            <Link to={isTryout ? "/try-out" : "/latihan-soal"} className="inline-flex px-8 py-3 bg-[#279DDC] text-white rounded-xl font-bold hover:bg-[#2088c2] transition-all shadow-lg shadow-blue-500/20">
                                Mulai {typeLabel}
                            </Link>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Riwayat;
