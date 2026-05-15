// sections/FeaturesSection.jsx
import { FEATURES } from "../data/services";
import { useInView } from "../hooks/useInView";
import Icon from "../components/Icons";

export default function FeaturesSection() {
  const { ref, inView } = useInView({ threshold: 0.08 });

  return (
    <section
      id="features"
      dir="rtl"
      className="py-24 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #080c28 0%, #0d1340 50%, #080c28 100%)",
      }}
      ref={ref}
    >
      {/* Background decoration */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full
                   pointer-events-none opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(58,82,245,0.4) 0%, transparent 70%)",
        }}
      />

      <div className="section-wrap relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — copy */}
          <div
            className={`transition-all duration-700
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
          >
            <div className="section-label mb-6 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-navy-400 animate-pulse" />
              المميزات التقنية
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-700 text-white mb-6 leading-tight">
              تقنية متقدمة
              <br />
              <span className="gradient-text">بيدٍ موثوقة</span>
            </h2>

            <p className="font-body text-steel-400 leading-relaxed mb-8 text-lg">
              نجمع بين أحدث تقنيات الذكاء الاصطناعي وخبرة عشر سنوات في مجال الأمان
              لنقدم لك منظومة حماية لا مثيل لها.
            </p>

            {/* Feature list */}
            <div className="flex flex-col gap-4">
              {FEATURES.map((f, i) => (
                <div
                  key={f.title}
                  className={`flex items-start gap-4 transition-all duration-700
                    ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
                  style={{ transitionDelay: `${i * 80 + 200}ms` }}
                >
                  <div className="w-10 h-10 rounded-xl bg-navy-500/15 border border-navy-400/20
                                  flex items-center justify-center text-navy-400 flex-shrink-0 mt-0.5">
                    <Icon name={f.icon} size={18} />
                  </div>
                  <div>
                    <h3 className="font-display font-600 text-white mb-1">{f.title}</h3>
                    <p className="font-body text-sm text-steel-400 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Dashboard mockup */}
          <div
            className={`transition-all duration-700
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
            style={{ transitionDelay: "200ms" }}
          >
            <div
              className="rounded-2xl border border-white/8 overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(13,19,64,0.9) 0%, rgba(8,12,40,0.95) 100%)",
                boxShadow: "0 20px 60px rgba(8,12,40,0.6), 0 0 40px rgba(58,82,245,0.1)",
              }}
            >
              {/* Dashboard header */}
              <div className="flex items-center justify-between px-5 py-3.5
                              border-b border-white/5 bg-white/2">
                <div className="flex items-center gap-2">
                  <Icon name="shield" size={14} className="text-navy-400" />
                  <span className="font-mono text-xs text-steel-400">SafeHaven Dashboard</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="font-mono text-[10px] text-green-400">LIVE</span>
                </div>
              </div>

              {/* Camera grid */}
              <div className="p-4 grid grid-cols-2 gap-3">
                {[
                  { label: "مدخل رئيسي", status: "نشط",    motion: false },
                  { label: "حديقة",      status: "نشط",    motion: true  },
                  { label: "مرآب",       status: "نشط",    motion: false },
                  { label: "مخزن",       status: "غير متصل", motion: false },
                ].map((cam, i) => (
                  <div key={cam.label}
                       className="rounded-xl bg-black/30 border border-white/5 overflow-hidden aspect-video
                                  relative group cursor-pointer hover:border-navy-500/30 transition-all duration-300">
                    {/* Fake camera feed */}
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        background: `linear-gradient(${135 + i * 30}deg, #0d1340 0%, #1a2538 100%)`,
                      }}
                    />
                    {cam.motion && (
                      <div className="absolute inset-0 border-2 border-gold-500/60 rounded-xl animate-pulse" />
                    )}
                    {/* Scan line */}
                    {cam.status === "نشط" && (
                      <div className="absolute inset-x-0 h-px bg-gradient-to-r
                                      from-transparent via-navy-400/50 to-transparent animate-scan" />
                    )}
                    {/* Label */}
                    <div className="absolute bottom-0 inset-x-0 p-2 flex items-center justify-between
                                    bg-gradient-to-t from-black/60 to-transparent">
                      <span className="font-mono text-[9px] text-white/80">{cam.label}</span>
                      <div className="flex items-center gap-1">
                        <span className={`w-1.5 h-1.5 rounded-full
                          ${cam.status === "نشط" ? "bg-green-400 animate-pulse" : "bg-steel-500"}`} />
                        <span className={`font-mono text-[8px]
                          ${cam.status === "نشط" ? "text-green-400" : "text-steel-500"}`}>
                          {cam.status}
                        </span>
                      </div>
                    </div>
                    {cam.motion && (
                      <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-gold-500/80
                                      font-mono text-[8px] text-navy-950">
                        حركة
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Alerts */}
              <div className="px-4 pb-4 flex flex-col gap-2">
                {[
                  { msg: "حركة مكتشفة — حديقة", time: "منذ 2 دقيقة",  color: "gold"  },
                  { msg: "تم فتح الباب الرئيسي", time: "منذ 8 دقائق",  color: "navy"  },
                  { msg: "نظام الإنذار نشط",     time: "منذ 15 دقيقة", color: "green" },
                ].map((a) => (
                  <div key={a.msg}
                       className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/3 border border-white/5">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0
                      ${a.color === "gold"  ? "bg-gold-400"  : ""}
                      ${a.color === "navy"  ? "bg-navy-400"  : ""}
                      ${a.color === "green" ? "bg-green-400" : ""}`} />
                    <span className="font-body text-[11px] text-steel-300 flex-1">{a.msg}</span>
                    <span className="font-mono text-[9px] text-steel-500 whitespace-nowrap">{a.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
