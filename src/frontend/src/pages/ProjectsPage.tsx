import { useEffect, useRef } from "react";

function GitHubIcon({ size = 13 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

interface Project {
  id: string;
  emoji: string;
  gradient: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
}

const PROJECTS: Project[] = [
  {
    id: "retractable-pen",
    emoji: "✒️",
    gradient: "linear-gradient(135deg, #4f46e5 0%, #6d28d9 100%)",
    title: "Retractable Pen",
    category: "Mechanical Engineering",
    description:
      "A mechanical mini project exploring the design and prototyping of a retractable pen mechanism. Focuses on precision component engineering, spring mechanics, and assembly tolerances.",
    tags: ["Mechanical Design", "Prototyping", "Engineering"],
  },
  {
    id: "sign-language",
    emoji: "🤟",
    gradient: "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)",
    title: "Sign Language Translator",
    category: "AI & Accessibility",
    description:
      "An AI-powered application that translates hand gestures into text and speech in real time, making communication more accessible for the hearing-impaired community.",
    tags: ["Machine Learning", "Computer Vision", "Accessibility"],
  },
  {
    id: "healthcare",
    emoji: "🏥",
    gradient: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
    title: "Healthcare System",
    category: "Software Engineering",
    description:
      "A digital healthcare management platform designed to streamline patient records, appointment scheduling, and communication between patients and healthcare providers.",
    tags: ["Software Engineering", "Database", "Healthcare"],
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("in-view"), index * 120);
          obs.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="section-animate project-card bg-white rounded-2xl overflow-hidden"
      style={{
        border: "1px solid #e0e7ff",
        boxShadow: "0 2px 12px rgba(79,70,229,0.06)",
      }}
      data-ocid={`projects.card.${project.id}`}
    >
      <div
        className="h-36 flex items-center justify-center text-5xl relative overflow-hidden"
        style={{ background: project.gradient }}
      >
        <span role="img" aria-label={project.title} className="animate-float">
          {project.emoji}
        </span>
        <div
          className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
          style={{
            background: "rgba(255,255,255,0.2)",
            color: "white",
            backdropFilter: "blur(4px)",
          }}
        >
          {project.category}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-[18px] font-extrabold text-slate-900 mb-2">
          {project.title}
        </h3>
        <p
          className="text-[13px] leading-relaxed mb-4"
          style={{ color: "#64748b" }}
        >
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
              style={{
                background: "#eef2ff",
                color: "#4338ca",
                border: "1px solid #c7d2fe",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-2.5">
          <button
            type="button"
            data-ocid={`projects.card.${project.id}.view`}
            className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold transition-all hover:opacity-90 text-white"
            style={{ background: project.gradient }}
          >
            View Project ↗
          </button>
          <button
            type="button"
            data-ocid={`projects.card.${project.id}.github`}
            className="btn-outline px-4 py-2.5 rounded-xl text-[13px] font-semibold flex items-center gap-1.5"
          >
            <GitHubIcon size={13} />
            GitHub
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="projects"
      className="py-24"
      style={{ background: "#f8faff" }}
      aria-label="Projects"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div ref={headerRef} className="section-animate text-center mb-14">
          <span className="section-label mb-4 inline-block">My Work</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Featured <span style={{ color: "#4f46e5" }}>Projects</span>
          </h2>
          <p
            className="text-[15px] max-w-xl mx-auto"
            style={{ color: "#64748b" }}
          >
            A collection of mini projects that showcase my interest in
            mechanical design, AI, and software engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
