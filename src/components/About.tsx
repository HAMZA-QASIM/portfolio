import { motion } from "framer-motion";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";
import { summary, stats, collaboration } from "../data/portfolio";

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-elevated/50 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          subtitle="About Me"
          title="Crafting Digital Excellence"
          description="Passionate about building products that make a real impact"
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedSection>
            <p className="text-lg leading-relaxed text-muted">{summary}</p>

            <div className="mt-8 space-y-3">
              {collaboration.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                  <span className="text-muted">{item}</span>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                  className="glass group rounded-2xl p-6 text-center transition-colors hover:border-accent/30"
                >
                  <p className="text-3xl font-bold gradient-text md:text-4xl">{stat.value}</p>
                  <p className="mt-2 text-sm text-muted group-hover:text-white transition-colors">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
