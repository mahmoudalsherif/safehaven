// components/Navbar.jsx
import { useEffect, useState } from "react";
import Icon from "./Icons";

const NAV_LINKS = [
  { label: "الرئيسية", href: "#hero"     },
  { label: "خدماتنا",  href: "#services"  },
  { label: "المميزات", href: "#features"  },
  { label: "عن شركتنا",href: "#about"     },
  { label: "تواصل",    href: "#contact"   },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      dir="rtl"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled
          ? "py-3 bg-navy-950/95 backdrop-blur-md border-b border-white/5"
          : "py-5 bg-transparent"}`}
    >
      <div className="section-wrap flex items-center justify-between">

        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group" aria-label="SafeHaven">
          <div className="w-9 h-9 rounded-xl bg-navy-500 flex items-center justify-center
                          transition-all duration-300 group-hover:shadow-navy-glow group-hover:scale-105">
            <Icon name="shield" size={18} className="text-white" strokeWidth={2} />
          </div>
          <div>
            <span className="font-display text-lg font-700 text-white tracking-tight">
              Safe<span className="text-navy-400">Haven</span>
            </span>
            <p className="text-[9px] text-steel-400 font-mono tracking-widest -mt-0.5 leading-none">
              SECURITY SYSTEMS
            </p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="التنقل الرئيسي">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm text-steel-300 hover:text-white
                         transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 right-0 w-0 h-px bg-navy-400
                               transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden lg:inline-flex btn-primary text-sm">
            احصل على عرض سعر
            <Icon name="arrow" size={15} />
          </a>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden w-9 h-9 rounded-lg border border-white/10
                       flex items-center justify-center text-steel-300
                       hover:text-white hover:border-white/20 transition-all duration-200"
            aria-label="القائمة"
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={18} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-400
          ${menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav className="section-wrap py-4 flex flex-col gap-1 border-t border-white/5 mt-3"
             dir="rtl" aria-label="القائمة المحمولة">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-body text-sm text-steel-300 hover:text-white
                         hover:bg-white/5 px-4 py-3 rounded-lg
                         transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-white/5 mt-1">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-primary w-full justify-center text-sm"
            >
              احصل على عرض سعر
              <Icon name="arrow" size={15} />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
