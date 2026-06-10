import { motion } from "framer-motion";
import { HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";
import { FaLinkedin } from "react-icons/fa";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";
import { personalInfo, education } from "../data/portfolio";

export function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-elevated/50 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          subtitle="Get In Touch"
          title="Let's Build Something Great"
          description="Open to remote opportunities and exciting collaborations"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <AnimatedSection>
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white">Contact Information</h3>
              <p className="mt-2 text-muted">
                Feel free to reach out — I'm always open to discussing new projects and opportunities.
              </p>

              <div className="mt-8 space-y-6">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="group flex items-center gap-4 transition-colors hover:text-accent"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-surface">
                    <HiOutlineMail className="text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-muted">Email</p>
                    <p className="font-medium text-white">{personalInfo.email}</p>
                  </div>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 transition-colors hover:text-accent"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-secondary/10 text-accent-secondary transition-colors group-hover:bg-accent-secondary group-hover:text-white">
                    <FaLinkedin className="text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-muted">LinkedIn</p>
                    <p className="font-medium text-white">hamza-qasim-dev</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                    <HiOutlineLocationMarker className="text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-muted">Location</p>
                    <p className="font-medium text-white">
                      {personalInfo.location} · Remote Available
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white">Education</h3>
              <div className="mt-6 rounded-xl border border-border bg-surface/50 p-6">
                <p className="font-semibold text-white">{education.degree}</p>
                <p className="mt-1 text-accent">{education.institution}</p>
                <p className="mt-2 text-sm text-muted">
                  {education.location} · {education.period}
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-8 text-center"
              >
                <a
                  href={`mailto:${personalInfo.email}?subject=Let's Connect - Portfolio Inquiry`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-secondary px-8 py-4 font-semibold text-surface transition-all hover:scale-105 hover:shadow-lg hover:shadow-accent/25"
                >
                  <HiOutlineMail />
                  Send Me an Email
                </a>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
