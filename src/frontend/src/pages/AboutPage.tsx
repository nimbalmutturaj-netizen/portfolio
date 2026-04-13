import { useEffect, useRef } from "react";

const INFO_CARDS = [
  {
    icon: "🏛️",
    title: "University",
    value: "Vidya Vardhak CE",
    sub: "Mysore, Karnataka",
  },
  {
    icon: "🎓",
    title: "Degree",
    value: "B.E. Computer Science",
    sub: "Engineering",
  },
  {
    icon: "📅",
    title: "Year",
    value: "2023 – Ongoing",
    sub: "Current Student",
  },
  {
    icon: "💡",
    title: "Focus",
    value: "Innovation & AI",
    sub: "Software Development",
  },
];

export function AboutSection() {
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
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="py-24"
      style={{ background: "#f8faff" }}
      aria-label="About"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className="section-animate grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left — avatar + quote */}
          <div className="flex flex-col items-center lg:items-start gap-6">
            <div className="relative">
              <div
                className="w-44 h-44 rounded-full flex items-center justify-center text-white font-black text-5xl shadow-xl"
                style={{
                  background:
                    "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                }}
                aria-label="Profile avatar"
              >
                B
              </div>
              <div
                className="absolute rounded-full border-4 border-dashed animate-spin-slow pointer-events-none"
                style={{ borderColor: "#c7d2fe", inset: "-10px" }}
              />
              <div
                className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full flex items-center justify-center text-lg shadow-md"
                style={{ background: "white", border: "2px solid #e0e7ff" }}
              >
                👨‍💻
              </div>
            </div>

            <blockquote
              className="mt-4 p-5 rounded-2xl text-[14px] leading-relaxed italic max-w-sm text-center lg:text-left"
              style={{
                background: "white",
                borderLeft: "4px solid #4f46e5",
                color: "#475569",
                boxShadow: "0 2px 12px rgba(79,70,229,0.07)",
              }}
            >
              &ldquo;I am a CSE student and passionate about innovation — always
              learning, always building.&rdquo;
            </blockquote>
          </div>

          {/* Right — bio + info cards */}
          <div>
            <span className="section-label mb-4 block">About Me</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
              Turning ideas into{" "}
              <span style={{ color: "#4f46e5" }}>real solutions</span>
            </h2>
            <p
              className="text-[15px] leading-relaxed mb-8"
              style={{ color: "#64748b" }}
            >
              I am a Computer Science Engineering student with a strong interest
              in software development, artificial intelligence, and building
              accessible technology. From designing mechanical prototypes to
              developing AI-powered sign language tools, I love tackling
              challenges that blend creativity with engineering.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {INFO_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="info-card p-4 rounded-xl"
                  data-ocid={`about.info_card.${card.title.toLowerCase()}`}
                >
                  <span className="text-2xl mb-2 block">{card.icon}</span>
                  <p
                    className="text-[11px] font-bold uppercase tracking-widest mb-0.5"
                    style={{ color: "#4f46e5" }}
                  >
                    {card.title}
                  </p>
                  <p className="text-[14px] font-semibold text-slate-800">
                    {card.value}
                  </p>
                  <p className="text-[12px]" style={{ color: "#94a3b8" }}>
                    {card.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
