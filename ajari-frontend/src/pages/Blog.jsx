import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Blog() {
  const allPosts = [
    {
      id: 1,
      title: "Tips Sukses Lolos Tes CAT CPNS 2025",
      date: "5 Oktober 2025",
      category: "Tips",
      image:
        "https://images.unsplash.com/photo-1604882358015-3cde7f8c6d84?auto=format&fit=crop&w=900&q=60",
      desc: "Pelajari strategi dan cara menjawab soal TWK, TIU, dan TKP agar peluangmu semakin besar untuk lolos seleksi ASN.",
    },
    {
      id: 2,
      title: "Perubahan Terbaru Seleksi ASN Tahun Ini",
      date: "3 Oktober 2025",
      category: "Berita",
      image:
        "https://images.unsplash.com/photo-1612831662375-295c1003d3db?auto=format&fit=crop&w=900&q=60",
      desc: "KemenPAN-RB resmi mengumumkan beberapa aturan baru dalam seleksi ASN 2025. Simak detail dan dampaknya bagi peserta.",
    },
    {
      id: 3,
      title: "Cara Efektif Belajar Materi TIU dan TWK",
      date: "1 Oktober 2025",
      category: "Panduan",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=60",
      desc: "Kunci sukses belajar CPNS ada di konsistensi. Yuk lihat panduan belajar harian agar kamu siap menghadapi tes!",
    },
    {
      id: 4,
      title: "Strategi Menjawab Soal TKP dengan Tepat",
      date: "29 September 2025",
      category: "Tips",
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=60",
      desc: "Simak cara menentukan jawaban terbaik dalam soal TKP berdasarkan logika dan nilai ASN.",
    },
    {
      id: 5,
      title: "Jadwal Resmi Pendaftaran CPNS 2025",
      date: "28 September 2025",
      category: "Berita",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=60",
      desc: "Pemerintah telah mengumumkan jadwal resmi seleksi ASN 2025. Catat tanggal pentingnya di kalendermu!",
    },
    {
      id: 6,
      title: "Cara Membuat Jadwal Belajar Efektif untuk CPNS",
      date: "27 September 2025",
      category: "Panduan",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=60",
      desc: "Manajemen waktu adalah kunci. Yuk buat jadwal belajar mingguan yang realistis dan terarah.",
    },
    {
      id: 7,
      title: "Kisi-Kisi Soal CPNS 2025 Sudah Dirilis!",
      date: "25 September 2025",
      category: "Berita",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=60",
      desc: "KemenPAN-RB akhirnya merilis kisi-kisi resmi seleksi CPNS tahun ini. Cek detailnya di sini.",
    },
    {
      id: 8,
      title: "Kesalahan Umum Saat Simulasi CAT CPNS",
      date: "23 September 2025",
      category: "Tips",
      image:
        "https://images.unsplash.com/photo-1584697964154-3c5c6f9a5a5b?auto=format&fit=crop&w=900&q=60",
      desc: "Hindari kesalahan fatal yang sering dilakukan peserta saat mengerjakan simulasi CAT.",
    },
    {
      id: 9,
      title: "Panduan Lengkap TWK untuk Pemula",
      date: "20 September 2025",
      category: "Panduan",
      image:
        "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&w=900&q=60",
      desc: "Pahami konsep dasar dan jenis soal TWK agar kamu bisa menjawab dengan lebih cepat dan tepat.",
    },
    {
      id: 10,
      title: "Update Formasi CPNS 2025: Lebih Banyak Kuota!",
      date: "18 September 2025",
      category: "Berita",
      image:
        "https://images.unsplash.com/photo-1573497019418-b400bb3abdb2?auto=format&fit=crop&w=900&q=60",
      desc: "Kabar baik! Pemerintah menambah kuota ASN tahun ini hingga 30%. Simak instansi yang membuka lowongan.",
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("Semua");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = ["Semua", "Tips", "Berita", "Panduan"];
  const postsPerPage = 9;

  // Filter berdasarkan kategori dan pencarian
  const filteredPosts = allPosts.filter(
    (post) =>
      (category === "Semua" || post.category === category) &&
      (post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.desc.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/30 overflow-hidden">
        {/* Background lembut */}
        <div className="absolute top-[-80px] left-[-100px] w-80 h-80 bg-[#279DDC]/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-[#67C090]/10 blur-3xl rounded-full"></div>

        {/* Header */}
        <section className="relative z-10 text-center py-20 px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Info <span className="text-[#279DDC]">Terkini</span> Seputar ASN
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Dapatkan berita, panduan, dan tips terbaru untuk persiapan CPNS &
            ASN.
          </p>
        </section>

        {/* Filter & Search */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Kategori */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    category === cat
                      ? "bg-[#279DDC] text-white"
                      : "bg-[#279DDC]/10 text-[#279DDC] hover:bg-[#279DDC]/20"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <input
              type="text"
              placeholder="Cari artikel..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-1/3 px-4 py-2 border border-slate-200 rounded-full focus:outline-none focus:border-[#279DDC] bg-white/80 backdrop-blur-md text-sm text-slate-700"
            />
          </div>
        </section>

        {/* Blog Grid */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 pb-16 grid md:grid-cols-3 gap-8">
          {currentPosts.length > 0 ? (
            currentPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white border border-slate-200 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <p className="text-sm text-slate-500 mb-2">{post.date}</p>
                  <h3 className="text-lg font-bold text-slate-900 mb-3 hover:text-[#279DDC] transition-colors duration-300 cursor-pointer">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">
                    {post.desc}
                  </p>
                  <a
                    href="#"
                    className="text-[#279DDC] font-semibold hover:underline text-sm"
                  >
                    Baca Selengkapnya →
                  </a>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-3 text-center text-slate-500">
              Tidak ada artikel yang ditemukan.
            </p>
          )}
        </section>

        {/* Pagination */}
        <section className="relative z-10 flex justify-center pb-20">
          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`w-9 h-9 rounded-full text-sm font-semibold ${
                  currentPage === page
                    ? "bg-[#279DDC] text-white"
                    : "bg-[#279DDC]/10 text-[#279DDC] hover:bg-[#279DDC]/20"
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default Blog;
