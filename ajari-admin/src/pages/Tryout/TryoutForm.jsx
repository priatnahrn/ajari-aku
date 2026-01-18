import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Plus, Trash2, GripVertical, CheckCircle2, ChevronRight, Home, Layers, FileText, X } from "lucide-react";
import { getPackageById, createPackage, updatePackage } from "../../services/exerciseService";
import toast from "react-hot-toast";

const TryoutForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    const [isLoading, setIsLoading] = useState(false);

    // Toggle between SINGLE and BUNDLE
    const [isBundle, setIsBundle] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "TWK",
        passingGrade: 65,
        isActive: true,
        packageType: "TRYOUT",
        questions: [],
        subPackages: []
    });

    // Sub-package Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentSubIndex, setCurrentSubIndex] = useState(-1); // -1 for new
    const [subForm, setSubForm] = useState({
        title: "",
        category: "TWK",
        passingGrade: 65,
        description: "",
        questions: []
    });

    // Load Data if Edit Mode
    useEffect(() => {
        if (isEditMode) {
            const fetchData = async () => {
                try {
                    setIsLoading(true);
                    const data = await getPackageById(id);

                    const hasSubs = data.subPackages && data.subPackages.length > 0;
                    setIsBundle(hasSubs);

                    setFormData({
                        ...data,
                        questions: data.questions || [],
                        subPackages: data.subPackages || [],
                        packageType: "TRYOUT"
                    });
                } catch (error) {
                    toast.error("Gagal memuat data paket tryout");
                    navigate("/tryout");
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

    // --- Sub-Package Management ---

    const openSubModal = (index = -1) => {
        setCurrentSubIndex(index);
        if (index >= 0) {
            // Edit existing
            setSubForm({ ...formData.subPackages[index] });
        } else {
            // New
            setSubForm({
                title: "",
                category: "TWK",
                passingGrade: 65,
                description: "",
                questions: []
            });
        }
        setIsModalOpen(true);
    };

    const saveSubPackage = () => {
        if (!subForm.title) return toast.error("Judul sub-test harus diisi");
        if (subForm.questions.length === 0) return toast.error("Minimal 1 soal per sub-test");

        setFormData(prev => {
            const newSubs = [...prev.subPackages];
            if (currentSubIndex >= 0) {
                newSubs[currentSubIndex] = subForm;
            } else {
                newSubs.push(subForm);
            }
            return { ...prev, subPackages: newSubs };
        });
        setIsModalOpen(false);
    };

    const removeSubPackage = (index) => {
        if (!window.confirm("Hapus sub-test ini?")) return;
        setFormData(prev => ({
            ...prev,
            subPackages: prev.subPackages.filter((_, i) => i !== index)
        }));
    };

    // --- Generic Question Manager (Used for both Main Form and Sub Modal) ---
    // We need to pass the state setter we want to target

    const createQuestionManager = (state, setState) => {
        const addQ = () => {
            setState(prev => ({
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

        const removeQ = (index) => {
            if (!window.confirm("Hapus soal ini?")) return;
            setState(prev => ({
                ...prev,
                questions: prev.questions.filter((_, i) => i !== index)
            }));
        };

        const updateQ = (index, field, value) => {
            setState(prev => {
                const newQuestions = [...prev.questions];
                newQuestions[index] = { ...newQuestions[index], [field]: value };
                return { ...prev, questions: newQuestions };
            });
        };

        const updateOpt = (qIndex, oIndex, value) => {
            setState(prev => {
                const newQuestions = [...prev.questions];
                const newOptions = [...newQuestions[qIndex].options];
                newOptions[oIndex] = { ...newOptions[oIndex], text: value };
                newQuestions[qIndex].options = newOptions;
                return { ...prev, questions: newQuestions };
            });
        };

        return { addQ, removeQ, updateQ, updateOpt };
    };

    // Managers
    const mainManager = createQuestionManager(formData, setFormData);
    const subManager = createQuestionManager(subForm, setSubForm);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title) return toast.error("Judul paket harus diisi");

        if (isBundle) {
            if (formData.subPackages.length === 0) return toast.error("Paket Bundle minimal harus memiliki 1 Sub-Test");
        } else {
            if (formData.questions.length === 0) return toast.error("Minimal harus ada 1 soal");
        }

        try {
            setIsLoading(true);
            const payload = {
                ...formData,
                packageType: "TRYOUT",
                // Clear the other type's data to be safe? 
                // exerciseController handles priority. If subPackages exists, it treats as bundle?
                // Actually safer to send empty array for the unused one if backend doesn't handle mix.
                questions: isBundle ? [] : formData.questions,
                subPackages: isBundle ? formData.subPackages : []
            };

            if (isEditMode) {
                await updatePackage(id, payload);
                toast.success("Paket tryout berhasil diperbarui");
            } else {
                await createPackage(payload);
                toast.success("Paket tryout berhasil dibuat");
            }
            navigate("/tryout");
        } catch (error) {
            console.error(error);
            toast.error("Gagal menyimpan paket tryout");
        } finally {
            setIsLoading(false);
        }
    };

    // Renders
    const renderQuestionEditor = (questions, manager, isSub = false) => (
        <div className="space-y-5">
            <div className="flex items-center justify-between bg-white p-5 rounded-xl border border-slate-200">
                <div className="flex items-center gap-4">
                    <div className="bg-[#279DDC]/10 p-3 rounded-lg text-[#279DDC]">
                        <GripVertical size={24} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">Daftar Soal {isSub ? "(Sub-Test)" : ""}</h2>
                        <p className="text-sm text-slate-500">Total {questions.length} pertanyaan</p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={manager.addQ}
                    className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors text-sm font-bold"
                >
                    <Plus size={18} />
                    Tambah Soal
                </button>
            </div>

            <div className="space-y-4">
                {questions.map((question, qIndex) => (
                    <div key={qIndex} className="bg-white rounded-xl border border-slate-200 overflow-hidden group hover:border-[#279DDC] transition-all duration-300">
                        {/* Header */}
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
                                        onChange={(e) => manager.updateQ(qIndex, "points", parseInt(e.target.value) || 0)}
                                        className="w-10 text-center text-sm font-bold text-slate-700 bg-transparent outline-none focus:text-[#279DDC]"
                                    />
                                </div>
                                <button type="button" onClick={() => manager.removeQ(qIndex)} className="text-slate-400 hover:text-red-500 p-2"><Trash2 size={18} /></button>
                            </div>
                        </div>

                        <div className="p-6 space-y-6">
                            <textarea
                                value={question.questionText}
                                onChange={(e) => manager.updateQ(qIndex, "questionText", e.target.value)}
                                placeholder="Tulis pertanyaan..."
                                className="w-full px-5 py-4 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#279DDC]/10 focus:border-[#279DDC] outline-none min-h-[100px] text-sm"
                            />

                            <div className="space-y-3">
                                {question.options.map((opt, oIndex) => (
                                    <div key={oIndex} className={`flex items-center gap-4 p-3 rounded-lg border ${question.correctAnswer === opt.value ? "border-[#279DDC] bg-blue-50/30" : "border-slate-200"}`}>
                                        <button
                                            type="button"
                                            onClick={() => manager.updateQ(qIndex, "correctAnswer", opt.value)}
                                            className={`w-10 h-10 rounded-lg font-bold text-sm ${question.correctAnswer === opt.value ? "bg-[#279DDC] text-white" : "bg-slate-100 text-slate-500"}`}
                                        >{opt.value}</button>
                                        <input
                                            type="text"
                                            value={opt.text}
                                            onChange={(e) => manager.updateOpt(qIndex, oIndex, e.target.value)}
                                            className="flex-1 bg-transparent border-none outline-none text-sm"
                                            placeholder={`Pilihan ${opt.value}`}
                                        />
                                    </div>
                                ))}
                            </div>
                            <textarea
                                value={question.explanation}
                                onChange={(e) => manager.updateQ(qIndex, "explanation", e.target.value)}
                                placeholder="Pembahasan..."
                                className="w-full px-5 py-4 rounded-lg border border-slate-200 text-sm mt-4 bg-orange-50/20"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    if (isLoading && isEditMode && !formData.title) return <div className="p-8 text-center">Memuat data...</div>;

    return (
        <form onSubmit={handleSubmit} className="space-y-8 w-full pb-20 font-inter">
            {/* Header */}
            <div className="sticky top-0 bg-[#F8FAFC]/95 backdrop-blur-sm -mx-8 mt-2 px-8 z-20 mb-8 py-4 border-b border-slate-200/50">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button type="button" onClick={() => navigate("/tryout")} className="p-2.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50"><ArrowLeft size={20} /></button>
                        <div>
                            <h1 className="text-xl font-bold text-slate-900">{isEditMode ? "Edit Paket Tryout" : "Buat Paket Tryout"}</h1>
                            <p className="text-sm text-slate-500 mt-1">Kelola simulasi ujian CAT</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button type="button" onClick={() => navigate("/tryout")} className="px-5 py-2.5 text-slate-600 font-bold text-sm">Batal</button>
                        <button type="submit" disabled={isLoading} className="flex items-center gap-2 px-6 py-2.5 bg-[#279DDC] text-white rounded-lg font-bold text-sm hover:bg-[#208cc2]">
                            <Save size={18} /> {isLoading ? "Menyimpan..." : "Simpan"}
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 sticky top-[100px]">
                        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-5 pb-2 border-b border-slate-100 flex items-center gap-2">
                            <div className="w-1 h-4 bg-[#279DDC] rounded-full"></div> Informasi Paket
                        </h2>

                        <div className="space-y-4">
                            {/* Bundle Toggle */}
                            <div className="bg-slate-100 p-1 rounded-lg flex items-center mb-4">
                                <button
                                    type="button"
                                    onClick={() => setIsBundle(false)}
                                    className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${!isBundle ? 'bg-white text-[#279DDC] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    Single Test
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsBundle(true)}
                                    className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${isBundle ? 'bg-white text-[#279DDC] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    Bundle (SKD)
                                </button>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Judul Paket</label>
                                <input name="title" value={formData.title} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 text-sm" placeholder="Contoh: Try Out Nasional SKD" required />
                            </div>

                            {/* Category - Only for logic, if Bundle usually "SKD" or arbitrary */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Kategori Utama</label>
                                <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 text-sm">
                                    <option value="SKD">SKD (Campuran)</option>
                                    <option value="TWK">TWK</option>
                                    <option value="TIU">TIU</option>
                                    <option value="TKP">TKP</option>
                                </select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Deskripsi</label>
                                <textarea name="description" value={formData.description} onChange={handleInputChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 text-sm h-28" placeholder="Keterangan singkat..." />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-2 space-y-5">
                    {isBundle ? (
                        /* BUNDLE MANAGER */
                        <div className="space-y-5">
                            <div className="flex items-center justify-between bg-white p-5 rounded-xl border border-slate-200">
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">Daftar Sub-Test</h2>
                                    <p className="text-sm text-slate-500">Kelola bagian-bagian tes dalam paket ini (misal: TWK, TIU, TKP)</p>
                                </div>
                                <button type="button" onClick={() => openSubModal(-1)} className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 text-sm font-bold">
                                    <Plus size={18} /> Tambah Sub-Test
                                </button>
                            </div>

                            <div className="grid gap-4">
                                {formData.subPackages.map((sub, index) => (
                                    <div key={index} className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between hover:border-[#279DDC] transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-[#279DDC]/10 rounded-lg flex items-center justify-center text-[#279DDC] font-bold">
                                                {index + 1}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-900">{sub.title}</h3>
                                                <div className="flex gap-2 text-xs text-slate-500 mt-1">
                                                    <span className="bg-slate-100 px-2 py-0.5 rounded">{sub.category}</span>
                                                    <span>• {sub.questions.length} Soal</span>
                                                    <span>• PG: {sub.passingGrade}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <button type="button" onClick={() => openSubModal(index)} className="px-4 py-2 text-sm font-bold text-[#279DDC] bg-blue-50 hover:bg-blue-100 rounded-lg">Edit</button>
                                            <button type="button" onClick={() => removeSubPackage(index)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
                                        </div>
                                    </div>
                                ))}
                                {formData.subPackages.length === 0 && (
                                    <div className="text-center py-10 bg-slate-50 rounded-xl text-slate-500 border-2 border-dashed border-slate-200">
                                        Belum ada sub-test. Tambahkan TWK, TIU, dan TKP.
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        /* SINGLE QUESTION MANAGER */
                        renderQuestionEditor(formData.questions, mainManager)
                    )}
                </div>
            </div>

            {/* SUB-PACKAGE MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-4xl h-[90vh] rounded-2xl shadow-xl flex flex-col overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                            <h3 className="text-lg font-bold text-slate-900">{currentSubIndex >= 0 ? "Edit Sub-Test" : "Tambah Sub-Test Baru"}</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 bg-[#F8FAFC]">
                            <div className="bg-white p-5 rounded-xl border border-slate-200 mb-6 space-y-4">
                                <h4 className="font-bold text-sm uppercase text-slate-500 tracking-wider mb-4 border-b pb-2">Info Sub-Test</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500">Judul Sub-Test</label>
                                        <input
                                            value={subForm.title}
                                            onChange={(e) => setSubForm({ ...subForm, title: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg text-sm"
                                            placeholder="Misal: Tes Wawasan Kebangsaan"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500">Kategori</label>
                                        <select
                                            value={subForm.category}
                                            onChange={(e) => setSubForm({ ...subForm, category: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg text-sm"
                                        >
                                            <option value="TWK">TWK</option>
                                            <option value="TIU">TIU</option>
                                            <option value="TKP">TKP</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500">Passing Grade</label>
                                        <input
                                            type="number"
                                            value={subForm.passingGrade}
                                            onChange={(e) => setSubForm({ ...subForm, passingGrade: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg text-sm"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Render Question Editor for SubForm */}
                            {renderQuestionEditor(subForm.questions, subManager, true)}
                        </div>

                        <div className="p-4 border-t border-slate-100 bg-white flex justify-end gap-3">
                            <button onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 font-bold text-sm hover:bg-slate-50 rounded-lg">Batal</button>
                            <button onClick={saveSubPackage} className="px-6 py-2.5 bg-[#279DDC] text-white font-bold text-sm rounded-lg hover:bg-[#208cc2]">Simpan Sub-Test</button>
                        </div>
                    </div>
                </div>
            )}
        </form>
    );
};

export default TryoutForm;
