import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MapPin, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="relative py-16 xs:py-20 sm:py-32 lg:py-40">
      {/* Background glow — hidden on watch */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[800px] h-[200px] sm:h-[400px] rounded-full bg-cyan/3 blur-[100px] sm:blur-[150px] pointer-events-none hidden xs:block" />

      <div className="relative mx-auto max-w-7xl px-3 xs:px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="relative rounded-xl sm:rounded-3xl border border-white/5 bg-gradient-to-br from-dark-card to-dark-surface overflow-hidden"
        >
          {/* Decorative grid — hidden on small screens */}
          <div className="absolute inset-0 opacity-30 hidden sm:block">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Corner accents — hidden on small screens */}
          <div className="absolute top-0 left-0 w-24 h-24 hidden sm:block">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-cyan/40 to-transparent" />
            <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-cyan/40 to-transparent" />
          </div>
          <div className="absolute bottom-0 right-0 w-24 h-24 hidden sm:block">
            <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-l from-cyan/40 to-transparent" />
            <div className="absolute bottom-0 right-0 h-full w-px bg-gradient-to-t from-cyan/40 to-transparent" />
          </div>

          <div className="relative px-4 py-10 xs:px-6 xs:py-12 sm:px-16 sm:py-24 lg:px-24 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
              {/* Left — CTA text */}
              <div>
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5 }}
                  className="font-mono text-[10px] xs:text-xs text-cyan tracking-widest uppercase"
                >
                  {t("contact.label")}
                </motion.span>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 sm:mt-4 tracking-tight leading-tight"
                >
                  {t("contact.title1")}{" "}
                  <span className="text-gradient">{t("contact.title2")}</span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="mt-3 sm:mt-5 text-text-muted text-sm xs:text-base sm:text-lg leading-relaxed max-w-md"
                >
                  {t("contact.description")}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="mt-6 sm:mt-10 flex flex-col gap-3 sm:gap-4"
                >
                  <a
                    href="mailto:hello@lisdev.com"
                    className="group flex items-center gap-2.5 sm:gap-3 text-text-muted hover:text-text-primary transition-colors duration-300"
                  >
                    <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-cyan/10 border border-cyan/10 group-hover:border-cyan/30 transition-colors duration-300 shrink-0">
                      <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-cyan" />
                    </div>
                    <span className="font-body text-xs sm:text-sm truncate">hello@lisdev.com</span>
                  </a>
                  <div className="flex items-center gap-2.5 sm:gap-3 text-text-muted">
                    <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-cyan/10 border border-cyan/10 shrink-0">
                      <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-cyan" />
                    </div>
                    <span className="font-body text-xs sm:text-sm">
                      {t("contact.location")}
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Right — Contact form */}
              <motion.form
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.7 }}
                onSubmit={(e) => e.preventDefault()}
                className="space-y-3 sm:space-y-5"
              >
                <div className="grid xs:grid-cols-2 gap-3 sm:gap-5">
                  <div>
                    <label className="block font-body text-[10px] xs:text-xs font-medium text-text-dim uppercase tracking-wider mb-1.5 sm:mb-2">
                      {t("contact.formName")}
                    </label>
                    <input
                      type="text"
                      placeholder={t("contact.formNamePlaceholder")}
                      className="w-full rounded-lg sm:rounded-xl border border-white/10 bg-white/5 px-3 sm:px-4 py-2.5 sm:py-3 font-body text-xs sm:text-sm text-text-primary placeholder:text-text-dim/50 focus:outline-none focus:border-cyan/40 focus:bg-white/[0.07] transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-[10px] xs:text-xs font-medium text-text-dim uppercase tracking-wider mb-1.5 sm:mb-2">
                      {t("contact.formEmail")}
                    </label>
                    <input
                      type="email"
                      placeholder={t("contact.formEmailPlaceholder")}
                      className="w-full rounded-lg sm:rounded-xl border border-white/10 bg-white/5 px-3 sm:px-4 py-2.5 sm:py-3 font-body text-xs sm:text-sm text-text-primary placeholder:text-text-dim/50 focus:outline-none focus:border-cyan/40 focus:bg-white/[0.07] transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-body text-[10px] xs:text-xs font-medium text-text-dim uppercase tracking-wider mb-1.5 sm:mb-2">
                    {t("contact.formDetails")}
                  </label>
                  <textarea
                    rows={3}
                    placeholder={t("contact.formDetailsPlaceholder")}
                    className="w-full rounded-lg sm:rounded-xl border border-white/10 bg-white/5 px-3 sm:px-4 py-2.5 sm:py-3 font-body text-xs sm:text-sm text-text-primary placeholder:text-text-dim/50 focus:outline-none focus:border-cyan/40 focus:bg-white/[0.07] transition-all duration-300 resize-none sm:rows-4"
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-2 rounded-lg sm:rounded-xl bg-cyan px-5 sm:px-6 py-2.5 sm:py-3.5 font-body text-xs sm:text-sm font-semibold text-dark transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,255,0.25)] hover:scale-[1.01] active:scale-[0.99]"
                >
                  {t("contact.formSubmit")}
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </motion.form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
