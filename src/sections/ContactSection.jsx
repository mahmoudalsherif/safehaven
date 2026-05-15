// sections/ContactSection.jsx
import { useState }  from "react";
import { useInView } from "../hooks/useInView";
import Icon          from "../components/Icons";

const CONTACT_INFO = [
  { icon: "phone",    label: "اتصل بنا",       value: "+20 100 000 0000"          },
  { icon: "mail",     label: "البريد الإلكتروني", value: "info@safehaven-eg.com"  },
  { icon: "location", label: "العنوان",          value: "القاهرة، مصر — التجمع الخامس" },
];

export default function ContactSection() {
  const { ref, inView } = useInView({ threshold: 0.08 });

  const [form,    setForm]    = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [sent,    setSent]    = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <section id="contact" dir="rtl" className="py-24 relative overflow-hidden" ref={ref}>

      {/* Top divider glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32
                      bg-gradient-to-b from-transparent via-navy-500/40 to-transparent" />

      {/* Center glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(58,82,245,0.08), transparent)",
        }}
      />

      <div className="section-wrap relative">

        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700
            ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="section-label mb-4 mx-auto w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-navy-400 animate-pulse" />
            تواصل معنا
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-700 text-white mb-4">
            ابدأ حماية <span className="gradient-text">منزلك اليوم</span>
          </h2>
          <p className="font-body text-steel-400 text-lg max-w-lg mx-auto">
            فريقنا جاهز للرد على استفساراتك وتقديم عرض سعر مجاني خلال 24 ساعة.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">

          {/* Contact info */}
          <div
            className={`lg:col-span-2 flex flex-col gap-6 transition-all duration-700
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
            style={{ transitionDelay: "150ms" }}
          >
            {CONTACT_INFO.map((info) => (
              <div key={info.label} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-navy-500/15 border border-navy-400/20
                                flex items-center justify-center text-navy-400 flex-shrink-0">
                  <Icon name={info.icon} size={18} />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-steel-500 uppercase tracking-wider mb-0.5">
                    {info.label}
                  </p>
                  <p className="font-body text-white text-sm">{info.value}</p>
                </div>
              </div>
            ))}

            {/* Working hours */}
            <div className="glass-card p-5 mt-2">
              <h4 className="font-display font-600 text-white mb-4">ساعات العمل</h4>
              {[
                { day: "السبت – الخميس", time: "9 ص – 9 م"  },
                { day: "الجمعة",         time: "2 م – 8 م"  },
                { day: "الدعم الطارئ",   time: "24 / 7"     },
              ].map((row) => (
                <div key={row.day}
                     className="flex justify-between py-2 border-b border-white/5 last:border-0">
                  <span className="font-body text-sm text-steel-400">{row.day}</span>
                  <span className="font-mono text-sm text-white">{row.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div
            className={`lg:col-span-3 transition-all duration-700
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
            style={{ transitionDelay: "200ms" }}
          >
            {sent ? (
              <div className="glass-card p-10 text-center h-full flex flex-col
                              items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-navy-500/20 border border-navy-400/30
                                flex items-center justify-center">
                  <Icon name="check" size={32} className="text-navy-400" strokeWidth={2} />
                </div>
                <h3 className="font-display text-2xl font-600 text-white">
                  تم إرسال طلبك بنجاح!
                </h3>
                <p className="font-body text-steel-400 text-sm max-w-xs">
                  سيتواصل معك فريقنا خلال 24 ساعة لتقديم عرض السعر المناسب.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name:"", phone:"", email:"", service:"", message:"" }); }}
                  className="btn-outline text-sm mt-2"
                >
                  إرسال طلب جديد
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card p-7 flex flex-col gap-4"
              >
                {/* Row 1 */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] text-steel-400 uppercase tracking-wider">
                      الاسم *
                    </label>
                    <input
                      name="name" value={form.name} onChange={handleChange} required
                      placeholder="محمد أحمد"
                      className="bg-white/3 border border-white/10 rounded-lg px-4 py-3
                                 font-body text-sm text-white placeholder:text-steel-600
                                 outline-none transition-all duration-300
                                 focus:border-navy-400/60 focus:bg-navy-500/5"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] text-steel-400 uppercase tracking-wider">
                      رقم الهاتف *
                    </label>
                    <input
                      name="phone" value={form.phone} onChange={handleChange} required
                      placeholder="01000000000"
                      className="bg-white/3 border border-white/10 rounded-lg px-4 py-3
                                 font-body text-sm text-white placeholder:text-steel-600
                                 outline-none transition-all duration-300
                                 focus:border-navy-400/60 focus:bg-navy-500/5"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] text-steel-400 uppercase tracking-wider">
                    البريد الإلكتروني
                  </label>
                  <input
                    name="email" value={form.email} onChange={handleChange}
                    type="email" placeholder="email@example.com"
                    className="bg-white/3 border border-white/10 rounded-lg px-4 py-3
                               font-body text-sm text-white placeholder:text-steel-600
                               outline-none transition-all duration-300
                               focus:border-navy-400/60 focus:bg-navy-500/5"
                  />
                </div>

                {/* Service select */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] text-steel-400 uppercase tracking-wider">
                    الخدمة المطلوبة
                  </label>
                  <select
                    name="service" value={form.service} onChange={handleChange}
                    className="bg-white/3 border border-white/10 rounded-lg px-4 py-3
                               font-body text-sm text-white
                               outline-none transition-all duration-300
                               focus:border-navy-400/60 focus:bg-navy-500/5
                               appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-navy-950">اختر الخدمة...</option>
                    <option value="villa" className="bg-navy-950">باقة الحماية المتكاملة للفيلا</option>
                    <option value="apt"   className="bg-navy-950">نظام المراقبة الذكي للشقق</option>
                    <option value="bio"   className="bg-navy-950">قفل الباب البيومتري الذكي</option>
                    <option value="alarm" className="bg-navy-950">جهاز إنذار الحريق والدخان</option>
                    <option value="office"className="bg-navy-950">نظام التحكم في الدخول للمكاتب</option>
                    <option value="other" className="bg-navy-950">خدمة أخرى</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] text-steel-400 uppercase tracking-wider">
                    تفاصيل إضافية
                  </label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange}
                    rows={4} placeholder="اكتب تفاصيل مشروعك أو استفسارك هنا..."
                    className="bg-white/3 border border-white/10 rounded-lg px-4 py-3
                               font-body text-sm text-white placeholder:text-steel-600
                               outline-none transition-all duration-300 resize-none
                               focus:border-navy-400/60 focus:bg-navy-500/5"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary justify-center mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white
                                       rounded-full animate-spin" />
                      جاري الإرسال...
                    </>
                  ) : (
                    <>
                      أرسل طلبك الآن
                      <Icon name="send" size={15} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
