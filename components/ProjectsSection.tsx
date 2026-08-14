"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  projects,
  PROJECT_CATEGORIES,
  type Project,
  type ProjectCategoryFilter,
} from "@/data/projects";
import ProjectModal from "./ProjectModal";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" as const },
  }),
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.article
      layout
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group cursor-pointer glass rounded-2xl overflow-hidden hover:bg-card-hover transition-colors"
    >
      <div
        className={`h-40 sm:h-48 relative overflow-hidden ${
          project.coverImage ? "bg-card" : `bg-gradient-to-br ${project.coverGradient}`
        }`}
      >
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        ) : null}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <div className="absolute top-4 left-4">
          <span className="px-2 py-1 text-xs rounded-full glass text-muted">
            {project.category}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="p-2 rounded-full bg-accent text-accent-foreground">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="font-serif text-lg sm:text-xl font-semibold mb-1 group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="text-xs text-muted italic mb-3">{project.titleEn}</p>
        <p className="text-sm text-muted leading-relaxed line-clamp-2 mb-4">
          {project.summary}
        </p>
        <p className="text-xs text-accent">{project.role}</p>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryFilter>("全部");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeCategory === "全部"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-padding py-24 sm:py-32">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <p className="text-sm text-accent font-medium tracking-widest uppercase mb-3">
            Portfolio
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold">
            精选作品
          </h2>
          <p className="text-muted mt-4 max-w-xl">
            从纪录影像到数字人文，从社会传播到参数化建模——
            七个项目，七种叙事方式。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap gap-2 sm:gap-3 mb-10 sm:mb-14"
        >
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                activeCategory === category
                  ? "bg-accent text-accent-foreground font-medium"
                  : "glass text-muted hover:text-foreground hover:bg-card-hover"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <p className="text-center text-muted py-16">该分类暂无作品</p>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
