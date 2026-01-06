import React, { useRef, useEffect } from "react";
import { useCountdown } from "../../utils/dashboard/useCountdown";

const PromoSection = () => {
  const promoEndTime = new Date("2025-10-13T23:59:59").getTime();
  const timeLeft = useCountdown(promoEndTime);
  const format = (num) => String(num).padStart(2, "0");

  const sliderRef = useRef(null);

  // 🔁 Auto-scroll halus
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let scrollAmount = 0;
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    const scroll = setInterval(() => {
      if (scrollAmount >= maxScroll) {
        scrollAmount = 0;
      } else {
        scrollAmount += 2; // kecepatan scroll
      }

      slider.scrollTo({
        left: scrollAmount,
        behavior: "smooth",
      });
    }, 60);

    return () => clearInterval(scroll);
  }, []);

  const promos = [
    {
      label: "SKD",
      color: "#67C090",
      oldPrice: "Rp 200.000",
      price: "Rp 89.000",
      desc: "[PAKET DASAR] Tryout SKD CPNS 2026 + Pembahasan Lengkap + Analisis Nilai Otomatis",
    },
    {
      label: "SKD + SKB",
      color: "#279DDC",
      oldPrice: "Rp 450.000",
      price: "Rp 189.000",
      desc: "[PAKET LENGKAP] Tryout SKD + SKB + 20 Sesi Pembahasan Video + Prediksi Soal 2026",
    },
    {
      label: "PREMIUM",
      color: "#FF6B4A",
      oldPrice: "Rp 900.000",
      price: "Rp 379.000",
      desc: "[INTENSIF MASTER] Kelas Premium CPNS 2026 + Tryout Harian + Live Coaching + Sertifikat Kelulusan",
    },
  ];

  return (
    <section className="mt-6 bg-white rounded-2xl border border-slate-200 p-5 md:p-6 max-w-[450px] sm:max-w-lg md:max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto overflow-hidden">
      {/* Info Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 bg-[#F8FBFF] px-4 py-3 rounded-xl border border-[#279DDC]/10">
        <div className="flex items-center gap-2 text-slate-800 font-medium text-sm md:text-base text-center md:text-left">
          <span className="text-[#279DDC] text-lg">⚡</span>
          <p>
            Pejuang CPNS 2026, buruan!{" "}
            <span className="font-bold text-[#279DDC]">Diskon hingga 60%</span>{" "}
            + Cashback E-Wallet sampai 100 ribu! Dapatkan juga{" "}
            <span className="font-bold text-[#279DDC]">bonus 10 Tryout SKD!</span>
          </p>
        </div>

        {/* Countdown Timer */}
        <div className="flex items-center gap-1 bg-red-500 text-white text-xs md:text-sm font-semibold px-4 py-2 rounded-lg">
          <span>{format(timeLeft.hours)} Jam</span> :{" "}
          <span>{format(timeLeft.minutes)} Menit</span> :{" "}
          <span>{format(timeLeft.seconds)} Detik</span>
        </div>
      </div>

      {/* Promo Cards - Auto Slide */}
      <div
        ref={sliderRef}
        className="flex gap-5 overflow-x-auto scroll-smooth scrollbar-hide snap-x snap-mandatory"
      >
        {promos.map((promo, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[280px] md:w-[320px] snap-center rounded-xl border transition-all duration-300 hover:-translate-y-1"
            style={{
              borderColor: `${promo.color}40`,
              backgroundColor: `${promo.color}10`,
            }}
          >
            <div className="p-5">
              <span
                className="inline-block text-xs font-semibold bg-white px-3 py-1 rounded-full border mb-3"
                style={{
                  color: promo.color,
                  borderColor: `${promo.color}40`,
                }}
              >
                {promo.label}
              </span>
              <h3 className="font-semibold text-slate-800 text-sm leading-relaxed mb-3">
                {promo.desc}
              </h3>
              <p className="text-slate-400 text-xs line-through">{promo.oldPrice}</p>
              <p
                className="font-bold text-lg"
                style={{ color: promo.color }}
              >
                {promo.price}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="mt-8 text-center">
        <button className="bg-[#279DDC] text-white px-6 py-3 rounded-full font-semibold text-sm md:text-base hover:bg-[#208cc2] transition-all duration-300">
          Langganan Sekarang 🔥
        </button>
        <p className="text-xs text-slate-500 mt-2">
          Promo berakhir dalam waktu terbatas! Jangan lewatkan kesempatan emasmu
          jadi ASN 2026 💪
        </p>
      </div>
    </section>
  );
};

export default PromoSection;
