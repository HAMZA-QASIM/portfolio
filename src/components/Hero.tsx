import { motion } from "framer-motion";
import { HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";
import { FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data/portfolio";

const floatingVariants = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const },
  },
};

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-accent-secondary/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for remote opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            Hi, I'm{" "}
            <span className="gradient-text">{personalInfo.name.split(" ")[0]}</span>
            <br />
            {personalInfo.name.split(" ")[1]}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-2 text-xl font-medium text-accent md:text-2xl"
          >
            {personalInfo.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 max-w-lg text-lg text-muted"
          >
            {personalInfo.tagline}. Specializing in{" "}
            <span className="text-white">React</span>,{" "}
            <span className="text-white">.NET</span>,{" "}
            <span className="text-white">Node.js</span>, and{" "}
            <span className="text-white">Azure</span> — delivering scalable SaaS products with{" "}
            {personalInfo.yearsOfExperience} years of experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted"
          >
            <span className="flex items-center gap-1.5">
              <HiOutlineLocationMarker className="text-accent" />
              {personalInfo.location}
            </span>
            <span className="flex items-center gap-1.5">
              <HiOutlineMail className="text-accent" />
              {personalInfo.email}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="rounded-full bg-gradient-to-r from-accent to-accent-secondary px-8 py-3 font-semibold text-surface transition-all hover:scale-105 hover:shadow-lg hover:shadow-accent/25"
            >
              View My Work
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-border px-8 py-3 font-semibold text-white transition-all hover:border-accent hover:text-accent"
            >
              <FaLinkedin />
              LinkedIn
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="relative order-1 mx-auto lg:order-2"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/30 to-accent-secondary/30 blur-2xl" />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-accent to-accent-secondary opacity-50" />
            <img
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              className="relative h-72 w-72 rounded-full object-cover object-top shadow-2xl md:h-80 md:w-80 lg:h-96 lg:w-96"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="glass absolute -right-4 bottom-8 rounded-xl px-4 py-3 md:-right-8"
          >
            <p className="text-2xl font-bold text-accent">{personalInfo.yearsOfExperience}</p>
            <p className="text-xs text-muted">Years Exp.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="glass absolute -left-4 top-8 rounded-xl px-4 py-3 md:-left-8"
          >
            <p className="text-2xl font-bold text-accent-secondary">99.9%</p>
            <p className="text-xs text-muted">Uptime</p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-muted p-1"
        >
          <div className="h-2 w-1 rounded-full bg-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
