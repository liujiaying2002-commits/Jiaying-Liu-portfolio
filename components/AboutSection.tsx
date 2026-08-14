"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const timeline = [
  {
    type: "education" as const,
    period: "2021.09 — 2026.06",
    org: "多伦多大学 University of Toronto",
    role: "传媒 & 人力资源管理（双方向）丨本科",
    description:
      "主修课程：新媒体与数字传播、研究与数据分析、传播研究方法、企业培训与发展、组织传播与媒介策略等；GPA：3.2/4.0",
  },
  {
    type: "education" as const,
    period: "2026.09 — 2027.06",
    org: "香港大学 The University of Hong Kong",
    role: "AI、伦理与社会丨硕士研究生",
    description: "",
  },
  {
    type: "highlight" as const,
    period: "学术成果",
    description:
      "以第一作者身份发表国际期刊论文，深入探讨聚合新闻对传播结构与媒体社区的深层影响；独立开展 AI 与潜意识方向研究，成果获校内学术研讨会重点展示",
  },
  {
    type: "highlight" as const,
    period: "荣誉奖项",
    description:
      "美国新闻传媒教育协会（JEA）「青年影响力传播行动」特等奖（社会议题短视频作品）、亚洲国际青年电影节最佳新人导演奖（微电影《缸中之脑》项目成员）、多伦多大学校内学术与实践荣誉（学术论文发表、传媒实践）",
  },
];

const skillGroups = [
  {
    category: "影像与声音",
    skills: ["Premiere Pro", "Logic Pro", "DaVinci Resolve", "Audition"],
  },
  {
    category: "数字人文",
    skills: ["Omeka", "Twine", "GIS / QGIS", "HTML/CSS"],
  },
  {
    category: "3D 与参数化",
    skills: ["Rhino 3D", "Grasshopper", "V-Ray", "AutoCAD"],
  },
  {
    category: "Web 开发",
    skills: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function AboutSection() {
  return (
    <section id="about" className="section-padding py-24 sm:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 sm:mb-20"
        >
          <p className="text-sm text-accent font-medium tracking-widest uppercase mb-3">
            About
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold">
            关于 Warmice
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass rounded-2xl p-8 sm:p-10">
              <h3 className="font-serif text-2xl font-semibold mb-6">
                外冷内暖，在疏离的世界中保持人文温度
              </h3>
              <div className="space-y-4 text-muted leading-relaxed text-sm sm:text-base">
                <p>
                  <strong className="text-foreground">Warmice</strong>{" "}
                  是我创造的个人品牌——Warm（温暖）与 Ice（冰）的融合。
                  在技术日益冷漠、算法日益精密的数字时代，我选择以人文共情作为创作的底色。
                </p>
                <p>
                  从多伦多街头的纪录影像，到《红楼梦》的数字人文交互展；
                  从新华网辟谣平台的银发关怀，到爱德华时代建筑的参数化重构——
                  我的实践始终围绕一个核心问题：
                  <em className="text-accent not-italic">
                    {" "}
                    如何让技术为人服务，而非让人沦为技术的附庸？
                  </em>
                </p>
                <p>
                  我相信，最好的数字叙事不是炫技，而是共情；
                  最有价值的数据运营不是流量，而是守护；
                  最深度的学术研究不是孤立，而是连接。
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-serif text-xl font-semibold mb-8">
              教育与经历
            </h3>
            <div className="space-y-6">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex gap-4"
                >
                  <div className="shrink-0 mt-1">
                    {item.type === "education" ? (
                      <div className="p-2 rounded-full glass">
                        <GraduationCap className="w-4 h-4 text-accent" />
                      </div>
                    ) : (
                      <div className="p-2 rounded-full glass">
                        <Award className="w-4 h-4 text-accent-secondary" />
                      </div>
                    )}
                  </div>
                  <div className="pb-6 border-b border-glass-border last:border-0 flex-1">
                    <p className="text-xs text-accent font-medium">
                      {item.period}
                    </p>
                    {"org" in item && item.org && (
                      <p className="font-medium mt-1">{item.org}</p>
                    )}
                    {"role" in item && item.role && (
                      <p className="text-sm text-muted mt-0.5">{item.role}</p>
                    )}
                    {item.description && (
                      <p className="text-xs text-muted mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-serif text-xl font-semibold mb-8">技能树</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillGroups.map((group, i) => (
              <motion.div
                key={group.category}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass rounded-2xl p-6"
              >
                <p className="text-xs text-accent font-medium uppercase tracking-wider mb-4">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs rounded-lg bg-card text-muted border border-glass-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
