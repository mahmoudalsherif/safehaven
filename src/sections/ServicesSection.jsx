// sections/ServicesSection.jsx
import { useState } from "react";
import { SERVICES } from "../data/services";
import { useInView } from "../hooks/useInView";
import Icon from "../components/Icons";

const CATEGORIES = ["الكل", "باقات كاملة", "مراقبة", "تحكم بالدخول", "إنذار", "مكاتب", "برمجيات"];

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const { ref, inView } = useInView({ threshold: 0.07 });

  const filtered =
    activeCategory === "الكل"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section id="services" dir="rtl" className="py-24 relative" ref={ref}>

      {/* Subtle top line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24
                      bg-gradient-to-b from-transparent via-navy-500/40 to-transparent" />

      <div className="section-wrap">

        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700
            ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="section-label mb-4 mx-auto w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-navy-400 animate-pulse" />
            خدماتنا
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-700 text-white mb-4">
            حلول أمان لكل <span className="gradient-text">احتياج</span>
          </h2>
          <p className="font-body text-steel-400 text-lg max-w-lg mx-auto">
            منتجات وخدمات مُختارة بعناية لتوفير أعلى مستويات الحماية بأسعار تنافسية.
          </p>
        </div>

        {/* Filter tabs */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-700
            ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ transitionDelay: "150ms" }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg font-body text-sm transition-all duration-300
                ${activeCategory === cat
                  ? "bg-navy-500 text-white shadow-navy-glow"
                  : "text-steel-400 border border-white/8 hover:border-white/20 hover:text-white"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((service, i) => (
            <div
              key={service.id}
              className={`glass-card p-6 group cursor-pointer
                         transition-all duration-700 hover:shadow-card-hover hover:-translate-y-1
                         hover:border-navy-500/30
                ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 70 + 200}ms` }}
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-navy-500/15 border border-navy-400/20
                                flex items-center justify-center text-navy-400
                                group-hover:bg-navy-500/25 group-hover:border-navy-400/40
                                transition-all duration-300">
                  <Icon name={service.icon} size={20} />
                </div>
                {service.featured && (
                  <span className="px-2 py-0.5 rounded-md bg-gold-500/15 border border-gold-500/25
                                   text-gold-400 text-[10px] font-mono tracking-wide">
                    مميّز
                  </span>
                )}
              </div>

              {/* Name */}
              <h3 className="font-display text-base font-600 text-white mb-2 leading-snug">
                {service.name}
              </h3>

              {/* Category */}
              <span className="inline-block px-2 py-0.5 rounded bg-steel-900/60
                               text-steel-400 text-[11px] font-mono mb-3">
                {service.category}
              </span>

              {/* Tech note */}
              <p className="font-body text-[13px] text-steel-400 leading-relaxed mb-5 line-clamp-2">
                {service.techNote}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div>
                  <p className="text-[10px] text-steel-500 font-mono mb-0.5">يبدأ من</p>
                  <p className="font-display text-xl font-700 text-white">
                    {service.price.toLocaleString("ar-EG")}
                    <span className="text-sm text-steel-400 font-body"> ج.م</span>
                  </p>
                </div>
                <a
                  href="#contact"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg
                             text-navy-400 border border-navy-400/20
                             hover:bg-navy-500/15 hover:border-navy-400/40
                             transition-all duration-300 text-xs font-body"
                >
                  استفسر
                  <Icon name="arrow" size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
