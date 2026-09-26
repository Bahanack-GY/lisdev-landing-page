import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import ServiceModal from "./ServiceModal";

const serviceKeys = [
  {
    key: "web",
    accent: "from-cyan to-blue-500",
    accentColor: "rgba(0, 212, 255, 0.12)",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80",
  },
  {
    key: "mobile",
    accent: "from-purple to-pink-500",
    accentColor: "rgba(124, 58, 237, 0.12)",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
  },
  {
    key: "webapp",
    accent: "from-emerald-400 to-cyan",
    accentColor: "rgba(52, 211, 153, 0.12)",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  },
  {
    key: "ai",
    accent: "from-orange-400 to-rose-500",
    accentColor: "rgba(251, 146, 60, 0.12)",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80",
  },
];

function ServiceCard({
  service,
  index,
  onClick,
}: {
  service: (typeof serviceKeys)[0];
  index: number;
  onClick: () => void;
}) {
  const { t } = useTranslation();
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform =
      "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        delay: index * 0.12,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        className="card-glow glow-border group relative overflow-hidden rounded-xl sm:rounded-2xl bg-dark-card p-5 xs:p-6 sm:p-8 transition-[transform] duration-300 ease-out cursor-pointer h-full"
      >
        {/* Faded background image */}
        <div
          className="absolute inset-0 opacity-[0.12] group-hover:opacity-[0.2] transition-opacity duration-700 pointer-events-none"
          style={{
            backgroundImage: `url(${service.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Dark gradient overlay for text readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(to top, var(--color-dark-card) 10%, transparent 60%), linear-gradient(135deg, var(--color-dark-card) 0%, transparent 50%)`,
          }}
        />

        {/* Content */}
        <div className="relative z-10">
          <h3 className="font-display text-base xs:text-lg sm:text-xl font-bold text-text-primary mb-2 sm:mb-3">
            {t(`services.${service.key}.title`)}
          </h3>

          <p className="font-body text-xs xs:text-sm leading-relaxed text-text-muted">
            {t(`services.${service.key}.description`)}
          </p>

          {/* Hover arrow */}
          <div className="mt-4 sm:mt-6 flex items-center gap-2 text-text-dim group-hover:text-cyan transition-colors duration-300">
            <span className="font-body text-[11px] xs:text-xs font-medium">
              {t("services.learnMore")}
            </span>
            <svg
              className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const selectedService = selectedKey
    ? serviceKeys.find((s) => s.key === selectedKey) ?? null
    : null;

  return (
    <section id="services" className="relative py-16 xs:py-20 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-3 xs:px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={ref} className="max-w-2xl mb-10 xs:mb-12 sm:mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-mono text-[10px] xs:text-xs text-cyan tracking-widest uppercase"
          >
            {t("services.label")}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 sm:mt-4 tracking-tight"
          >
            {t("services.title1")}{" "}
            <span className="text-gradient-cyan">{t("services.title2")}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-3 sm:mt-5 text-text-muted text-sm xs:text-base sm:text-lg leading-relaxed"
          >
            {t("services.description")}
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-5">
          {serviceKeys.map((service, i) => (
            <ServiceCard
              key={service.key}
              service={service}
              index={i}
              onClick={() => setSelectedKey(service.key)}
            />
          ))}
        </div>
      </div>

      {/* Service detail modal */}
      <AnimatePresence>
        {selectedService && (
          <ServiceModal
            service={selectedService}
            onClose={() => setSelectedKey(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
