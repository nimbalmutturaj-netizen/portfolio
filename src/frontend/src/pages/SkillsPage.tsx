import { useEffect, useRef } from "react";

interface Skill {
  name: string;
  level: number;
  label: string;
  emoji: string;
}

const SKILLS: Skill[] = [
  { name: "Java Core", level: 80, label: "Proficient", emoji: "☕" },
  { name: "Java OOPs", level: 75, label: "Proficient", emoji: "🧱" },
  { name: "Basic Python", level: 60, label: "Intermediate", emoji: "🐍" },
];

const EXPLORING = [
  "Data Structures",
  "Algorithms",
  "Web Development",
  "Machine Learning",
  "Git & GitHub",
];

function SkillBar({ skill, delay }: { skill: Skill; delay: number }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            const fill = el.querySelector<HTMLDivElement>(".skill-fill");
            if (fill) fill.style.width = `${skill.level}%`;
          }, delay);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [skill.level, delay]);

  return (
    <div
      ref={barRef}
      className="skill-pill p-5 rounded-2xl"
      data-ocid={`skills.card.${skill.name.toLowerCase().replace(/\s/g, "_")}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{skill.emoji}</span>
          <span className="font-bold text-[15px] text-slate-800">
            {skill.name}
          </span>
        </div>
        <span
          className="text-[11px] font-bold px-2.5 py-1 rounded-full"
          style={{ background: "#eef2ff", color: "#4f46e5" }}
        >
          {skill.label}
        </span>
      </div>
      <div
        className="h-2 rounded-full overflow-hidden"
        style={{ background: "#e0e7ff" }}
      >
        <div
          className="skill-fill h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: "0%",
            background: "linear-gradient(90deg, #4f46e5, #7c3aed)",
          }}
        />
      </div>
      <p
        className="text-[12px] mt-2 text-right font-semibold"
        style={{ color: "#6366f1" }}
      >
        {skill.level}%
      </p>
    </div>
  );
}

export function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          obs.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className="py-24 bg-white" aria-label="Skills">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div ref={ref} className="section-animate">
          <div className="text-center mb-14">
            <span className="section-label mb-4 inline-block">Expertise</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
              Programming <span style={{ color: "#4f46e5" }}>Skills</span>
            </h2>
            <p
              className="text-[15px] max-w-lg mx-auto"
              style={{ color: "#64748b" }}
            >
              Core languages I&apos;ve learned and applied in academic projects
              and personal builds.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm"
                style={{
                  background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                }}
              >
                💻
              </div>
              <h3
                className="font-bold text-[13px] uppercase tracking-widest"
                style={{ color: "#4f46e5" }}
              >
                Programming Languages
              </h3>
            </div>

            <div className="flex flex-col gap-4">
              {SKILLS.map((skill, i) => (
                <SkillBar key={skill.name} skill={skill} delay={i * 150} />
              ))}
            </div>

            <div
              className="mt-10 p-6 rounded-2xl border border-dashed"
              style={{ borderColor: "#c7d2fe", background: "#f8faff" }}
            >
              <p
                className="text-[12px] font-bold uppercase tracking-widest mb-4"
                style={{ color: "#94a3b8" }}
              >
                Also exploring
              </p>
              <div className="flex flex-wrap gap-2">
                {EXPLORING.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full text-[12px] font-medium"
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
