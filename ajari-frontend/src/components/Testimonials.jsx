import React, { useState, useEffect } from "react";
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const testimonials = [
    {
        id: 1,
        name: "Sarah Putri",
        role: "Lolos CPNS Kemenkumham 2024",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
        content: "Platform ini sangat membantu saya dalam mempersiapkan tes CPNS. Soal-soalnya sangat relevan dengan ujian asli dan pembahasannya mudah dipahami. Fitur simulasi CAT-nya benar-benar melatih mental saya.",
        rating: 5,
    },
    {
        id: 2,
        name: "Budi Santoso",
        role: "Lolos CPNS Pemprov DKI 2024",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Budi",
        content: "Saya sempat gagal tahun lalu, tapi setelah belajar intensif di sini, skor SKD saya naik drastis. Analisis AI-nya keren banget buat tau kelemahan kita dimana. Recommended!",
        rating: 5,
    },
    {
        id: 3,
        name: "Dina Ayunda",
        role: "Lolos CPNS Kemenkeu 2024",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dina",
        content: "Materi belajar yang lengkap dan update. Suka banget sama fitur bank soalnya yang bisa diakses kapan aja. Terima kasih sudah membantu saya meraih mimpi jadi ASN!",
        rating: 5,
    },
    {
        id: 4,
        name: "Rizky Pratama",
        role: "Lolos CPNS BPS 2024",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rizky",
        content: "Awalnya ragu, tapi ternyata worth it banget. Harganya terjangkau untuk fitur selengkap ini. Komunitasnya juga aktif dan suportif.",
        rating: 4,
    },
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
        );
    };

    // Auto-play
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="px-8 py-16 md:px-16 md:py-20 bg-slate-50 relative overflow-hidden">
            {/* Decorative patterns */}
            <div className="absolute top-0 right-0 p-12 opacity-5">
                <FaQuoteLeft className="text-9xl text-[#279DDC]" />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-block bg-[#279DDC]/10 text-[#279DDC] px-5 sm:px-6 py-2 rounded-full text-sm sm:text-base font-semibold mb-6">
                        ❤️ Kata Mereka
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 mb-4 leading-snug">
                        Apa Kata Para <span className="text-[#279DDC]">Pejuang CPNS?</span>
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
                        Dengarkan pengalaman mereka yang telah berhasil mewujudkan impian menjadi ASN bersama kami.
                    </p>
                </div>

                {/* Carousel Content */}
                <div className="relative max-w-4xl mx-auto">
                    <div className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200/50 border border-slate-100">
                        <div
                            className="flex transition-transform duration-500 ease-in-out"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {testimonials.map((item) => (
                                <div key={item.id} className="w-full flex-shrink-0 p-8 md:p-12">
                                    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                                        {/* Avatar */}
                                        <div className="flex-shrink-0">
                                            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full p-2 bg-gradient-to-br from-[#279DDC] to-blue-200">
                                                <img
                                                    src={item.avatar}
                                                    alt={item.name}
                                                    className="w-full h-full rounded-full bg-white object-cover border-4 border-white"
                                                />
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 text-center md:text-left">
                                            <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
                                                {[...Array(5)].map((_, i) => (
                                                    <FaStar
                                                        key={i}
                                                        className={`w-5 h-5 ${i < item.rating ? "text-yellow-400" : "text-gray-300"}`}
                                                    />
                                                ))}
                                            </div>
                                            <blockquote className="text-lg md:text-xl text-slate-700 italic mb-6 leading-relaxed">
                                                "{item.content}"
                                            </blockquote>
                                            <div>
                                                <h4 className="font-bold text-slate-900 text-lg">{item.name}</h4>
                                                <p className="text-[#279DDC] font-medium text-sm">{item.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Buttons */}
                    <button
                        onClick={prevSlide}
                        className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-600 hover:text-[#279DDC] hover:scale-110 transition-all duration-200 border border-slate-100 focus:outline-none"
                        aria-label="Previous slide"
                    >
                        <FaChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-600 hover:text-[#279DDC] hover:scale-110 transition-all duration-200 border border-slate-100 focus:outline-none"
                        aria-label="Next slide"
                    >
                        <FaChevronRight className="w-5 h-5" />
                    </button>

                    {/* Indicators */}
                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-[#279DDC] w-8" : "bg-slate-300 hover:bg-slate-400"
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
