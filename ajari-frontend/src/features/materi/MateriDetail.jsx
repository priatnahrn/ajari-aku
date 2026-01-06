import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaBook, FaPlayCircle, FaLock, FaStar, FaTrophy, FaQuestion } from "react-icons/fa";

export default function MateriDetail() {
  const { id, subId } = useParams();
  const navigate = useNavigate();

  const [module, setModule] = useState(null);
  const [selectedSubmateri, setSelectedSubmateri] = useState(null);
  const [progress, setProgress] = useState({});
  const [showMap, setShowMap] = useState(true);

  useEffect(() => {
    // Simulasi data materi dengan variasi tipe
    const data = {
      1: {
        id: 1,
        title: "Tes Wawasan Kebangsaan (TWK)",
        description:
          "Pelajari nilai-nilai kebangsaan dan ideologi negara dengan pendekatan visual dan interaktif.",
        checkpoints: [
          { id: 1, title: "Pancasila", type: "materi", icon: "📘" },
          { id: 2, title: "Kuis Pancasila", type: "quiz", icon: "❓" },
          { id: 3, title: "UUD 1945", type: "materi", icon: "📘" },
          { id: 4, title: "Challenge TWK", type: "challenge", icon: "🎯" },
          { id: 5, title: "Bhineka Tunggal Ika", type: "materi", icon: "📘" },
          { id: 6, title: "Mini Quiz", type: "quiz", icon: "❓" },
          { id: 7, title: "NKRI", type: "materi", icon: "📘" },
          { id: 8, title: "Istana Negara", type: "challenge", icon: "🎯" },
          { id: 9, title: "Wawasan Nusantara", type: "materi", icon: "📘" },
          { id: 10, title: "Final Boss Quiz", type: "boss", icon: "👑" },
        ],
        submateri: [
          {
            id: 1,
            title: "Pancasila",
            type: "materi",
            content: [
              {
                type: "text",
                data: "Pancasila merupakan dasar negara Indonesia yang mengandung nilai-nilai luhur kehidupan berbangsa dan bernegara.",
              },
              {
                type: "image",
                data: "/images/pancasila.png",
              },
              {
                type: "highlight",
                data: "Lima sila Pancasila menjadi pedoman utama dalam kehidupan bernegara.",
              },
              {
                type: "text",
                data: "Pancasila tidak hanya menjadi dasar hukum, tetapi juga sumber moral, etika, dan kebudayaan bangsa Indonesia.",
              },
            ],
          },
        ],
      },
    };

    const moduleData = data[id];
    setModule(moduleData);

    const savedProgress = {};
    setProgress(savedProgress);

    if (subId && moduleData) {
      const found = moduleData.checkpoints.find((m) => m.id === parseInt(subId));
      setSelectedSubmateri(found);
    }
  }, [id, subId]);

  if (!module) return <div className="p-10 text-center">Memuat...</div>;

  const handleSelectCheckpoint = (checkpoint) => {
    const isLocked = checkpoint.id > 1 && !progress[checkpoint.id - 1];
    if (isLocked) return;
    setSelectedSubmateri(checkpoint);
    navigate(`/materi/${id}/sub/${checkpoint.id}`);
  };

  const markAsCompleted = () => {
    if (selectedSubmateri) {
      const newProgress = { ...progress, [selectedSubmateri.id]: true };
      setProgress(newProgress);
    }
  };

  const completedCount = Object.values(progress).filter(Boolean).length;
  const totalCheckpoints = module.checkpoints.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex">
      {/* 🗺️ SIDEBAR KIRI - PETA PETUALANGAN */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-white border-r border-slate-200 transition-all duration-300 z-40 ${
          showMap ? "w-80" : "w-0"
        } overflow-hidden`}
      >
        {/* Header Peta */}
        <div className="p-5 border-b border-slate-100 bg-[#279DDC]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white text-lg flex items-center gap-2">
              🗺️ Peta Petualangan
            </h3>
            <button
              onClick={() => setShowMap(false)}
              className="text-white/80 hover:text-white transition text-xl"
            >
              ←
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
            <div
              className="bg-white h-full transition-all duration-500 rounded-full"
              style={{ width: `${(completedCount / totalCheckpoints) * 100}%` }}
            />
          </div>
          <p className="text-white/90 text-sm mt-2 flex items-center gap-1">
            <FaStar className="text-yellow-300" />
            {completedCount}/{totalCheckpoints} Checkpoint
          </p>
        </div>

        {/* Peta Visual - Gaya Manjat Gunung */}
        <div className="relative overflow-y-auto h-[calc(100vh-140px)] p-6 bg-gradient-to-b from-blue-50/30 to-white">
          {/* Garis Path Zigzag */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#279DDC" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#279DDC" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            {module.checkpoints.map((_, i) => {
              if (i === module.checkpoints.length - 1) return null;
              const startX = i % 2 === 0 ? 60 : 220;
              const endX = (i + 1) % 2 === 0 ? 60 : 220;
              const startY = 50 + i * 100;
              const endY = 50 + (i + 1) * 100;
              const isCompleted = progress[i + 1];
              
              return (
                <path
                  key={i}
                  d={`M ${startX} ${startY} Q ${(startX + endX) / 2} ${(startY + endY) / 2} ${endX} ${endY}`}
                  stroke={isCompleted ? "#279DDC" : "#CBD5E1"}
                  strokeWidth="3"
                  strokeDasharray={isCompleted ? "0" : "5,5"}
                  fill="none"
                  opacity="0.5"
                />
              );
            })}
          </svg>

          {/* Checkpoint Nodes */}
          <div className="relative" style={{ minHeight: `${module.checkpoints.length * 100}px` }}>
            {module.checkpoints.map((checkpoint, i) => {
              const isLocked = checkpoint.id > 1 && !progress[checkpoint.id - 1];
              const isDone = progress[checkpoint.id];
              const isActive = selectedSubmateri?.id === checkpoint.id;
              const positionLeft = i % 2 === 0;

              return (
                <div
                  key={checkpoint.id}
                  className={`absolute ${positionLeft ? 'left-0' : 'right-0'}`}
                  style={{ top: `${i * 100}px` }}
                >
                  <div
                    onClick={() => !isLocked && handleSelectCheckpoint(checkpoint)}
                    className={`flex items-center gap-3 ${positionLeft ? 'flex-row' : 'flex-row-reverse'} ${
                      isLocked ? 'cursor-not-allowed' : 'cursor-pointer'
                    }`}
                  >
                    {/* Node Circle */}
                    <div
                      className={`relative w-16 h-16 rounded-full border-4 flex items-center justify-center text-2xl transition-all ${
                        isDone
                          ? "bg-green-500 border-green-300 scale-110"
                          : isActive
                          ? "bg-[#279DDC] border-blue-300 scale-110 animate-pulse"
                          : isLocked
                          ? "bg-gray-200 border-gray-300 opacity-50"
                          : "bg-white border-[#279DDC] hover:scale-110"
                      }`}
                    >
                      {isLocked ? "🔒" : isDone ? "✅" : checkpoint.icon}
                      
                      {/* Badge Tipe */}
                      {!isLocked && (
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white border-2 border-[#279DDC] flex items-center justify-center text-xs">
                          {checkpoint.type === "quiz" && "?"}
                          {checkpoint.type === "challenge" && "🎯"}
                          {checkpoint.type === "boss" && "👑"}
                          {checkpoint.type === "materi" && "📖"}
                        </div>
                      )}
                    </div>

                    {/* Info Card */}
                    <div
                      className={`bg-white border-2 rounded-lg p-2 max-w-[140px] transition-all ${
                        isActive
                          ? "border-[#279DDC]"
                          : isDone
                          ? "border-green-300"
                          : isLocked
                          ? "border-gray-200 opacity-50"
                          : "border-slate-200 hover:border-[#279DDC]"
                      }`}
                    >
                      <p className="font-bold text-sm text-slate-800 leading-tight">
                        {checkpoint.title}
                      </p>
                      <span className="text-xs text-slate-500">
                        {isLocked ? "🔒 Locked" : isDone ? "✓ Done" : "Ready"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Gunung di Puncak */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-6xl opacity-20">
              ⛰️
            </div>
          </div>
        </div>
      </aside>

      {/* Tombol Toggle Sidebar */}
      {!showMap && (
        <button
          onClick={() => setShowMap(true)}
          className="fixed left-0 top-1/2 -translate-y-1/2 bg-[#279DDC] text-white px-3 py-4 rounded-r-xl hover:bg-[#1d83b7] transition z-50 flex flex-col items-center gap-1"
        >
          <span className="text-lg">🗺️</span>
        </button>
      )}

      {/* 📖 KONTEN UTAMA */}
      <main
        className={`flex-1 transition-all duration-300 ${
          showMap ? "ml-80" : "ml-0"
        }`}
      >
        <div className="max-w-4xl mx-auto p-6">
          <button
            onClick={() =>
              selectedSubmateri
                ? setSelectedSubmateri(null) || navigate(`/materi/${id}`)
                : navigate("/materi")
            }
            className="flex items-center gap-2 text-[#279DDC] font-semibold mb-6 hover:gap-3 transition-all"
          >
            <FaArrowLeft />
            {selectedSubmateri ? "Kembali ke Daftar Checkpoint" : "Kembali"}
          </button>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
            <h1 className="text-3xl font-bold mb-3 text-slate-800">
              {module.title}
            </h1>
            <p className="text-slate-600">{module.description}</p>
          </div>

          {!selectedSubmateri && (
            <div className="grid md:grid-cols-2 gap-4">
              {module.checkpoints.map((checkpoint) => {
                const isLocked = checkpoint.id > 1 && !progress[checkpoint.id - 1];
                const isDone = progress[checkpoint.id];
                
                return (
                  <div
                    key={checkpoint.id}
                    onClick={() => handleSelectCheckpoint(checkpoint)}
                    className={`p-6 bg-white rounded-xl border-2 transition-all ${
                      isLocked
                        ? "opacity-50 cursor-not-allowed border-slate-200"
                        : isDone
                        ? "border-green-300 hover:scale-105 cursor-pointer"
                        : "border-slate-200 hover:border-[#279DDC] hover:scale-105 cursor-pointer"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-3xl">{checkpoint.icon}</span>
                        <div>
                          <h3 className="font-bold text-lg text-slate-800">
                            {checkpoint.title}
                          </h3>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            checkpoint.type === 'quiz' ? 'bg-purple-100 text-purple-700' :
                            checkpoint.type === 'challenge' ? 'bg-orange-100 text-orange-700' :
                            checkpoint.type === 'boss' ? 'bg-red-100 text-red-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {checkpoint.type === 'quiz' ? 'Kuis' :
                             checkpoint.type === 'challenge' ? 'Challenge' :
                             checkpoint.type === 'boss' ? 'Boss Fight' : 'Materi'}
                          </span>
                        </div>
                      </div>
                      {isLocked ? (
                        <FaLock className="text-slate-400 text-xl" />
                      ) : isDone ? (
                        <div className="text-2xl">✅</div>
                      ) : (
                        <FaPlayCircle className="text-[#279DDC] text-2xl" />
                      )}
                    </div>
                    <p className="text-slate-600 text-sm">
                      {isLocked
                        ? "🔒 Selesaikan checkpoint sebelumnya"
                        : isDone
                        ? "✨ Sudah selesai! Klik untuk review"
                        : checkpoint.type === 'quiz'
                        ? "❓ Uji pemahamanmu dengan kuis"
                        : checkpoint.type === 'challenge'
                        ? "🎯 Tantangan menanti!"
                        : checkpoint.type === 'boss'
                        ? "👑 Final challenge untuk menguasai materi"
                        : "📖 Mulai belajar materi ini"}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {selectedSubmateri && selectedSubmateri.type === 'materi' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                  {selectedSubmateri.icon} {selectedSubmateri.title}
                </h2>
                {progress[selectedSubmateri.id] && (
                  <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                    ✅ Selesai
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {module.submateri[0].content.map((section, index) => {
                  if (section.type === "text") {
                    return (
                      <p key={index} className="text-slate-700 leading-relaxed text-lg">
                        {section.data}
                      </p>
                    );
                  } else if (section.type === "image") {
                    return (
                      <div key={index} className="flex justify-center my-8">
                        <img
                          src={section.data}
                          alt="materi"
                          className="rounded-xl border border-slate-200 w-full md:w-2/3"
                        />
                      </div>
                    );
                  } else if (section.type === "highlight") {
                    return (
                      <div
                        key={index}
                        className="bg-blue-50 border-l-4 border-[#279DDC] p-5 rounded-lg"
                      >
                        <p className="text-slate-800 font-semibold text-center text-lg">
                          💡 {section.data}
                        </p>
                      </div>
                    );
                  }
                  return null;
                })}
              </div>

              {/* Tombol Selesai Checkpoint */}
              <div className="text-center mt-10 pt-6 border-t border-slate-200">
                {!progress[selectedSubmateri.id] ? (
                  <button
                    onClick={markAsCompleted}
                    className="bg-[#279DDC] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#1d83b7] transition-all inline-flex items-center gap-2"
                  >
                    <FaStar className="text-yellow-300" />
                    Selesaikan Checkpoint Ini
                  </button>
                ) : (
                  <div className="text-green-600 font-semibold text-lg">
                    🎉 Checkpoint selesai! Lanjut ke yang berikutnya
                  </div>
                )}
              </div>
            </div>
          )}

          {selectedSubmateri && selectedSubmateri.type === 'quiz' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-8">
              <div className="text-center">
                <div className="text-6xl mb-4">❓</div>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">
                  {selectedSubmateri.title}
                </h2>
                <p className="text-slate-600 mb-8">
                  Uji pemahamanmu tentang materi yang sudah dipelajari!
                </p>
                <button className="bg-purple-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-purple-600 transition">
                  Mulai Kuis
                </button>
              </div>
            </div>
          )}

          {selectedSubmateri && selectedSubmateri.type === 'challenge' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-8">
              <div className="text-center">
                <div className="text-6xl mb-4">🎯</div>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">
                  {selectedSubmateri.title}
                </h2>
                <p className="text-slate-600 mb-8">
                  Tantangan spesial untuk menguji kemampuanmu!
                </p>
                <button className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition">
                  Terima Tantangan
                </button>
              </div>
            </div>
          )}

          {selectedSubmateri && selectedSubmateri.type === 'boss' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-8">
              <div className="text-center">
                <div className="text-6xl mb-4">👑</div>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">
                  {selectedSubmateri.title}
                </h2>
                <p className="text-slate-600 mb-8">
                  Ujian akhir untuk membuktikan penguasaan materimu. Siap?
                </p>
                <button className="bg-red-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-600 transition">
                  Hadapi Boss Fight!
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}