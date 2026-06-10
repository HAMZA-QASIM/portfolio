import { FaLinkedin, FaHeart } from "react-icons/fa";
import { personalInfo } from "../data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="flex items-center gap-1 text-sm text-muted">
          © {year} {personalInfo.name}. Built with
          <FaHeart className="text-red-500" />
          using React & Framer Motion
        </p>

        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <FaLinkedin />
          Connect on LinkedIn
        </a>
      </div>
    </footer>
  );
}
