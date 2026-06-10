import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiDotnet,
  SiNodedotjs,
  SiDocker,
  SiMongodb,
} from "react-icons/si";
import { FaCloud } from "react-icons/fa";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";
import { skillCategories } from "../data/portfolio";

const iconMap: Record<string, ReactNode> = {
  frontend: <SiReact className="text-2xl" />,
  backend: <SiNodedotjs className="text-2xl" />,
  database: <SiMongodb className="text-2xl" />,
  cloud: <FaCloud className="text-2xl" />,
  integration: <SiDotnet className="text-2xl" />,
  leadership: <SiDocker className="text-2xl" />,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          subtitle="Expertise"
          title="Skills & Technologies"
          description="A comprehensive toolkit built over 7+ years of full-stack development"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <AnimatedSection key={category.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="glass group h-full rounded-2xl p-6 transition-all hover:shadow-lg hover:shadow-black/20"
                style={{ borderColor: `${category.color}20` }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: `${category.color}15`,
                      color: category.color,
                    }}
                  >
                    {iconMap[category.icon]}
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 + i * 0.03 }}
                      className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted transition-colors group-hover:border-white/20 group-hover:text-white"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
