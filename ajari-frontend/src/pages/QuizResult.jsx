import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { CheckCircle, XCircle, Clock, RotateCcw, ArrowLeft, Trophy, Target, Zap } from "lucide-react";
import Header from "../components/Header";
import axios from "axios";
import toast from "react-hot-toast";

const QuizResult = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { id } = useParams(); // attemptId if routed here

    // Initialize state with passed data or null
    const [result, setResult] = useState(state?.result || null);
    const [isReviewMode, setIsReviewMode] = useState(false);
    const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
    const [loading, setLoading] = useState(!state?.result && !!id);

    // Fetch full details if result is missing or incomplete (from history)
    useEffect(() => {
        const fetchResult = async () => {
            if (id && (!result || !result.detailResults)) {
                try {
                    setLoading(true);
                    const { data } = await axios.get(`http://localhost:5000/api/exercises/attempt/${id}`, {
                        withCredentials: true
                    });
                    setResult(data);
                } catch (error) {
                    console.error("Failed to fetch result", error);
                    toast.error("Gagal memuat detail hasil");
                } finally {
                    setLoading(false);
                }
            }
        };

        fetchResult();
    }, [id, result]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 font-inter flex flex-col">
                <Header />
                <div className="flex-1 flex items-center justify-center">
                    <p className="text-slate-500 font-bold animate-pulse">Memuat hasil...</p>
                </div>
            </div>
        );
    }

    if (!result) {
        return (
            <div className="min-h-screen bg-slate-50 font-inter flex flex-col">
                <Header />
                <div className="flex-1 flex items-center justify-center p-4">
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-slate-800 mb-4">Data hasil tidak ditemukan</h2>
                        <button onClick={() => navigate("/latihan-soal")} className="text-[#279DDC] font-bold hover:underline">
                            Kembali ke Latihan
                        </button>
                    </div>
                </div>
            </div>
        );
    }


    const { score, isPassed, correctCount, totalQuestions, attemptId } = result;
    const percentage = Math.round((correctCount / totalQuestions) * 100);

    // Review Mode: Render like QuizSession
    if (isReviewMode && result.detailResults) {
        const currentItem = result.detailResults[currentReviewIndex];
        const isLastQuestion = currentReviewIndex === result.detailResults.length - 1;

        const handleNext = () => {
            if (currentReviewIndex < result.detailResults.length - 1) setCurrentReviewIndex(prev => prev + 1);
        };

        const handlePrev = () => {
            if (currentReviewIndex > 0) setCurrentReviewIndex(prev => prev - 1);
        };

        return (
            <div className="min-h-screen bg-slate-50 font-inter flex flex-col">
                {/* Review Header */}
                <header className="fixed top-0 left-0 right-0 bg-[#0F172A] border-b border-slate-800 z-50 h-16 px-4 md:px-8 flex items-center justify-between">
                    <div className="font-bold text-white hidden md:block text-lg">Pembahasan Soal</div>

                    <div className="flex items-center gap-4">
                        <div className="bg-slate-800 text-slate-300 px-3 py-1 rounded-lg text-sm font-mono">
                            {currentReviewIndex + 1} / {totalQuestions}
                        </div>
                        <button
                            onClick={() => setIsReviewMode(false)}
                            className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors"
                        >
                            Tutup Review
                        </button>
                    </div>
                </header>

                <main className="flex-1 pt-24 pb-20 max-w-6xl mx-auto w-full px-4 grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Left: Question Area */}
                    <div className="lg:col-span-3 space-y-6">
                        <div className="bg-white rounded-xl border border-slate-200 p-6 md:p-8">
                            <div className="flex justify-between items-start mb-6 border-b border-slate-100 pb-4">
                                <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                                    Soal No. {currentReviewIndex + 1}
                                </span>
                                {currentItem.isCorrect ? (
                                    <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1">
                                        <CheckCircle size={14} /> Benar
                                    </span>
                                ) : (
                                    <span className="text-sm font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full flex items-center gap-1">
                                        <XCircle size={14} /> Salah
                                    </span>
                                )}
                            </div>

                            <p className="text-slate-800 text-lg leading-relaxed mb-8 font-medium">
                                {currentItem.questionText}
                            </p>

                            <div className="space-y-3 mb-8">
                                {currentItem.options.map((opt) => {
                                    const isUserAnswer = currentItem.userAnswer === opt.value;
                                    const isCorrectAnswer = currentItem.correctAnswer === opt.value;

                                    let style = "bg-white border-slate-200 text-slate-600";
                                    if (isCorrectAnswer) style = "bg-green-50 border-green-500 text-green-900 font-bold ring-1 ring-green-500";
                                    else if (isUserAnswer && !isCorrectAnswer) style = "bg-red-50 border-red-500 text-red-900 font-bold ring-1 ring-red-500";

                                    return (
                                        <div key={opt.value} className={`p-4 rounded-xl border-2 flex items-center gap-4 ${style}`}>
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border shrink-0 ${isCorrectAnswer || (isUserAnswer && !isCorrectAnswer) ? "border-current opacity-100" : "border-slate-300 opacity-50"
                                                }`}>
                                                {opt.value}
                                            </div>
                                            <div className="text-base">{opt.text}</div>
                                            {isCorrectAnswer && <span className="ml-auto text-xs font-bold bg-green-200 text-green-800 px-2 py-1 rounded">JAWABAN BENAR</span>}
                                            {isUserAnswer && !isCorrectAnswer && <span className="ml-auto text-xs font-bold bg-red-200 text-red-800 px-2 py-1 rounded">JAWABANMU</span>}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="bg-blue-50/80 p-6 rounded-xl border border-blue-100">
                                <h4 className="flex items-center gap-2 text-sm font-bold text-[#279DDC] mb-3 uppercase tracking-wider">
                                    <Zap size={16} fill="currentColor" /> Pembahasan
                                </h4>
                                <p className="text-slate-700 leading-relaxed">
                                    {currentItem.explanation || "Tidak ada pembahasan untuk soal ini."}
                                </p>
                            </div>
                        </div>

                        {/* Navigation Buttons */}
                        <div className="flex items-center justify-between pt-4">
                            <button
                                onClick={handlePrev}
                                disabled={currentReviewIndex === 0}
                                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-colors ${currentReviewIndex === 0
                                    ? "text-slate-300 cursor-not-allowed"
                                    : "text-slate-600 hover:bg-slate-100 bg-white border border-slate-200"
                                    }`}
                            >
                                <ArrowLeft size={20} /> Sebelumnya
                            </button>

                            <button
                                onClick={handleNext}
                                disabled={isLastQuestion}
                                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-colors ${isLastQuestion
                                    ? "text-slate-300 cursor-not-allowed"
                                    : "bg-[#279DDC] hover:bg-[#2088c2] text-white"
                                    }`}
                            >
                                Selanjutnya <RotateCcw className="rotate-180" size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Right: Navigator */}
                    <div className="hidden lg:block lg:col-span-1">
                        <div className="bg-white rounded-xl border border-slate-200 p-5 sticky top-24">
                            <div className="flex items-center gap-2 mb-4 text-slate-800 font-bold">
                                Navigasi Soal
                            </div>
                            <div className="grid grid-cols-5 gap-2">
                                {result.detailResults.map((item, idx) => (
                                    <button
                                        key={item.id}
                                        onClick={() => setCurrentReviewIndex(idx)}
                                        className={`h-10 w-10 rounded-lg flex items-center justify-center text-sm font-bold transition-all ${currentReviewIndex === idx
                                            ? "ring-2 ring-offset-2 ring-[#279DDC] z-10"
                                            : ""
                                            } ${item.isCorrect
                                                ? "bg-green-100 text-green-700 hover:bg-green-200"
                                                : "bg-red-100 text-red-700 hover:bg-red-200"
                                            }`}
                                    >
                                        {idx + 1}
                                    </button>
                                ))}
                            </div>
                            <div className="mt-6 flex flex-col gap-2 text-xs font-medium text-slate-500">
                                <div className="flex items-center gap-2"><span className="w-3 h-3 bg-green-100 border border-green-200 rounded"></span> Jawaban Benar</div>
                                <div className="flex items-center gap-2"><span className="w-3 h-3 bg-red-100 border border-red-200 rounded"></span> Jawaban Salah</div>
                                <div className="flex items-center gap-2"><span className="w-3 h-3 border-2 border-[#279DDC] rounded"></span> Sedang Dilihat</div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 font-inter">
            <Header />

            <main className="pt-28 pb-20 px-4">
                <div className="max-w-xl mx-auto bg-white rounded-xl border border-slate-200 p-8 md:p-12 text-center">

                    {/* Icon / Illustration */}
                    <div className="flex justify-center mb-6">
                        {isPassed ? (
                            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-2">
                                <Trophy className="w-10 h-10 text-green-600" />
                            </div>
                        ) : (
                            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-2">
                                <Target className="w-10 h-10 text-[#279DDC]" />
                            </div>
                        )}
                    </div>

                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                        {isPassed ? "Hebat! Kamu Lulus" : "Terus Berlatih!"}
                    </h1>
                    <p className="text-slate-500 mb-10 max-w-sm mx-auto leading-relaxed">
                        {isPassed
                            ? `Kamu berhasil menjawab ${correctCount} dari ${totalQuestions} soal dengan benar.`
                            : `Jangan menyerah, kamu masih bisa meningkatkan skormu. Kamu menjawab ${correctCount} dari ${totalQuestions} benar.`}
                    </p>

                    {/* Score Big Display */}
                    <div className="mb-12">
                        <div className="text-8xl font-black text-[#279DDC] tracking-tighter mb-2">
                            {score}
                        </div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-xs font-bold text-slate-500 uppercase tracking-widest">
                            Nilai Akhir
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-10">
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Akurasi</div>
                            <div className="text-xl font-bold text-slate-800">{percentage}%</div>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Benar</div>
                            <div className="text-xl font-bold text-green-600">{correctCount} / {totalQuestions}</div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={() => {
                                if (result.packageId) {
                                    navigate(`/latihan-soal/paket/${result.packageId}`);
                                } else {
                                    navigate(-1);
                                }
                            }}
                            className="w-full bg-[#279DDC] hover:bg-[#2088c2] text-white font-bold py-3.5 rounded-xl transition-all active:scale-95"
                        >
                            Coba Lagi
                        </button>

                        {result.detailResults && (
                            <button
                                onClick={() => setIsReviewMode(true)}
                                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 rounded-xl transition-all active:scale-95 border-2 border-transparent hover:border-slate-300"
                            >
                                Lihat Pembahasan
                            </button>
                        )}

                        <button
                            onClick={() => navigate("/latihan-soal")}
                            className="w-full bg-transparent hover:bg-slate-50 text-slate-500 font-bold py-3.5 rounded-xl transition-colors"
                        >
                            Kembali ke Daftar
                        </button>

                        {result.package?.parentPackageId && (
                            <button
                                onClick={() => navigate(`/tryout/start/${result.package.parentPackageId}`)}
                                className="w-full bg-purple-50 hover:bg-purple-100 text-purple-600 font-bold py-3.5 rounded-xl transition-colors"
                            >
                                <ArrowLeft className="inline mr-2" size={18} />
                                Kembali ke Bundle Utama
                            </button>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default QuizResult;
