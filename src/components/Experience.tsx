import { motion } from "framer-motion";
import { HiOutlineBriefcase } from "react-icons/hi";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";
import { experience } from "../data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-elevated/50 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          subtitle="Career"
          title="Professional Experience"
          description="Building impactful solutions at scale"
        />

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-accent via-accent-secondary to-transparent md:left-1/2" />

          {experience.map((job, jobIndex) => (
            <AnimatedSection key={job.company} delay={jobIndex * 0.15}>
              <div className="relative mb-12 md:mb-16">
                <div className="absolute left-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-accent bg-surface md:left-1/2">
                  <HiOutlineBriefcase className="text-lg text-accent" />
                </div>

                <div className="ml-16 md:ml-0 md:w-1/2 md:pr-12">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass rounded-2xl p-6 md:ml-auto"
                  >
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                        {job.period}
                      </span>
                      <span className="text-xs text-muted">{job.location}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white">{job.role}</h3>
                    <p className="mt-1 text-lg font-medium text-accent-secondary">{job.company}</p>

                    <ul className="mt-6 space-y-3">
                      {job.highlights.map((highlight, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                          className="flex items-start gap-3 text-sm text-muted"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {highlight}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
