import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Clock, ChevronLeft, ChevronRight, CheckCircle, AlertCircle, Grid } from "lucide-react";
import toast from "react-hot-toast";

const QuizSession = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Data State
    const [pkg, setPkg] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);

    // Session State
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({}); // { questionId: answerValue }
    const [timeLeft, setTimeLeft] = useState(0); // in seconds

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    // Fetch Package Data
    useEffect(() => {
        const fetchSession = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/exercises/${id}`, {
                    withCredentials: true
                });
                setPkg(response.data);
                setQuestions(response.data.questions || []);
                // Set timer logic (simple version: parsing 30 minutes to seconds)
                setTimeLeft((response.data.duration || 30) * 60);
            } catch (error) {
                console.error("Failed to load session", error);
                toast.error("Gagal memuat sesi latihan");
                navigate("/latihan-soal");
            } finally {
                setLoading(false);
            }
        };
        fetchSession();
    }, [id, navigate]);

    // Timer Logic
    useEffect(() => {
        if (!loading && timeLeft > 0) {
            const timerId = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(timerId);
        } else if (timeLeft === 0 && !loading) {
            // Auto submit when time runs out
            handleConfirmSubmit();
        }
    }, [loading, timeLeft]);

    // Format Time
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
    };

    // Navigation Handlers
    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex((prev) => prev + 1);
        }
    };

    const handlePrev = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex((prev) => prev - 1);
        }
    };

    const handleAnswer = (questionId, value) => {
        setAnswers((prev) => ({
            ...prev,
            [questionId]: value
        }));
    };



    const handleSubmit = () => {
        if (!isSubmitting) {
            setIsConfirmModalOpen(true);
        }
    };

    const handleConfirmSubmit = async () => {
        setIsConfirmModalOpen(false);
        setIsSubmitting(true);
        try {
            // Calculate time spent (initial duration - timeLeft)
            // Note: initial duration is in minutes in pkg, but we set timeLeft in seconds.
            // Simplified: Time Limit (seconds) - Current Time Left (seconds)
            const initialSeconds = (pkg.duration || 30) * 60;
            const timeSpent = initialSeconds - timeLeft;

            const response = await axios.post(`http://localhost:5000/api/exercises/${id}/submit`, {
                answers,
                timeSpent
            }, { withCredentials: true });

            toast.success("Latihan selesai!");

            // Navigate to result page with data
            navigate(`/latihan-soal/hasil/${response.data.attemptId}`, {
                state: { result: response.data }
            });

        } catch (error) {
            console.error("Submit error", error);
            toast.error("Gagal mengirim jawaban");
            setIsSubmitting(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
    );

    if (!pkg) return null;

    const currentQuestion = questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === questions.length - 1;

    // Determine color for timer
    const timerColor = timeLeft < 300 ? "text-red-400 animate-pulse" : "text-white";

    return (
        <div className="min-h-screen bg-slate-50 font-inter flex flex-col">
            {/* Header: Timer & Actions */}
            <header className="fixed top-0 left-0 right-0 bg-[#0F172A] border-b border-slate-800 z-50 h-16 px-4 md:px-8 flex items-center justify-between">
                <div className="font-bold text-white hidden md:block text-lg truncate max-w-xs">{pkg.title}</div>

                <div className={`flex items-center gap-2 font-mono text-xl font-bold bg-slate-800 px-4 py-2 rounded-lg ${timerColor}`}>
                    <Clock size={20} />
                    {formatTime(timeLeft)}
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="bg-[#279DDC] hover:bg-[#2088c2] text-white px-5 py-2 rounded-lg font-semibold text-sm transition-colors"
                >
                    {isSubmitting ? "Mengirim..." : "Selesai"}
                </button>
            </header>

            {/* Main Content */}
            <main className="flex-1 pt-24 pb-20 max-w-6xl mx-auto w-full px-4 grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* Left: Question Area (Takes 3 cols) */}
                <div className="lg:col-span-3 space-y-6">
                    {/* Question Card */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6 md:p-8">
                        <div className="flex justify-between items-start mb-6 border-b border-slate-100 pb-4">
                            <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                                Soal No. {currentQuestionIndex + 1}
                            </span>
                            <span className="text-sm font-bold text-[#279DDC] bg-blue-50 px-3 py-1 rounded-full">
                                {currentQuestion.points} Poin
                            </span>
                        </div>

                        <div className="prose max-w-none text-slate-800 text-lg leading-relaxed mb-8">
                            {/* Render HTML content safely if needed, for now just text */}
                            {currentQuestion.questionText}
                        </div>

                        {/* Options */}
                        <div className="space-y-3">
                            {currentQuestion.options && currentQuestion.options.map((opt, idx) => {
                                const isSelected = answers[currentQuestion.id] === opt.value;
                                return (
                                    <div
                                        key={idx}
                                        onClick={() => handleAnswer(currentQuestion.id, opt.value)}
                                        className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${isSelected
                                            ? "border-[#279DDC] bg-[#279DDC]/5"
                                            : "border-slate-200 hover:border-[#279DDC] hover:bg-slate-50"
                                            }`}
                                    >
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${isSelected ? "bg-[#279DDC] text-white" : "bg-slate-100 text-slate-500"
                                            }`}>
                                            {opt.value}
                                        </div>
                                        <div className={`text-base ${isSelected ? "text-slate-900 font-medium" : "text-slate-700"}`}>
                                            {opt.text}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Navigation Buttons (Mobile: Sticky Bottom, Desktop: Inline) */}
                    <div className="flex items-center justify-between pt-4">
                        <button
                            onClick={handlePrev}
                            disabled={currentQuestionIndex === 0}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-colors ${currentQuestionIndex === 0
                                ? "text-slate-300 cursor-not-allowed"
                                : "text-slate-600 hover:bg-slate-100 bg-white border border-slate-200"
                                }`}
                        >
                            <ChevronLeft size={20} /> Sebelumnya
                        </button>

                        <button
                            onClick={handleNext}
                            disabled={isLastQuestion}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-colors ${isLastQuestion
                                ? "text-slate-300 cursor-not-allowed"
                                : "bg-[#279DDC] hover:bg-[#2088c2] text-white"
                                }`}
                        >
                            Selanjutnya <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                {/* Right: Navigator (Takes 1 col, Sticky) */}
                <div className="hidden lg:block lg:col-span-1">
                    <div className="bg-white rounded-xl border border-slate-200 p-5 sticky top-24">
                        <div className="flex items-center gap-2 mb-4 text-slate-800 font-bold">
                            <Grid size={18} /> Navigasi Soal
                        </div>
                        <div className="grid grid-cols-5 gap-2">
                            {questions.map((_, idx) => {
                                const questionId = questions[idx].id;
                                const isAnswered = !!answers[questionId];
                                const isCurrent = currentQuestionIndex === idx;

                                return (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentQuestionIndex(idx)}
                                        className={`h-10 w-10 rounded-lg flex items-center justify-center text-sm font-bold transition-all ${isCurrent
                                            ? "bg-[#279DDC] text-white ring-2 ring-[#279DDC]/30 ring-offset-2"
                                            : isAnswered
                                                ? "bg-green-500 text-white"
                                                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                                            }`}
                                    >
                                        {idx + 1}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-6 space-y-2 text-xs text-slate-500 font-medium">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-[#279DDC]"></span> Sekarang
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-green-500"></span> Sudah Dijawab
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-slate-200"></span> Belum Dijawab
                            </div>
                        </div>
                    </div>
                </div>

            </main>

            {/* Custom Confirmation Modal */}
            {isConfirmModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl p-6 md:p-8 max-w-sm w-full shadow-2xl scale-100 animate-scale-in">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle className="text-[#279DDC] w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 text-center mb-2">
                            Selesaikan Latihan?
                        </h3>
                        <p className="text-slate-500 text-center mb-8">
                            Pastikan kamu sudah menjawab semua soal dengan yakin. Waktu akan berhenti setelah ini.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setIsConfirmModalOpen(false)}
                                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-colors"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleConfirmSubmit}
                                className="flex-1 px-4 py-3 rounded-xl bg-[#279DDC] text-white font-bold hover:bg-[#2088c2] transition-colors shadow-lg shadow-blue-200"
                            >
                                Ya, Selesaikan
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuizSession;
