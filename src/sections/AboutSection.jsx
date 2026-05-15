// sections/AboutSection.jsx
import { useInView } from "../hooks/useInView";
import { STATS }     from "../data/services";
import Icon          from "../components/Icons";

const TIMELINE = [
  { year: "2014", title: "تأسيس الشركة",        desc: "انطلقنا بفريق من 5 مهندسين متخصصين في أمن المعلومات والأنظمة الأمنية." },
  { year: "2017", title: "توسعة الخدمات",        desc: "أضفنا أنظمة الذكاء الاصطناعي وتحليل الفيديو لتعزيز قدراتنا في الكشف المبكر." },
  { year: "2020", title: "الشراكات الدولية",     desc: "حصلنا على شراكات مع كبرى شركات الأمان العالمية لتوفير أحدث التقنيات." },
  { year: "2024", title: "500+ مشروع منجز",      desc: "أتممنا أكثر من 500 مشروع ناجح على مستوى المنازل والشركات والمؤسسات الكبرى." },
];

const CERTIFICATIONS = [
  "ISO 27001 — أمن المعلومات",
  "CE Certified — معايير أوروبية",
  "UL Listed — الأمان الكهربائي",
  "CCTV Excellence — تميّز المراقبة",
];

export default function AboutSection() {
  const { ref, inView } = useInView({ threshold: 0.08 });

  return (
    <section id="about" dir="rtl" className="py-24 relative overflow-hidden" ref={ref}>

      {/* Right glow */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full
                   pointer-events-none opacity-15"
        style={{ background: "radial-gradient(circle, rgba(58,82,245,0.5) 0%, transparent 70%)" }}
      />

      <div className="section-wrap">

        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700
            ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="section-label mb-4 mx-auto w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-navy-400 animate-pulse" />
            عن شركتنا
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-700 text-white mb-4">
            عشر سنوات من <span className="gradient-text">الثقة والأمان</span>
          </h2>
          <p className="font-body text-steel-400 text-lg max-w-xl mx-auto leading-relaxed">
            شركة SafeHaven رائدة في تقديم حلول الأمان المتكاملة للأفراد والمؤسسات
            في مصر والمنطقة العربية.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Timeline */}
          <div
            className={`transition-all duration-700
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
            style={{ transitionDelay: "150ms" }}
          >
            <h3 className="font-display text-xl font-600 text-white mb-8">مسيرتنا</h3>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute top-0 bottom-0 right-5 w-px bg-gradient-to-b
                              from-navy-500/60 via-navy-500/30 to-transparent" />

              <div className="flex flex-col gap-8">
                {TIMELINE.map((item, i) => (
                  <div
                    key={item.year}
                    className={`flex gap-6 transition-all duration-700
                      ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}
                    style={{ transitionDelay: `${i * 100 + 300}ms` }}
                  >
                    {/* Dot */}
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-navy-500/20 border border-navy-400/40
                                      flex items-center justify-center z-10">
                        <span className="font-mono text-[9px] text-navy-400 font-600">{item.year}</span>
                      </div>
                    </div>
                    {/* Content */}
                    <div className="pb-2">
                      <h4 className="font-display font-600 text-white mb-1">{item.title}</h4>
                      <p className="font-body text-sm text-steel-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats + Certs */}
          <div
            className={`flex flex-col gap-6 transition-all duration-700
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
            style={{ transitionDelay: "200ms" }}
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  className={`glass-card p-5 text-center transition-all duration-700
                    ${inView ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                  style={{ transitionDelay: `${i * 80 + 350}ms` }}
                >
                  <p className="font-display text-3xl font-700 gradient-text mb-1">{s.value}</p>
                  <p className="font-body text-xs text-steel-400">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="glass-card p-6">
              <h4 className="font-display font-600 text-white mb-4 flex items-center gap-2">
                <Icon name="check" size={16} className="text-navy-400" />
                شهادات الاعتماد
              </h4>
              <div className="flex flex-col gap-3">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-navy-500/20 border border-navy-400/30
                                    flex items-center justify-center flex-shrink-0">
                      <Icon name="check" size={10} className="text-navy-400" strokeWidth={2.5} />
                    </div>
                    <span className="font-body text-sm text-steel-300">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <a href="#contact" className="btn-primary justify-center">
              تحدث مع خبير الأمان لدينا
              <Icon name="arrow" size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
