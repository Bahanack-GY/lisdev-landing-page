import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

interface TechTag {
  name: string;
  icon: string;
  color: string;
}

interface Project {
  key: string;
  title: string;
  tags: TechTag[];
  image: string;
  accent: string;
}

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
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

  const features = t(`projects.${project.key}.modal.features`, {
    returnObjects: true,
  }) as string[];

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
        className="relative w-full max-w-4xl rounded-2xl border border-white/5 bg-dark-card overflow-hidden my-auto"
      >
        {/* Hero image */}
        <div className="relative h-48 xs:h-56 sm:h-72 lg:h-80 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top"
          />
          {/* Gradient fade */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to top, var(--color-dark-card) 0%, rgba(12, 20, 37, 0.4) 50%, transparent 100%)`,
            }}
          />
          {/* Accent glow */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              background: `radial-gradient(ellipse at 50% 100%, ${project.accent}20, transparent 70%)`,
            }}
          />
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label={t("projects.closeLabel")}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-dark/60 backdrop-blur-md border border-white/10 text-text-muted hover:text-text-primary hover:border-white/20 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* Content */}
        <div className="p-5 xs:p-6 sm:p-8 lg:p-10">
          {/* Category + Role */}
          <div className="flex flex-wrap items-center gap-3 mb-3 sm:mb-4">
            <span
              className="font-mono text-[10px] xs:text-[11px] sm:text-xs uppercase tracking-wider"
              style={{ color: project.accent }}
            >
              {t(`projects.${project.key}.category`)}
            </span>
            <span className="h-3.5 w-px bg-white/15" />
            <span className="font-mono text-[10px] xs:text-[11px] sm:text-xs text-text-dim uppercase tracking-wider">
              {t(`projects.${project.key}.modal.role`)}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-display text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-extrabold text-text-primary mb-4 sm:mb-5">
            {project.title}
          </h3>

          {/* Full description */}
          <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed mb-8 sm:mb-10 max-w-3xl">
            {t(`projects.${project.key}.modal.fullDescription`)}
          </p>

          {/* Key features */}
          <div className="mb-8 sm:mb-10">
            <h4 className="font-display text-sm sm:text-base font-bold text-text-primary mb-4 sm:mb-5 flex items-center gap-2">
              <span
                className="h-px flex-1 max-w-[24px]"
                style={{ background: project.accent }}
              />
              {t("projects.featuresLabel")}
            </h4>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 sm:gap-y-3">
              {Array.isArray(features) &&
                features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{
                        background: project.accent,
                        boxShadow: `0 0 6px ${project.accent}`,
                      }}
                    />
                    <span className="font-body text-xs sm:text-sm text-text-muted leading-relaxed">
                      {feature}
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* Tech stack */}
          <div>
            <h4 className="font-display text-sm sm:text-base font-bold text-text-primary mb-4 sm:mb-5 flex items-center gap-2">
              <span
                className="h-px flex-1 max-w-[24px]"
                style={{ background: project.accent }}
              />
              {t("projects.techLabel")}
            </h4>
            <div className="flex flex-wrap gap-3">
              {project.tags.map((tag) => (
                <div
                  key={tag.name}
                  className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3.5 py-2 sm:px-4 sm:py-2.5"
                >
                  <img
                    src={`https://cdn.simpleicons.org/${tag.icon}/${tag.color}`}
                    alt={tag.name}
                    width={16}
                    height={16}
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    loading="lazy"
                  />
                  <span className="font-mono text-[11px] sm:text-xs text-text-primary">
                    {tag.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
