// components/Footer.jsx
import Icon from "./Icons";

export default function Footer() {
  const safeLink = "/"; // رابط آمن بدل #

  return (
    <footer dir="rtl" className="border-t border-white/5 py-12">
      <div className="section-wrap">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-navy-500 flex items-center justify-center">
                <Icon name="shield" size={16} className="text-white" strokeWidth={2} />
              </div>
              <span className="font-display text-lg font-700 text-white">
                Safe<span className="text-navy-400">Haven</span>
              </span>
            </div>
            <p className="font-body text-sm text-steel-400 leading-relaxed max-w-[220px]">
              حماية ذكية لكل ما تُحب — أنظمة أمان متكاملة للمنازل والشركات.
            </p>
          </div>

          {/* Links */}
          {[
            {
              title: "الخدمات",
              links: ["مراقبة ذكية", "قفل بيومتري", "إنذار حريق", "تحكم بالدخول"],
            },
            {
              title: "الشركة",
              links: ["من نحن", "مشاريعنا", "شهاداتنا", "المدونة"],
            },
            {
              title: "الدعم",
              links: ["تواصل معنا", "الأسئلة الشائعة", "سياسة الخصوصية", "الضمان"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-600 text-white text-sm mb-4">
                {col.title}
              </h4>

              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href={safeLink}
                      className="font-body text-sm text-steel-400 hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="font-body text-xs text-steel-500">
            © {new Date().getFullYear()} SafeHaven. جميع الحقوق محفوظة.
          </p>

          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="font-mono text-[10px] text-green-400">
              الأنظمة تعمل بشكل طبيعي
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}