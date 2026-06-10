import { motion } from "framer-motion";
import { HiOutlineExternalLink } from "react-icons/hi";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";
import { projects } from "../data/portfolio";

export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          subtitle="Portfolio"
          title="Featured Projects"
          description="Real-world products I've built and scaled"
        />

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <AnimatedSection key={project.title} delay={index * 0.1}>
              <motion.article
                whileHover={{ y: -4 }}
                className={`glass group overflow-hidden rounded-2xl bg-gradient-to-br ${project.gradient}`}
              >
                <div className="grid gap-6 p-6 md:grid-cols-3 md:p-8">
                  <div className="md:col-span-1">
                    <span
                      className="inline-block rounded-full px-3 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor: `${project.accent}20`,
                        color: project.accent,
                      }}
                    >
                      {project.badge}
                    </span>
                    <h3 className="mt-4 text-2xl font-bold text-white group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-surface/50 px-2.5 py-1 font-mono text-xs text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <ul className="space-y-3">
                      {project.highlights.map((highlight, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: 10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                          className="flex items-start gap-3 rounded-lg border border-border/50 bg-surface/30 p-3 text-sm text-muted transition-colors hover:border-accent/20 hover:text-white"
                        >
                          <HiOutlineExternalLink
                            className="mt-0.5 shrink-0"
                            style={{ color: project.accent }}
                          />
                          {highlight}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
