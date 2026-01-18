import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Plus, Trash2, GripVertical, CheckCircle2, ChevronRight, Home } from "lucide-react";
import { getPackageById, createPackage, updatePackage } from "../../services/exerciseService";
import toast from "react-hot-toast";

const ExerciseForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "TWK",
        passingGrade: 65,
        isActive: true,
        questions: []
    });

    // Load Data if Edit Mode
    useEffect(() => {
        if (isEditMode) {
            const fetchData = async () => {
                try {
                    setIsLoading(true);
                    const data = await getPackageById(id);
                    // Ensure questions is an array
                    setFormData({
                        ...data,
                        questions: data.questions || []
                    });
                } catch (error) {
                    toast.error("Gagal memuat data paket soal");
                    navigate("/exercises");
                } finally {
                    setIsLoading(false);
                }
            };
            fetchData();
        }
    }, [id, isEditMode, navigate]);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    // --- Questions Manager ---

    const addQuestion = () => {
        setFormData(prev => ({
            ...prev,
            questions: [
                ...prev.questions,
                {
                    questionText: "",
                    questionType: "MULTIPLE_CHOICE",
                    options: [
                        { value: "A", text: "" },
                        { value: "B", text: "" },
                        { value: "C", text: "" },
                        { value: "D", text: "" },
                        { value: "E", text: "" }
                    ],
                    correctAnswer: "A",
                    explanation: "",
                    points: 5
                }
            ]
        }));
    };

    const removeQuestion = (index) => {
        if (!window.confirm("Hapus soal ini?")) return;
        setFormData(prev => ({
            ...prev,
            questions: prev.questions.filter((_, i) => i !== index)
        }));
    };

    const updateQuestion = (index, field, value) => {
        setFormData(prev => {
            const newQuestions = [...prev.questions];
            newQuestions[index] = { ...newQuestions[index], [field]: value };
            return { ...prev, questions: newQuestions };
        });
    };

    const updateOption = (qIndex, oIndex, value) => {
        setFormData(prev => {
            const newQuestions = [...prev.questions];
            const newOptions = [...newQuestions[qIndex].options];
            newOptions[oIndex] = { ...newOptions[oIndex], text: value };
            newQuestions[qIndex].options = newOptions;
            return { ...prev, questions: newQuestions };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic Validation
        if (!formData.title) return toast.error("Judul paket harus diisi");
        if (formData.questions.length === 0) return toast.error("Minimal harus ada 1 soal");

        // Validate Questions content
        for (let i = 0; i < formData.questions.length; i++) {
            if (!formData.questions[i].questionText) {
                return toast.error(`Soal nomor ${i + 1} belum memiliki pertanyaan`);
            }
            // Check options
            for (let opt of formData.questions[i].options) {
                if (!opt.text) {
                    return toast.error(`Opsi jawaban pada soal nomor ${i + 1} belum lengkap`);
                }
            }
        }

        try {
            setIsLoading(true);
            if (isEditMode) {
                await updatePackage(id, formData);
                toast.success("Paket soal berhasil diperbarui");
            } else {
                await createPackage(formData);
                toast.success("Paket soal berhasil dibuat");
            }
            navigate("/exercises");
        } catch (error) {
            console.error(error);
            toast.error("Gagal menyimpan paket soal");
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading && isEditMode && !formData.title) {
        return <div className="p-8 text-center">Memuat data...</div>;
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8 w-full pb-20 font-inter">
            {/* Header */}
            <div className="sticky top-0 bg-[#F8FAFC]/95 backdrop-blur-sm -mx-8 mt-2 px-8  z-20 mb-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6">
                    <button onClick={() => navigate("/dashboard")} className="flex items-center hover:text-slate-700 transition-colors">
                        <Home size={14} />
                    </button>
                    <ChevronRight size={12} className="text-slate-400" />
                    <button onClick={() => navigate("/exercises")} className="hover:text-slate-700 transition-colors">
                        Latihan Soal
                    </button>
                    <ChevronRight size={12} className="text-slate-400" />
                    <span className="text-[#279DDC] font-bold">{isEditMode ? "Edit Paket" : "Buat Paket"}</span>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={() => navigate("/exercises")}
                            className="p-2.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-all text-slate-600"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <div>
                            <h1 className="text-xl font-bold text-slate-900 leading-tight">
                                {isEditMode ? "Edit Paket Soal" : "Buat Paket Soal"}
                            </h1>
                            <p className="text-sm text-slate-500 mt-1">Kelola data paket dan pertanyaan</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => navigate("/exercises")}
                            className="px-5 py-2.5 text-slate-600 hover:bg-white border border-transparent hover:border-slate-200 rounded-lg transition-all text-sm font-bold"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex items-center gap-2 px-6 py-2.5 bg-[#279DDC] text-white rounded-lg hover:bg-[#208cc2] transition-colors text-sm font-bold"
                        >
                            <Save size={18} />
                            {isLoading ? "Menyimpan..." : "Simpan"}
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: General Info */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 sticky top-[88px]">
                        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-5 pb-2 border-b border-slate-100 flex items-center gap-2">
                            <div className="w-1 h-4 bg-[#279DDC] rounded-full"></div>
                            Informasi Paket
                        </h2>

                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">Judul Paket</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    placeholder="Contoh: Try Out SKD 2024"
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#279DDC]/10 focus:border-[#279DDC] outline-none transition-all text-sm text-slate-700 placeholder-slate-400 bg-slate-50/50 focus:bg-white"
                                    required
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">Kategori</label>
                                <div className="relative">
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#279DDC]/10 focus:border-[#279DDC] outline-none transition-all bg-slate-50/50 focus:bg-white text-sm text-slate-700 appearance-none cursor-pointer"
                                    >
                                        <option value="TWK">TWK (Wawasan Kebangsaan)</option>
                                        <option value="TIU">TIU (Intelegensia Umum)</option>
                                        <option value="TKP">TKP (Karakteristik Pribadi)</option>
                                        <option value="SKD">SKD (Campuran)</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">Deskripsi</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="Keterangan singkat..."
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#279DDC]/10 focus:border-[#279DDC] outline-none transition-all h-28 resize-none text-sm text-slate-700 placeholder-slate-400 bg-slate-50/50 focus:bg-white"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4 pt-2">
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">Passing Grade</label>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            name="passingGrade"
                                            value={formData.passingGrade}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#279DDC]/10 focus:border-[#279DDC] outline-none transition-all text-sm text-slate-700 bg-slate-50/50 focus:bg-white"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-3">Status</label>
                                    <label className="flex items-center gap-3 cursor-pointer group p-1">
                                        <div className="relative inline-flex items-center">
                                            <input
                                                type="checkbox"
                                                name="isActive"
                                                checked={formData.isActive}
                                                onChange={handleInputChange}
                                                className="sr-only peer"
                                            />
                                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#279DDC] shadow-inner"></div>
                                        </div>
                                        <span className={`text-sm font-bold transition-colors ${formData.isActive ? "text-[#279DDC]" : "text-slate-400"}`}>
                                            {formData.isActive ? "Aktif" : "Draft"}
                                        </span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Questions */}
                <div className="lg:col-span-2 space-y-5">
                    <div className="flex items-center justify-between bg-white p-5 rounded-xl border border-slate-200">
                        <div className="flex items-center gap-4">
                            <div className="bg-[#279DDC]/10 p-3 rounded-lg text-[#279DDC]">
                                <GripVertical size={24} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">Daftar Soal</h2>
                                <p className="text-sm text-slate-500">Kelola {formData.questions.length} pertanyaan</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={addQuestion}
                            className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors text-sm font-bold"
                        >
                            <Plus size={18} />
                            Tambah Soal
                        </button>
                    </div>

                    <div className="space-y-4">
                        {formData.questions.map((question, qIndex) => (
                            <div key={qIndex} className="bg-white rounded-xl border border-slate-200 overflow-hidden group hover:border-[#279DDC] transition-all duration-300">
                                {/* Question Header */}
                                <div className="bg-slate-50/50 border-b border-slate-100 px-6 py-4 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="bg-[#279DDC] text-white w-8 h-8 flex items-center justify-center rounded-lg font-bold text-sm">
                                            {qIndex + 1}
                                        </span>
                                        <span className="text-sm font-bold text-slate-700">Pertanyaan</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center bg-white border border-slate-200 rounded-full px-4 py-1.5 gap-2">
                                            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Poin</span>
                                            <input
                                                type="number"
                                                value={question.points}
                                                onChange={(e) => updateQuestion(qIndex, "points", parseInt(e.target.value) || 0)}
                                                className="w-10 text-center text-sm font-bold text-slate-700 bg-transparent outline-none focus:text-[#279DDC]"
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => removeQuestion(qIndex)}
                                            className="text-slate-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors"
                                            title="Hapus Soal"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>

                                <div className="p-6 space-y-6">
                                    {/* Question Text */}
                                    <textarea
                                        value={question.questionText}
                                        onChange={(e) => updateQuestion(qIndex, "questionText", e.target.value)}
                                        placeholder="Tulis pertanyaan di sini..."
                                        className="w-full px-5 py-4 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#279DDC]/10 focus:border-[#279DDC] outline-none transition-all min-h-[120px] resize-y text-slate-800 text-sm font-medium bg-slate-50/30 focus:bg-white"
                                    />

                                    {/* Options Grid */}
                                    <div className="space-y-3">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wide ml-1 block">Pilihan Jawaban</label>
                                        <div className="grid grid-cols-1 gap-3">
                                            {question.options.map((opt, oIndex) => (
                                                <div key={oIndex} className={`
                                                    flex items-center gap-4 p-3 rounded-lg border transition-all duration-200 group/opt
                                                    ${question.correctAnswer === opt.value
                                                        ? "border-[#279DDC] bg-blue-50/30"
                                                        : "border-slate-200 hover:border-slate-300 bg-white"
                                                    }
                                                `}>
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuestion(qIndex, "correctAnswer", opt.value)}
                                                        className={`
                                                            w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-lg text-sm font-bold transition-all
                                                            ${question.correctAnswer === opt.value
                                                                ? "bg-[#279DDC] text-white scale-105"
                                                                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                                                            }
                                                        `}
                                                        title={question.correctAnswer === opt.value ? "Jawaban Benar" : "Tandai sebagai Benar"}
                                                    >
                                                        {opt.value}
                                                    </button>

                                                    <input
                                                        type="text"
                                                        value={opt.text}
                                                        onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                                                        placeholder={`Pilihan ${opt.value}`}
                                                        className="flex-1 bg-transparent border-none outline-none text-sm text-slate-700 placeholder-slate-400 py-1 font-medium"
                                                    />

                                                    {question.correctAnswer === opt.value && (
                                                        <CheckCircle2 size={22} className="text-[#279DDC] mr-2" />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Explanation */}
                                    <div className="pt-6 border-t border-slate-100">
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-2 mb-2">
                                                <div className="bg-orange-100 p-1.5 rounded-lg">
                                                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                                                </div>
                                                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Pembahasan</label>
                                            </div>
                                            <textarea
                                                value={question.explanation}
                                                onChange={(e) => updateQuestion(qIndex, "explanation", e.target.value)}
                                                placeholder="Berikan penjelasan lengkap mengenai jawaban yang benar..."
                                                className="w-full px-5 py-4 rounded-lg border border-slate-200 focus:ring-2 focus:ring-orange-400/10 focus:border-orange-400 outline-none transition-all h-28 resize-none text-sm bg-orange-50/20 focus:bg-white text-slate-700"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {formData.questions.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border-2 border-dashed border-slate-200 text-center hover:border-slate-300 transition-colors">
                                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100">
                                    <GripVertical className="text-slate-300 w-10 h-10" />
                                </div>
                                <h3 className="text-slate-900 font-bold text-xl mb-2">Belum ada soal</h3>
                                <p className="text-slate-500 mb-8 text-sm max-w-xs mx-auto">Mulai tambahkan pertanyaan pertama untuk paket latihan ini.</p>
                                <button
                                    type="button"
                                    onClick={addQuestion}
                                    className="px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-all"
                                >
                                    Tambah Soal Pertama
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </form>
    );
};

export default ExerciseForm;
