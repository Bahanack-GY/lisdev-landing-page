import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

const techIcons: Record<string, { icon: string; color: string }> = {
  React: { icon: "react", color: "61DAFB" },
  "Next.js": { icon: "nextdotjs", color: "FFFFFF" },
  TypeScript: { icon: "typescript", color: "3178C6" },
  "Tailwind CSS": { icon: "tailwindcss", color: "06B6D4" },
  "Node.js": { icon: "nodedotjs", color: "5FA04E" },
  PostgreSQL: { icon: "postgresql", color: "4169E1" },
  Flutter: { icon: "flutter", color: "02569B" },
  Ionic: { icon: "ionic", color: "3880FF" },
  "React Native": { icon: "react", color: "61DAFB" },
  Firebase: { icon: "firebase", color: "DD2C00" },
  Swift: { icon: "swift", color: "F05138" },
  Kotlin: { icon: "kotlin", color: "7F52FF" },
  NestJS: { icon: "nestjs", color: "E0234E" },
  "Spring Boot": { icon: "springboot", color: "6DB33F" },
  Redis: { icon: "redis", color: "FF4438" },
  Docker: { icon: "docker", color: "2496ED" },
  Python: { icon: "python", color: "3776AB" },
  TensorFlow: { icon: "tensorflow", color: "FF6F00" },
  OpenAI: { icon: "openai", color: "FFFFFF" },
  LangChain: { icon: "langchain", color: "1C3C3C" },
  FastAPI: { icon: "fastapi", color: "009688" },
  Pinecone: { icon: "pinecone", color: "FFFFFF" },
};

interface ServiceInfo {
  key: string;
  accent: string;
  accentColor: string;
  image: string;
}

export default function ServiceModal({
  service,
  onClose,
}: {
  service: ServiceInfo;
  onClose: () => void;
}) {
  const { t } = useTranslation();

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const approach = t(`services.${service.key}.modal.approach`, {
    returnObjects: true,
  }) as string[];

  const technologies = t(`services.${service.key}.modal.technologies`, {
    returnObjects: true,
  }) as string[];

  // Derive a solid accent color from the gradient class
  const accentHex =
    service.key === "web"
      ? "#00d4ff"
      : service.key === "mobile"
        ? "#7c3aed"
        : service.key === "webapp"
          ? "#34d399"
          : "#fb923c";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-dark/90 backdrop-blur-xl py-8 px-3 xs:px-4 sm:px-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-3xl rounded-2xl border border-white/5 bg-dark-card overflow-hidden my-auto"
      >
        {/* Hero banner with background image */}
        <div className="relative h-40 xs:h-48 sm:h-56 overflow-hidden">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url(${service.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to top, var(--color-dark-card) 0%, rgba(12, 20, 37, 0.5) 50%, transparent 100%)`,
            }}
          />
          {/* Accent glow */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              background: `radial-gradient(ellipse at 50% 100%, ${accentHex}20, transparent 70%)`,
            }}
          />
          {/* Title overlaid on banner */}
          <div className="absolute bottom-0 left-0 right-0 p-5 xs:p-6 sm:p-8">
            <h3 className="font-display text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-extrabold text-text-primary">
              {t(`services.${service.key}.title`)}
            </h3>
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label={t("services.closeLabel")}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-dark/60 backdrop-blur-md border border-white/10 text-text-muted hover:text-text-primary hover:border-white/20 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* Content */}
        <div className="p-5 xs:p-6 sm:p-8 lg:p-10">
          {/* Full description */}
          <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed mb-8 sm:mb-10 max-w-2xl">
            {t(`services.${service.key}.modal.fullDescription`)}
          </p>

          {/* Approach */}
          <div className="mb-8 sm:mb-10">
            <h4 className="font-display text-sm sm:text-base font-bold text-text-primary mb-4 sm:mb-5 flex items-center gap-2">
              <span
                className="h-px flex-1 max-w-[24px]"
                style={{ background: accentHex }}
              />
              {t("services.approachLabel")}
            </h4>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 sm:gap-y-3">
              {Array.isArray(approach) &&
                approach.map((step, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[9px] font-bold"
                      style={{
                        background: `${accentHex}15`,
                        color: accentHex,
                      }}
                    >
                      {i + 1}
                    </span>
                    <span className="font-body text-xs sm:text-sm text-text-muted leading-relaxed">
                      {step}
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* Technologies */}
          <div>
            <h4 className="font-display text-sm sm:text-base font-bold text-text-primary mb-4 sm:mb-5 flex items-center gap-2">
              <span
                className="h-px flex-1 max-w-[24px]"
                style={{ background: accentHex }}
              />
              {t("services.techLabel")}
            </h4>
            <div className="flex flex-wrap gap-3">
              {Array.isArray(technologies) &&
                technologies.map((tech) => {
                  const info = techIcons[tech];
                  return (
                    <div
                      key={tech}
                      className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-2 sm:px-4 sm:py-2.5"
                    >
                      {info && (
                        <img
                          src={`https://cdn.simpleicons.org/${info.icon}/${info.color}`}
                          alt={tech}
                          width={16}
                          height={16}
                          className="w-4 h-4 sm:w-5 sm:h-5"
                          loading="lazy"
                        />
                      )}
                      <span className="font-mono text-[11px] sm:text-xs text-text-primary">
                        {tech}
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
