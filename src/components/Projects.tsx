import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import ProjectModal from "./ProjectModal";

import carWashImg from "../assets/Projects/Car wash management system -  react - nestjs- ai.png";
import myLisImg from "../assets/Projects/MyLiS - Company management system - Next Js - Puter.js - nest js.png";
import myChurchImg from "../assets/Projects/MyChurch - Faith app - Flutter - nest js.jpeg";
import lisAppImg from "../assets/Projects/Lis APP - Ionic 5 - spring boot.jpeg";

interface TechTag {
  name: string;
  icon: string;
  color: string;
}

const projects = [
  {
    key: "carWash",
    title: "LIS Car Wash",
    tags: [
      { name: "React", icon: "react", color: "61DAFB" },
      { name: "NestJS", icon: "nestjs", color: "E0234E" },
      { name: "OpenAI", icon: "openai", color: "FFFFFF" },
    ] as TechTag[],
    image: carWashImg,
    accent: "#00d4ff",
    grid: "md:col-span-2 lg:col-span-2",
  },
  {
    key: "myChurch",
    title: "MyChurch",
    tags: [
      { name: "Flutter", icon: "flutter", color: "02569B" },
      { name: "NestJS", icon: "nestjs", color: "E0234E" },
    ] as TechTag[],
    image: myChurchImg,
    accent: "#34d399",
    grid: "lg:row-span-2",
  },
  {
    key: "myLis",
    title: "MyLiS",
    tags: [
      { name: "Next.js", icon: "nextdotjs", color: "FFFFFF" },
      { name: "Puter.js", icon: "javascript", color: "F7DF1E" },
      { name: "NestJS", icon: "nestjs", color: "E0234E" },
    ] as TechTag[],
    image: myLisImg,
    accent: "#7c3aed",
    grid: "",
  },
  {
    key: "lisApp",
    title: "LIS App",
    tags: [
      { name: "Ionic", icon: "ionic", color: "3880FF" },
      { name: "Spring Boot", icon: "springboot", color: "6DB33F" },
    ] as TechTag[],
    image: lisAppImg,
    accent: "#06b6d4",
    grid: "",
  },
];

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: (typeof projects)[0];
  index: number;
  onClick: () => void;
}) {
  const { t } = useTranslation();

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        delay: index * 0.12,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={onClick}
      className={`group relative rounded-xl sm:rounded-2xl overflow-hidden border border-white/5 bg-dark-card cursor-pointer min-h-[240px] sm:min-h-[280px] ${project.grid}`}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 opacity-20 group-hover:opacity-35 transition-opacity duration-700"
        style={{
          backgroundImage: `url(${project.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      />

      {/* Gradient overlay for readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(to top, var(--color-dark-card) 10%, rgba(12, 20, 37, 0.75) 50%, transparent 100%)`,
        }}
      />

      {/* Accent glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 30%, ${project.accent}12, transparent 70%)`,
        }}
      />

      {/* Glow border on hover */}
      <div
        className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          boxShadow: `inset 0 0 0 1px ${project.accent}30, 0 0 30px ${project.accent}10`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full p-5 sm:p-7">
        <div
          className="font-mono text-[10px] xs:text-[11px] uppercase tracking-wider mb-1.5 sm:mb-2"
          style={{ color: project.accent }}
        >
          {t(`projects.${project.key}.category`)}
        </div>
        <h3 className="font-display text-base xs:text-lg sm:text-xl lg:text-2xl font-bold text-text-primary mb-2 sm:mb-3">
          {project.title}
        </h3>
        <p className="font-body text-xs xs:text-sm text-text-muted leading-relaxed mb-3 sm:mb-4">
          {t(`projects.${project.key}.description`)}
        </p>

        {/* Tech icons */}
        <div className="flex items-center gap-2">
          {project.tags.map((tag) => (
            <div
              key={tag.name}
              className="group/icon relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg  hover:bg-white/10 transition-all duration-300"
            >
              <img
                src={`https://cdn.simpleicons.org/${tag.icon}/${tag.color}`}
                alt={tag.name}
                width={16}
                height={16}
                className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                loading="lazy"
              />
              {/* Tooltip */}
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-dark-surface border border-white/10 font-mono text-[9px] sm:text-[10px] text-text-primary whitespace-nowrap opacity-0 group-hover/icon:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                {tag.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Arrow on hover */}
      <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/5 backdrop-blur-sm border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
        <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white/80" />
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const selectedProject = selectedKey
    ? projects.find((p) => p.key === selectedKey) ?? null
    : null;

  return (
    <section id="projects" className="relative py-16 xs:py-20 sm:py-32 lg:py-40">
      {/* Section glow effects */}
      <div className="absolute top-1/4 left-1/4 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] rounded-full bg-cyan/5 blur-[80px] sm:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/5 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] rounded-full bg-purple/5 blur-[60px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[200px] sm:h-[400px] rounded-full bg-cyan/3 blur-[100px] sm:blur-[180px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-3 xs:px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={ref} className="max-w-2xl mb-10 xs:mb-12 sm:mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-mono text-[10px] xs:text-xs text-cyan tracking-widest uppercase"
          >
            {t("projects.label")}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3 sm:mt-4 tracking-tight"
          >
            {t("projects.title1")}{" "}
            <span className="text-gradient-cyan">{t("projects.title2")}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-3 sm:mt-5 text-text-muted text-sm xs:text-base sm:text-lg leading-relaxed"
          >
            {t("projects.description")}
          </motion.p>
        </div>

        {/* Bento grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.key}
              project={project}
              index={i}
              onClick={() => setSelectedKey(project.key)}
            />
          ))}
        </div>
      </div>

      {/* Project detail modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedKey(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
