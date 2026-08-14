"use client";

import { motion } from "framer-motion";
import { Mail, Code2 } from "lucide-react";

const socialLinks = [
  {
    label: "Email",
    value: "liujiaying201710@163.com",
    href: "mailto:liujiaying201710@163.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "liujiaying2002-commits",
    href: "https://github.com/liujiaying2002-commits",
    icon: Code2,
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="section-padding py-16 sm:py-20 border-t border-glass-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16"
        >
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
              保持联系
            </h2>
            <p className="text-muted text-sm leading-relaxed max-w-md">
              如果你对数字人文、多媒体叙事或 AI 伦理有任何想法，
              或者正在寻找一位兼具技术能力与人文关怀的创作者——
              欢迎随时联系我。
            </p>
          </div>

          <div className="space-y-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="flex items-center gap-4 group p-3 rounded-xl hover:bg-card transition-colors"
              >
                <div className="p-2 rounded-lg glass group-hover:bg-card-hover transition-colors">
                  <link.icon className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted">{link.label}</p>
                  <p className="text-sm group-hover:text-accent transition-colors">
                    {link.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-glass-border">
          <p className="font-serif text-lg font-semibold">Warmice</p>
          <p className="text-xs text-muted text-center sm:text-right">
            © {new Date().getFullYear()} Jiaying (Lucy) Liu · Voicing the Margins,
            Reimagining the Medium
          </p>
        </div>
      </div>
    </footer>
  );
}
