"use client";

import { useEffect, useCallback, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Calendar,
  User,
  BarChart3,
  Link as LinkIcon,
} from "lucide-react";
import type { Project, TimelineItem, TimelineImage } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const linkIcons: Record<string, string> = {
  video: "🎬",
  article: "📄",
  web: "🌐",
  paper: "📚",
  external: "🔗",
};

function normalizeTimelineImage(image: string | TimelineImage): TimelineImage {
  return typeof image === "string" ? { src: image, fit: "cover" } : image;
}

function TimelineImageSlot({
  src,
  alt,
  fit = "cover",
  width = 471,
  height = 1024,
}: TimelineImage & { alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="aspect-[4/3] rounded-xl border-2 border-dashed border-glass-border bg-card/40 flex flex-col items-center justify-center gap-2 p-4">
        <span className="text-xs text-muted text-center">待上传配图</span>
        <span className="text-[10px] text-muted/60 text-center break-all">
          {src.split("/").pop()}
        </span>
      </div>
    );
  }

  if (fit === "contain") {
    return (
      <div className="relative rounded-xl overflow-hidden bg-card/40 border border-glass-border">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={`w-full h-auto transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          sizes="(max-width: 768px) 100vw, 320px"
        />
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs text-muted">加载中…</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-card/40">
      {!loaded && (
        <div className="absolute inset-0 border-2 border-dashed border-glass-border flex items-center justify-center">
          <span className="text-xs text-muted">加载中…</span>
        </div>
      )}
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        sizes="(max-width: 768px) 100vw, 320px"
      />
    </div>
  );
}

function TimelineImages({ item }: { item: TimelineItem }) {
  if (!item.images?.length) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
      {item.images.map((image, i) => {
        const normalized = normalizeTimelineImage(image);
        return (
          <TimelineImageSlot
            key={normalized.src}
            {...normalized}
            width={normalized.width ?? 471}
            height={normalized.height ?? 1024}
            alt={`${item.title} 配图 ${i + 1}`}
          />
        );
      })}
    </div>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, handleKeyDown]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-3xl lg:max-w-4xl max-h-[92vh] sm:max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl glass-strong shadow-2xl"
          >
            <div
              className={`h-48 sm:h-56 relative overflow-hidden ${
                project.coverImage
                  ? "bg-card"
                  : `bg-gradient-to-br ${project.coverGradient}`
              }`}
            >
              {project.coverImage && (
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 800px"
                  priority
                />
              )}
              <div className="absolute inset-0 bg-black/30" />
              <button
                onClick={onClose}
                aria-label="关闭"
                className="absolute top-4 right-4 z-10 p-2 rounded-full glass hover:bg-card-hover transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-0 left-0 right-0 z-10 p-6 sm:p-8 bg-gradient-to-t from-background to-transparent">
                <span className="text-xs text-accent font-medium uppercase tracking-wider">
                  {project.category}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
                  {project.title}
                </h2>
                <p className="text-sm text-muted italic">{project.titleEn}</p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-accent mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-muted uppercase tracking-wider mb-1">
                    角色
                  </p>
                  <p className="text-sm">{project.role}</p>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-lg font-semibold mb-3">
                  项目背景
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {project.story}
                </p>
              </div>

              {project.introImage && (
                <div
                  className={`mx-auto ${
                    (project.introImage.height ?? 0) >
                    (project.introImage.width ?? 0)
                      ? "max-w-xs sm:max-w-sm"
                      : "max-w-2xl"
                  }`}
                >
                  <TimelineImageSlot
                    {...normalizeTimelineImage(project.introImage)}
                    width={project.introImage.width ?? 731}
                    height={project.introImage.height ?? 1024}
                    alt={`${project.title} 海报`}
                  />
                </div>
              )}

              <div>
                <h3 className="font-serif text-lg font-semibold mb-3">
                  个人职责
                </h3>
                <ul className="space-y-2">
                  {project.responsibilities.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <span className="text-accent mt-1.5 w-1 h-1 rounded-full bg-accent shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {(project.sectionImages?.length || project.sectionImage) && (
                <div className="space-y-4">
                  {project.sectionImages?.map((image, i) => {
                    const normalized = normalizeTimelineImage(image);
                    return (
                      <TimelineImageSlot
                        key={normalized.src}
                        {...normalized}
                        width={normalized.width ?? 952}
                        height={normalized.height ?? 536}
                        alt={`${project.title} 展览截图 ${i + 1}`}
                      />
                    );
                  })}
                  {project.sectionImage && !project.sectionImages?.length && (
                    <TimelineImageSlot
                      {...normalizeTimelineImage(project.sectionImage)}
                      width={project.sectionImage.width ?? 1024}
                      height={project.sectionImage.height ?? 581}
                      alt={`${project.title} 项目素材`}
                    />
                  )}
                </div>
              )}

              <div>
                <h3 className="font-serif text-lg font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-accent" />
                  时间线
                </h3>
                <div className="space-y-4 border-l border-glass-border ml-2 pl-6">
                  {project.timeline.map((item, i) => (
                    <div key={i} className="relative">
                      <span className="absolute -left-[1.6rem] top-1.5 w-2 h-2 rounded-full bg-accent" />
                      <p className="text-xs text-accent font-medium">
                        {item.date}
                      </p>
                      <p className="text-sm font-medium mt-0.5">{item.title}</p>
                      <p className="text-xs text-muted mt-1">
                        {item.description}
                      </p>
                      <TimelineImages item={item} />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-lg font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-accent" />
                  成果数据
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  {project.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className="glass rounded-xl p-4 text-center"
                    >
                      <p className="text-xl sm:text-2xl font-serif font-bold text-accent">
                        {metric.value}
                      </p>
                      <p className="text-xs text-muted mt-1">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-lg font-semibold mb-3">
                  项目亮点
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.highlights.map((highlight, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 text-xs rounded-full border border-accent/30 text-accent bg-accent/5"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              {project.links.length > 0 && (
                <div>
                  <h3 className="font-serif text-lg font-semibold mb-3 flex items-center gap-2">
                    <LinkIcon className="w-4 h-4 text-accent" />
                    相关链接
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {project.links.map((link, i) => (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm hover:bg-card-hover transition-colors"
                      >
                        <span>{linkIcons[link.type]}</span>
                        {link.label}
                        <ExternalLink className="w-3 h-3 text-muted" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-2 border-t border-glass-border">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs rounded-md bg-card text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
