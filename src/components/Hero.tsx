import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";

function useCountUp(target: number, duration = 2000, startOnView = false, inView = true) {
  const [value, setValue] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!inView || !startOnView || hasRun.current) return;
    hasRun.current = true;

    let start: number | null = null;
    let raf: number;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // ease-out cubic for a smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, startOnView, target, duration]);

  return value;
}

const codeLines = [
  'const future = await lisDev.build({',
  '  websites: true,',
  '  mobileApps: true,',
  '  webApps: true,',
  '  ai: "cutting-edge",',
  '  quality: "exceptional"',
  '});',
];

function useTypingEffect(lines: string[], speed = 35, lineDelay = 300) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!started || currentLine >= lines.length) return;

    if (currentChar < lines[currentLine].length) {
      const timer = setTimeout(() => {
        setDisplayedLines((prev) => {
          const updated = [...prev];
          updated[currentLine] = lines[currentLine].slice(0, currentChar + 1);
          return updated;
        });
        setCurrentChar((c) => c + 1);
      }, speed);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
        setDisplayedLines((prev) => [...prev, ""]);
      }, lineDelay);
      return () => clearTimeout(timer);
    }
  }, [started, currentLine, currentChar, lines, speed, lineDelay]);

  return { displayedLines, isDone: currentLine >= lines.length };
}

const easeOut = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.7, ease: easeOut as unknown as [number, number, number, number] },
  }),
};

function StatsStrip() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  const projects = useCountUp(50, 2000, true, inView);
  const satisfaction = useCountUp(98, 2200, true, inView);
  const technologies = useCountUp(30, 1800, true, inView);

  const stats = [
    { value: projects, suffix: "+", label: t("hero.statProjects") },
    { value: satisfaction, suffix: "%", label: t("hero.statSatisfaction") },
    { value: technologies, suffix: "+", label: t("hero.statTechnologies") },
  ];

  return (
    <motion.div
      ref={ref}
      custom={4}
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="mt-10 xs:mt-12 sm:mt-16 flex justify-center lg:justify-start gap-5 xs:gap-6 sm:gap-10 border-t border-white/5 pt-5 xs:pt-6 sm:pt-8"
    >
      {stats.map((stat) => (
        <div key={stat.label} className="text-center lg:text-left">
          <div className="font-display text-lg xs:text-xl sm:text-2xl font-bold text-text-primary">
            {stat.value}{stat.suffix}
          </div>
          <div className="font-body text-[9px] xs:text-[10px] sm:text-xs text-text-dim uppercase tracking-wider mt-0.5 sm:mt-1">
            {stat.label}
          </div>
        </div>
      ))}
    </motion.div>
  );
}

export default function Hero() {
  const { t } = useTranslation();
  const { displayedLines, isDone } = useTypingEffect(codeLines);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Gradient orbs — hidden on watch, scaled on mobile */}
      <div className="absolute top-1/4 -left-32 w-[300px] xs:w-[400px] sm:w-[500px] h-[300px] xs:h-[400px] sm:h-[500px] rounded-full bg-cyan/5 blur-[80px] sm:blur-[120px] pointer-events-none hidden xs:block" />
      <div className="absolute bottom-1/4 -right-32 w-[250px] xs:w-[300px] sm:w-[400px] h-[250px] xs:h-[300px] sm:h-[400px] rounded-full bg-purple/5 blur-[80px] sm:blur-[120px] pointer-events-none hidden xs:block" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-3 xs:px-4 sm:px-6 lg:px-8 py-20 xs:py-24 sm:py-32 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-20 items-center">
          {/* Left — Text content */}
          <div>
            

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-display text-[1.75rem] leading-[1.1] xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold sm:leading-[0.95] tracking-tight"
            >
              {t("hero.title1")}{" "}
              <span className="text-gradient">{t("hero.title2")}</span>
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-4 xs:mt-5 sm:mt-7 max-w-lg text-sm xs:text-base sm:text-lg text-text-muted leading-relaxed font-body"
            >
              {t("hero.description")}
            </motion.p>

            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-6 xs:mt-8 sm:mt-10 flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4"
            >
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-5 xs:px-6 sm:px-7 py-2.5 xs:py-3 sm:py-3.5 font-body text-xs xs:text-sm font-semibold text-dark transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] hover:scale-[1.02] active:scale-[0.98]"
              >
                {t("hero.ctaPrimary")}
                <svg
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-transparent px-5 xs:px-6 sm:px-7 py-2.5 xs:py-3 sm:py-3.5 font-body text-xs xs:text-sm font-semibold text-text-primary transition-all duration-300 hover:border-cyan/40 hover:bg-cyan/5"
              >
                {t("hero.ctaSecondary")}
              </a>
            </motion.div>

            {/* Stats strip */}
            <StatsStrip />
          </div>

          {/* Right — Orbital + Code (desktop only) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Orbital system */}
            <div className="orbital-container relative w-[400px] h-[400px] flex items-center justify-center">
              {/* Ring 1 */}
              <div className="orbital-ring orbital-ring-1 absolute inset-0 m-auto flex items-center justify-center">
                <div className="orbital-dot absolute -top-[3px] left-1/2 -translate-x-1/2" />
                <div className="orbital-dot absolute -bottom-[3px] left-1/2 -translate-x-1/2" />
              </div>
              {/* Ring 2 */}
              <div className="orbital-ring orbital-ring-2 absolute inset-0 m-auto flex items-center justify-center">
                <div className="orbital-dot absolute top-1/2 -right-[3px] -translate-y-1/2" />
              </div>
              {/* Ring 3 */}
              <div className="orbital-ring orbital-ring-3 absolute inset-0 m-auto flex items-center justify-center">
                <div className="orbital-dot orbital-dot-purple absolute -top-[3px] left-1/2 -translate-x-1/2" />
              </div>
              {/* Core */}
              <div className="orbital-core" />
            </div>

            {/* Code card overlay */}
            <div className="absolute bottom-4 -left-4 w-[320px] rounded-xl border border-white/10 bg-dark-card/90 backdrop-blur-md p-5 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                <span className="ml-2 font-mono text-[10px] text-text-dim">
                  main.ts
                </span>
              </div>
              <pre className="font-mono text-xs leading-relaxed">
                {displayedLines.map((line, i) => (
                  <div key={i} className="flex">
                    <span className="w-6 text-right pr-3 text-text-dim/40 select-none">
                      {i + 1}
                    </span>
                    <span>
                      {colorize(line)}
                      {i === displayedLines.length - 1 && !isDone && (
                        <span className="typing-cursor" />
                      )}
                    </span>
                  </div>
                ))}
              </pre>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — hidden on watch/small phones */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] text-text-dim tracking-widest uppercase">
          {t("hero.scroll")}
        </span>
        <div className="scroll-indicator" />
      </motion.div>
    </section>
  );
}

function colorize(text: string) {
  return text.split(/(\b(?:const|await|true)\b|"[^"]*")/g).map((part, i) => {
    if (/^(const|await)$/.test(part))
      return (
        <span key={i} className="text-purple">
          {part}
        </span>
      );
    if (part === "true")
      return (
        <span key={i} className="text-cyan">
          {part}
        </span>
      );
    if (/^".*"$/.test(part))
      return (
        <span key={i} className="text-green-400">
          {part}
        </span>
      );
    return <span key={i} className="text-text-muted">{part}</span>;
  });
}
