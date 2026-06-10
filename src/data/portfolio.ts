export const personalInfo = {
  name: "Hamza Qasim",
  title: "Senior Full Stack Developer",
  tagline: "Building Scalable Products & Automation Systems",
  location: "Lahore, Pakistan",
  remote: true,
  email: "hqasim2222@gmail.com",
  linkedin: "https://www.linkedin.com/in/hamza-qasim-dev/",
  profileImage: "/profile.png",
  yearsOfExperience: "7+",
};

export const summary = `Senior Full Stack Developer with 7+ years of experience building and scaling SaaS, enterprise, and API-driven platforms. Proven expertise in React, .NET, and Node.js, with strong backend, cloud, and DevOps skills. Skilled at Git branching, CI/CD pipelines, and server orchestration. Adept at leading teams, modernizing legacy systems, and delivering high-performance, scalable products. Experienced in collaborating with international teams across US, Europe, and Asia.`;

export const stats = [
  { label: "Years Experience", value: "7+" },
  { label: "API Latency Reduced", value: "40%" },
  { label: "Deployment Time Saved", value: "70%" },
  { label: "Developers Mentored", value: "7" },
];

export const skillCategories = [
  {
    title: "Frontend",
    icon: "frontend",
    skills: [
      "React",
      "Vue",
      "Angular",
      "TypeScript",
      "Redux",
      "Tailwind CSS",
      "Material UI",
    ],
    color: "#00d4ff",
  },
  {
    title: "Backend",
    icon: "backend",
    skills: [
      ".NET (C#, ASP.NET Core)",
      "Node.js (Express, NestJS)",
      "FastAPI",
      "GraphQL",
      "REST APIs",
    ],
    color: "#7c3aed",
  },
  {
    title: "Databases",
    icon: "database",
    skills: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Redis"],
    color: "#10b981",
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    skills: [
      "AWS (EC2, Lambda)",
      "Azure (App Service, Functions)",
      "Docker",
      "Nginx",
      "CI/CD",
      "Git",
    ],
    color: "#f59e0b",
  },
  {
    title: "Integrations",
    icon: "integration",
    skills: [
      "OAuth (Google, Microsoft)",
      "Stripe",
      "Zoho Suite",
      "WebSockets",
      "Google Calendar API",
    ],
    color: "#ec4899",
  },
  {
    title: "Leadership",
    icon: "leadership",
    skills: [
      "System Design",
      "Team Mentorship",
      "Agile/Scrum",
      "Client Communication",
      "Project Management",
    ],
    color: "#6366f1",
  },
];

export const experience = [
  {
    company: "ITCurves",
    role: "Senior Software Engineer",
    location: "Lahore, Pakistan",
    period: "Aug 2019 – Present",
    highlights: [
      "Led redesign of legacy 3-tier applications, cutting API latency by 40% and improving user experience.",
      "Deployed and scaled multi-tenant SaaS applications on AWS & Azure with 99.9% uptime.",
      "Managed Git branching strategy and CI/CD pipelines (GitHub Actions, Azure DevOps), reducing deployment time by 70%.",
      "Built OAuth and Stripe integrations processing $500K+ annual transactions and WebSocket real-time systems for thousands of concurrent users.",
      "Mentored 6–7 developers (2 promoted within a year), facilitated client meetings, and managed project boards.",
      "Delivered automation solutions that reduced client operational costs by 30%.",
    ],
  },
];

export const projects = [
  {
    title: "Mobile Home Parks SaaS",
    badge: "Latest & Major",
    description:
      "Led development of a scalable SaaS platform for mobile home park management, serving 30,000+ parks with CRM integration and owner insights.",
    tech: ["React", ".NET", "SQL Server", "Azure", "Google Maps"],
    highlights: [
      "Built Google Maps integration with super clustering for large datasets",
      "Scaled platform to 30,000+ parks with parcel records integration",
      "Improved data accuracy by 35% and reduced onboarding time by 40%",
      "Managed Azure DevOps pipelines, Nginx, VPS, and branching strategy",
    ],
    gradient: "from-cyan-500/20 to-blue-600/20",
    accent: "#00d4ff",
  },
  {
    title: "Divorce Application SaaS",
    badge: "White-Label Product",
    description:
      "Contributed to initial build and redesigned as a white-label solution for automated legal form processing across multiple US states.",
    tech: ["Vue.js", "Node.js", "MySQL", "AWS", "Zoho"],
    highlights: [
      "Optimized processing speed and introduced tiered pricing models",
      "Adopted by 800+ users across 6 US states",
      "Managed Azure DevOps pipelines and Zoho Boards for project tracking",
    ],
    gradient: "from-violet-500/20 to-purple-600/20",
    accent: "#7c3aed",
  },
  {
    title: "Delivery Service App",
    badge: "Multi-Role Platform",
    description:
      "Built a robust role-based access system with dedicated modules for sellers, customers, riders, and shopkeepers.",
    tech: ["Angular", "Node.js", "MySQL", "Firebase", "AWS"],
    highlights: [
      "Led backend development and delivered scalable APIs",
      "Enabled mobile team to build fully functional customer and rider apps",
      "Implemented real-time order tracking and role-based permissions",
    ],
    gradient: "from-emerald-500/20 to-teal-600/20",
    accent: "#10b981",
  },
  {
    title: "Additional Contributions",
    badge: "Consulting & Leadership",
    description:
      "Led multiple short-term projects, mentoring teams, monitoring Git branches, setting up CI/CD pipelines, and managing client communication.",
    tech: ["React", "Vue", "Node.js", ".NET", "Azure DevOps"],
    highlights: [
      "4–5 month project engagements across diverse tech stacks",
      "CI/CD pipeline setup and Git workflow optimization",
      "Cross-timezone collaboration with US and Asian teams",
    ],
    gradient: "from-amber-500/20 to-orange-600/20",
    accent: "#f59e0b",
  },
];

export const education = {
  degree: "Bachelor of Science in Software Engineering",
  institution: "COMSATS University",
  location: "Lahore, Pakistan",
  period: "2015 – 2019",
};

export const collaboration = [
  "Worked extensively with distributed teams across US and Asia",
  "Comfortable with Agile/Scrum, Jira, Slack, GitHub",
  "Experienced in async communication across time zones",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
