"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";

const skills = [
  "视频导演",
  "新媒体数据运营",
  "数字人文展构筑",
  "参数化建模",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center section-padding pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-secondary/5 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <motion.div
        className="relative max-w-5xl mx-auto w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-base text-accent font-medium tracking-widest uppercase mb-6"
        >
          Digital Humanities · Multimedia Storytelling
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-4"
        >
          Jiaying{" "}
          <span className="text-gradient">(Lucy)</span> Liu
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-muted font-serif italic mb-8"
        >
          Warmice
        </motion.p>

        <motion.blockquote
          variants={itemVariants}
          className="font-serif text-xl sm:text-2xl md:text-3xl leading-relaxed mb-8 max-w-3xl border-l-2 border-accent pl-6"
        >
          Voicing the Margins,
          <br />
          <span className="text-muted">Reimagining the Medium</span>
          <footer className="text-sm text-muted mt-3 not-italic font-sans">
            以叙事发声，重构媒介
          </footer>
        </motion.blockquote>

        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl mb-10"
        >
          数字人文研究者 · 多媒体叙事创作者 · AI 伦理探索者 · 空间叙事设计师。
          在技术与人文的交叉地带，以影像、数据与交互为媒介，为边缘群体发声，
          重构数字时代的叙事可能。
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-2 sm:gap-3 mb-12"
        >
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 text-xs sm:text-sm rounded-full glass text-muted border border-glass-border"
            >
              {skill}
            </span>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground font-medium text-sm hover:opacity-90 transition-opacity"
          >
            探索作品
            <ArrowDown className="w-4 h-4" />
          </a>
          <a
            href="/刘佳颖简历.pdf"
            download="刘佳颖简历.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass font-medium text-sm hover:bg-card-hover transition-colors"
          >
            <Download className="w-4 h-4" />
            下载简历
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass font-medium text-sm hover:bg-card-hover transition-colors"
          >
            <Mail className="w-4 h-4" />
            联系我
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown className="w-5 h-5 text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
