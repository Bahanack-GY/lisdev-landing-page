import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import Logo from "../assets/Logo.png";

function FlagFR({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 21 14" className={className} aria-hidden="true">
      <rect width="7" height="14" fill="#002395" rx="1" />
      <rect x="7" width="7" height="14" fill="#fff" />
      <rect x="14" width="7" height="14" fill="#ED2939" rx="1" />
    </svg>
  );
}

function FlagEN({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 21 14" className={className} aria-hidden="true">
      <rect width="21" height="14" fill="#012169" rx="1" />
      <path d="M0 0L21 14M21 0L0 14" stroke="#fff" strokeWidth="2.5" />
      <path d="M0 0L21 14M21 0L0 14" stroke="#C8102E" strokeWidth="1.5" />
      <path d="M10.5 0v14M0 7h21" stroke="#fff" strokeWidth="4" />
      <path d="M10.5 0v14M0 7h21" stroke="#C8102E" strokeWidth="2.5" />
    </svg>
  );
}

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t("nav.services"), href: "#services" },
    { label: t("nav.projects"), href: "#projects" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === "fr" ? "en" : "fr");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-dark/80 backdrop-blur-xl border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-3 xs:px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 xs:h-16 sm:h-20 items-center justify-between">
            {/* Logo */}
            <a href="#" className="group flex items-center gap-1.5 xs:gap-2 sm:gap-2.5 min-w-0">
              <img
                src={Logo}
                alt="LIS DEV"
                className="h-7 w-7 xs:h-8 xs:w-8 sm:h-9 sm:w-9 rounded-md sm:rounded-lg object-contain shrink-0"
              />
              <span className="font-display text-sm xs:text-base sm:text-lg font-bold tracking-tight text-text-primary truncate">
                LIS <span className="text-cyan">DEV</span>
              </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative font-body text-sm font-medium text-text-muted hover:text-text-primary transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-cyan group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* Right side: lang toggle + CTA (desktop) */}
            <div className="hidden md:flex items-center gap-4">
              {/* Language toggle */}
              <button
                onClick={toggleLang}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 hover:border-cyan/30 hover:bg-cyan/5 transition-all duration-300"
                aria-label={
                  i18n.language === "fr"
                    ? "Switch to English"
                    : "Passer en Français"
                }
              >
                {i18n.language === "fr" ? (
                  <FlagFR className="w-5 h-3.5" />
                ) : (
                  <FlagEN className="w-5 h-3.5" />
                )}
                <span className="font-mono text-[11px] text-text-muted uppercase">
                  {i18n.language === "fr" ? "FR" : "EN"}
                </span>
              </button>

              {/* CTA */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/5 px-5 py-2 font-body text-sm font-medium text-cyan hover:bg-cyan/10 hover:border-cyan/50 transition-all duration-300"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
                </span>
                {t("nav.cta")}
              </a>
            </div>

            {/* Mobile: lang toggle + hamburger */}
            <div className="flex md:hidden items-center gap-1.5 xs:gap-2 sm:gap-3">
              <button
                onClick={toggleLang}
                className="flex items-center gap-1 xs:gap-1.5 rounded-full border border-white/10 bg-white/5 px-2 xs:px-2.5 py-1 xs:py-1.5 hover:border-cyan/30 transition-all duration-300"
                aria-label={
                  i18n.language === "fr"
                    ? "Switch to English"
                    : "Passer en Français"
                }
              >
                {i18n.language === "fr" ? (
                  <FlagFR className="w-3.5 xs:w-4 h-2.5 xs:h-3" />
                ) : (
                  <FlagEN className="w-3.5 xs:w-4 h-2.5 xs:h-3" />
                )}
                <span className="font-mono text-[9px] xs:text-[10px] text-text-muted uppercase">
                  {i18n.language === "fr" ? "FR" : "EN"}
                </span>
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="relative z-50 p-1.5 xs:p-2 text-text-primary"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-dark/95 backdrop-blur-2xl flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-6 xs:gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="font-display text-2xl xs:text-3xl font-bold text-text-primary hover:text-cyan transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="mt-2 xs:mt-4 rounded-full border border-cyan/40 bg-cyan/10 px-6 xs:px-8 py-2.5 xs:py-3 font-body text-base xs:text-lg font-medium text-cyan"
              >
                {t("nav.cta")}
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
