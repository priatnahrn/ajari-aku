import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-gradient-to-br from-white via-blue-50/40 to-cyan-50/30 overflow-hidden">
        {/* Ornamen blur */}
        <div className="absolute top-[-80px] left-[-100px] w-80 h-80 bg-[#279DDC]/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-[#67C090]/10 blur-3xl rounded-full"></div>

        {/* Header Section */}
        <section className="relative z-10 text-center py-20 px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Tentang <span className="text-[#279DDC]">Ajari Aku</span>
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Platform pembelajaran digital untuk membantu para calon ASN mempersiapkan diri dengan cara yang lebih efektif, menarik, dan modern.
          </p>
        </section>

        {/* About Content */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24 grid md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Visi & Misi Kami</h2>
            <p className="text-slate-600 mb-4 leading-relaxed">
              Kami percaya bahwa setiap orang memiliki potensi untuk menjadi pelayan publik yang hebat. 
              “Ajari Aku” hadir untuk memberikan akses belajar yang inklusif, terarah, dan menyenangkan bagi calon ASN di seluruh Indonesia.
            </p>
            <ul className="list-disc list-inside text-slate-700 space-y-2">
              <li>🎯 Menyediakan latihan soal dan simulasi CAT yang realistis</li>
              <li>📚 Memberikan materi pembelajaran yang mudah dipahami</li>
              <li>🤝 Membangun komunitas belajar yang suportif</li>
              <li>🚀 Membantu calon ASN mencapai impian kariernya</li>
            </ul>
          </div>

          {/* Illustration */}
          <div className="relative flex justify-center">
            <div className="w-80 h-80 bg-gradient-to-br from-[#279DDC]/10 to-[#67C090]/20 rounded-full blur-2xl absolute top-10"></div>
            <img
              src="https://images.unsplash.com/photo-1603570419883-1f7c6e0ef6da?auto=format&fit=crop&w=800&q=60"
              alt="Team Working Illustration"
              className="relative z-10 rounded-3xl shadow-lg shadow-[#279DDC]/20 border border-white/50"
            />
          </div>
        </section>

        {/* Core Values Section */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">
            Nilai-Nilai yang Kami Pegang
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "💡",
                title: "Inovatif",
                desc: "Kami terus mengembangkan teknologi dan metode belajar yang menarik serta relevan.",
              },
              {
                icon: "🤝",
                title: "Kolaboratif",
                desc: "Kami percaya bahwa belajar bersama akan membuat perjalanan lebih mudah dan menyenangkan.",
              },
              {
                icon: "🔥",
                title: "Komitmen",
                desc: "Kami berkomitmen mendukung peserta sampai mereka meraih hasil terbaik.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-md border border-white/60 shadow-xl rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="relative z-10 bg-gradient-to-r from-[#279DDC] to-[#67C090] py-20 text-white text-center">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-6">Tim di Balik Ajari Aku</h2>
            <p className="text-white/90 mb-10 max-w-2xl mx-auto">
              Tim kami terdiri dari pengembang muda, desainer, dan pendidik yang memiliki misi untuk menjadikan 
              pembelajaran ASN lebih mudah diakses dan bermakna.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Herlin Priatna",
                  role: "UI/UX Designer & Frontend Developer",
                  image:
                    "https://images.unsplash.com/photo-1614289371518-1345297b8f8b?auto=format&fit=crop&w=600&q=60",
                },
                {
                  name: "Andi Pratama",
                  role: "Backend Developer",
                  image:
                    "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=600&q=60",
                },
                {
                  name: "Siti Komalasari",
                  role: "Content & Learning Specialist",
                  image:
                    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=60",
                },
              ].map((member, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-white shadow-lg mb-4"
                  />
                  <h4 className="font-bold text-white text-lg">{member.name}</h4>
                  <p className="text-white/80 text-sm">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative z-10 text-center py-16 px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Bergabung Bersama Kami 🚀
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto mb-8">
            Jadilah bagian dari perjalanan menuju ASN impianmu. 
            Daftar gratis dan mulai belajar sekarang!
          </p>
          <a
            href="/register"
            className="inline-block bg-[#279DDC] text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-[#1b8ac1] hover:shadow-xl transition-all duration-300"
          >
            Daftar Sekarang
          </a>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default About;
