import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Timer, Trophy, Calendar, ArrowRight, BookOpen } from "lucide-react";
import { getTryouts } from "../services/tryoutService";
import { useNavigate } from "react-router-dom";

function TryOut() {
  const navigate = useNavigate();
  const [tryouts, setTryouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getTryouts();
        setTryouts(data);
      } catch (error) {
        console.error("Failed to fetch tryouts", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-gradient-to-br from-white via-blue-50/40 to-cyan-50/30 overflow-hidden font-inter">
        {/* Ornamen blur */}
        <div className="absolute top-[-100px] left-[-80px] w-80 h-80 bg-[#279DDC]/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-[#67C090]/10 blur-3xl rounded-full"></div>

        {/* Header */}
        <section className="relative z-10 text-center py-20 px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Simulasi <span className="text-[#279DDC]">Try Out CPNS</span>
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Ikuti berbagai try out untuk mengukur kesiapanmu menghadapi seleksi CPNS 2026.
            Tersedia latihan soal SKD, TWK, TIU, dan TKP.
          </p>
        </section>

        {/* Content */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-slate-900 mb-8 flex items-center gap-2">
              🔥 Try Out Tersedia
            </h2>

            {loading ? (
              <div className="grid md:grid-cols-2 gap-8">
                {[1, 2].map(i => (
                  <div key={i} className="h-64 bg-slate-100 rounded-3xl animate-pulse"></div>
                ))}
              </div>
            ) : tryouts.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-3xl border border-slate-200">
                <p className="text-slate-500">Belum ada paket Try Out yang tersedia saat ini.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tryouts.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[#279DDC]/20 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#279DDC]/40 shadow-sm hover:shadow-md flex flex-col"
                  >
                    <div className="flex items-center justify-center mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-[#279DDC]/10 flex items-center justify-center text-[#279DDC]">
                        <Trophy size={32} />
                      </div>
                    </div>

                    <div className="text-center mb-6 flex-1">
                      <div className="mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide ${item.category === 'TWK' ? 'bg-red-50 text-red-600' :
                          item.category === 'TIU' ? 'bg-yellow-50 text-yellow-600' :
                            item.category === 'TKP' ? 'bg-green-50 text-green-600' :
                              'bg-purple-50 text-purple-600'
                          }`}>
                          {item.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-sm line-clamp-3">
                        {item.description || "Tidak ada deskripsi"}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm text-slate-700 mb-6 bg-slate-50 p-4 rounded-xl">
                      <div className="flex flex-col items-center">
                        <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                          <Timer size={16} className="text-[#279DDC]" />
                          <span className="text-xs font-bold uppercase">Durasi</span>
                        </div>
                        <span className="font-bold">{item.duration} Menit</span>
                      </div>
                      <div className="flex flex-col items-center border-l border-slate-200">
                        <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                          {item.subPackages && item.subPackages.length > 0 ? (
                            <>
                              <BookOpen size={16} className="text-purple-500" />
                              <span className="text-xs font-bold uppercase text-purple-600">Bundle</span>
                            </>
                          ) : (
                            <>
                              <BookOpen size={16} className="text-[#279DDC]" />
                              <span className="text-xs font-bold uppercase">Soal</span>
                            </>
                          )}
                        </div>
                        <span className="font-bold">
                          {item.subPackages && item.subPackages.length > 0
                            ? `${item.subPackages.length} Sub-Test`
                            : `${item.totalQuestions || item._count?.questions || 0} Butir`
                          }
                        </span>
                      </div>
                    </div>

                    <div className="flex justify-center mt-auto">
                      <button
                        onClick={() => navigate(`/tryout/start/${item.id}`)}
                        className="w-full flex items-center justify-center gap-2 bg-[#279DDC] text-white hover:bg-[#2087ba] px-6 py-3 rounded-xl font-bold transition-all duration-200 shadow-lg shadow-blue-200"
                      >
                        Mulai Sekarang <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default TryOut;
