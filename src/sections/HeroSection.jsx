// sections/HeroSection.jsx
import { STATS } from "../data/services";
import Icon from "../components/Icons";

export default function HeroSection() {
  return (
    <section
      id="hero"
      dir="rtl"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />

      {/* Radial glow center */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                   w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(58,82,245,0.12) 0%, rgba(58,82,245,0.04) 40%, transparent 70%)",
        }}
      />

      {/* Floating security rings */}
      <div className="absolute right-[8%] top-1/2 -translate-y-1/2 hidden xl:block">
        <div className="relative w-72 h-72">
          {/* Outer ring */}
          <div
            className="absolute inset-0 rounded-full border border-navy-500/20 animate-pulse-ring"
            style={{ animationDelay: "0s" }}
          />
          <div
            className="absolute inset-4 rounded-full border border-navy-500/15 animate-pulse-ring"
            style={{ animationDelay: "0.7s" }}
          />
          <div
            className="absolute inset-8 rounded-full border border-navy-400/20 animate-pulse-ring"
            style={{ animationDelay: "1.4s" }}
          />

          {/* Center shield */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-28 h-28 rounded-2xl bg-navy-500/20 border border-navy-400/30
                         flex items-center justify-center animate-float animate-glow"
            >
              <Icon name="shield" size={52} className="text-navy-400" strokeWidth={1.5} />
            </div>
          </div>

          {/* Scan line */}
          <div className="absolute inset-8 rounded-full overflow-hidden opacity-30">
            <div
              className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent
                         via-navy-400 to-transparent animate-scan"
            />
          </div>

          {/* Corner badges */}
          {[
            { label: "كاميرا 1", top: "-10%",  right: "10%",  icon: "camera"   },
            { label: "إنذار",    top: "10%",   right: "-15%", icon: "alarm"    },
            { label: "قفل",      bottom: "-5%", right: "5%",  icon: "lock"     },
            { label: "حساس",     bottom: "10%", right: "-15%",icon: "sensor"   },
          ].map((b) => (
            <div
              key={b.label}
              className="absolute glass-card px-2.5 py-1.5 flex items-center gap-1.5"
              style={{ top: b.top, right: b.right, bottom: b.bottom }}
            >
              <Icon name={b.icon} size={12} className="text-navy-400" />
              <span className="text-[10px] font-mono text-steel-300 whitespace-nowrap">
                {b.label}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            </div>
          ))}
        </div>
      </div>

      <div className="section-wrap relative">
        <div className="max-w-2xl">

          {/* Badge */}
          <div
            className="section-label mb-6 animate-fade-in opacity-0"
            style={{ animationFillMode: "forwards" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-navy-400 animate-pulse" />
            أنظمة أمان ذكية — SafeHaven
          </div>

          {/* Headline */}
          <h1
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-800 leading-tight
                       mb-6 animate-fade-up opacity-0"
            style={{ animationDelay: "100ms", animationFillMode: "forwards" }}
          >
            <span className="gradient-text">حماية ذكية</span>
            <br />
            <span className="text-white">لكل ما تُحب</span>
          </h1>

          {/* Sub */}
          <p
            className="font-body text-lg text-steel-300 leading-relaxed mb-10 max-w-xl
                       animate-fade-up opacity-0"
            style={{ animationDelay: "220ms", animationFillMode: "forwards" }}
          >
            نوفّر أنظمة مراقبة وأمان متكاملة بأحدث التقنيات الذكية — لمنزلك، مكتبك،
            وكل ما يستحق الحماية. تركيب احترافي ودعم فني على مدار الساعة.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4 mb-14 animate-fade-up opacity-0"
            style={{ animationDelay: "340ms", animationFillMode: "forwards" }}
          >
            <a href="#contact" className="btn-primary">
              احصل على عرض سعر مجاني
              <Icon name="arrow" size={16} />
            </a>
            <a href="#services" className="btn-outline">
              استعرض خدماتنا
            </a>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/8
                       animate-fade-up opacity-0"
            style={{ animationDelay: "460ms", animationFillMode: "forwards" }}
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-700 gradient-text mb-0.5">{s.value}</p>
                <p className="font-body text-xs text-steel-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #080c28, transparent)",
        }}
      />
    </section>
  );
}
