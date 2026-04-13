import { useEffect, useRef } from "react";

function CodeBracket() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
      aria-hidden="true"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Trigger on mount (hero is always visible)
    const timer = setTimeout(() => el.classList.add("in-view"), 50);
    return () => clearTimeout(timer);
  }, []);

  function scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="home"
      className="hero-bg min-h-screen flex items-center pt-16 relative"
      aria-label="Hero"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left — text */}
        <div ref={ref} className="section-animate">
          <span className="section-label mb-5 block stagger-1">Portfolio</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-slate-900 mb-5 stagger-2">
            Hello, I&apos;m{" "}
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Bhimashankar K N
            </span>
          </h1>
          <p
            className="text-lg font-semibold mb-4 stagger-3"
            style={{ color: "#6366f1" }}
          >
            Aspiring Software Developer | CSE Student | Innovator
          </p>
          <p
            className="text-[15px] leading-relaxed mb-8 max-w-lg stagger-4"
            style={{ color: "#64748b" }}
          >
            I am a Computer Science Engineering student passionate about
            building innovative solutions — from AI-driven accessibility tools
            to software systems that make a real-world impact.
          </p>
          <div className="flex flex-wrap gap-3 stagger-5">
            <button
              type="button"
              data-ocid="hero.cta.view_work"
              onClick={() => scrollTo("projects")}
              className="btn-primary px-6 py-3 rounded-xl text-[14px] font-semibold inline-flex items-center gap-2"
            >
              View Work
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button
              type="button"
              data-ocid="hero.cta.contact"
              onClick={() => scrollTo("contact")}
              className="btn-outline px-6 py-3 rounded-xl text-[14px] font-semibold"
            >
              Get In Touch
            </button>
          </div>
        </div>

        {/* Right — decorative */}
        <div className="hidden lg:flex items-center justify-center relative">
          {/* Outer ring */}
          <div
            className="w-72 h-72 rounded-full border-2 border-dashed animate-spin-slow flex items-center justify-center"
            style={{ borderColor: "#c7d2fe" }}
          >
            {/* Inner blob */}
            <div
              className="w-52 h-52 rounded-full animate-float flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #eef2ff 0%, #f5f3ff 100%)",
              }}
            >
              <div
                className="w-20 h-20"
                style={{ color: "#6366f1", opacity: 0.7 }}
              >
                <CodeBracket />
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div
            className="absolute top-6 right-6 px-3 py-2 rounded-xl text-[12px] font-semibold animate-float-delayed"
            style={{
              background: "white",
              border: "1px solid #e0e7ff",
              color: "#4f46e5",
              boxShadow: "0 4px 16px rgba(79,70,229,0.12)",
            }}
          >
            ☕ Java & Python
          </div>
          <div
            className="absolute bottom-10 left-4 px-3 py-2 rounded-xl text-[12px] font-semibold animate-float-slow"
            style={{
              background: "white",
              border: "1px solid #e0e7ff",
              color: "#7c3aed",
              boxShadow: "0 4px 16px rgba(124,58,237,0.12)",
            }}
          >
            🤖 AI / Accessibility
          </div>
          <div
            className="absolute top-1/2 left-0 -translate-y-1/2 px-3 py-2 rounded-xl text-[12px] font-semibold animate-float"
            style={{
              background: "white",
              border: "1px solid #e0e7ff",
              color: "#4338ca",
              boxShadow: "0 4px 16px rgba(79,70,229,0.1)",
            }}
          >
            🎓 CSE Student
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block"
        style={{ color: "#a5b4fc" }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}

export default HeroSection;
