import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";

const clients = [
  {
    name: "Nexus",
    color: "#00d4ff",
    mark: (
      <svg viewBox="0 0 28 28" className="w-6 h-6 sm:w-7 sm:h-7" fill="none">
        <rect
          x="2"
          y="2"
          width="15"
          height="15"
          rx="3"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect x="11" y="11" width="15" height="15" rx="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Vortex",
    color: "#7c3aed",
    mark: (
      <svg viewBox="0 0 28 28" className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor">
        <path d="M14 2a12 12 0 0112 12h-6a6 6 0 00-6-6V2z" />
        <circle cx="14" cy="14" r="3" />
      </svg>
    ),
  },
  {
    name: "DataFlow",
    color: "#34d399",
    mark: (
      <svg viewBox="0 0 28 28" className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor">
        <rect x="2" y="4" width="16" height="4" rx="2" />
        <rect x="6" y="12" width="20" height="4" rx="2" />
        <rect x="4" y="20" width="12" height="4" rx="2" />
      </svg>
    ),
  },
  {
    name: "SkyLab",
    color: "#f97316",
    mark: (
      <svg viewBox="0 0 28 28" className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor">
        <path d="M14 2l2 10 10 2-10 2-2 10-2-10L2 14l10-2z" />
      </svg>
    ),
  },
  {
    name: "Primetech",
    color: "#ec4899",
    mark: (
      <svg viewBox="0 0 28 28" className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor">
        <path d="M14 3L26 25H2z" />
      </svg>
    ),
  },
  {
    name: "Quantum",
    color: "#eab308",
    mark: (
      <svg
        viewBox="0 0 28 28"
        className="w-6 h-6 sm:w-7 sm:h-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="14" cy="14" r="11" />
        <ellipse
          cx="14"
          cy="14"
          rx="11"
          ry="4"
          transform="rotate(45 14 14)"
        />
        <circle cx="14" cy="14" r="2.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Synthetik",
    color: "#06b6d4",
    mark: (
      <svg
        viewBox="0 0 28 28"
        className="w-6 h-6 sm:w-7 sm:h-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      >
        <path d="M2 20Q9 4 14 14T26 8" />
      </svg>
    ),
  },
  {
    name: "CloudPeak",
    color: "#8b5cf6",
    mark: (
      <svg viewBox="0 0 28 28" className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor">
        <path d="M2 24L10 8l8 16" opacity="0.5" />
        <path d="M12 24L20 6l8 18" />
      </svg>
    ),
  },
];

function LogoItem({ client }: { client: (typeof clients)[0] }) {
  return (
    <div
      className="flex items-center gap-2.5 sm:gap-3 px-6 sm:px-8 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-default select-none shrink-0"
      style={{ color: client.color }}
    >
      {client.mark}
      <span className="font-display font-bold text-base sm:text-lg whitespace-nowrap">
        {client.name}
      </span>
    </div>
  );
}

export default function TrustedBy() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  // Quadruple for seamless loop on wide screens (animate -50%)
  const track = [...clients, ...clients, ...clients, ...clients];

  return (
    <section ref={ref} className="py-10 sm:py-14 overflow-hidden">
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center font-body text-[10px] xs:text-xs sm:text-sm text-text-dim uppercase tracking-[0.2em] mb-6 sm:mb-10"
      >
        {t("trustedBy.title")}
      </motion.p>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none" />

        {/* Scrolling track */}
        <div className="logo-scroll-track">
          {track.map((client, i) => (
            <LogoItem key={`${client.name}-${i}`} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
}
