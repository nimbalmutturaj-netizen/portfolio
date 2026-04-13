import { useEffect, useRef, useState } from "react";

function LinkedInIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="20"
      height="20"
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

interface FormState {
  name: string;
  email: string;
  message: string;
}
interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const SOCIALS = [
  {
    icon: <LinkedInIcon />,
    label: "LinkedIn",
    handle: "@bhimashankar",
    href: "https://linkedin.com/in/bhimashankar",
    bg: "#eef2ff",
    color: "#4f46e5",
    ocid: "contact.social.linkedin",
  },
  {
    icon: <GitHubIcon />,
    label: "GitHub",
    handle: "@bhimashankar",
    href: "https://github.com/bhimashankar",
    bg: "#f1f5f9",
    color: "#1e293b",
    ocid: "contact.social.github",
  },
];

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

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
      { threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  function validate(): boolean {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email";
    if (!form.message.trim()) errs.message = "Message is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleBlur(field: keyof FormState) {
    setErrors((prev) => {
      const next: FormErrors = { ...prev };
      if (field === "name") {
        next.name = form.name.trim() ? undefined : "Name is required";
      }
      if (field === "email") {
        if (!form.email.trim()) next.email = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
          next.email = "Enter a valid email";
        else next.email = undefined;
      }
      if (field === "message") {
        next.message = form.message.trim() ? undefined : "Message is required";
      }
      return next;
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setErrors({});
  }

  return (
    <section id="contact" className="py-24 bg-white" aria-label="Contact">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div ref={ref} className="section-animate">
          <div className="text-center mb-14">
            <span className="section-label mb-4 inline-block">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
              Let&apos;s <span style={{ color: "#4f46e5" }}>Connect</span>
            </h2>
            <p
              className="text-[15px] max-w-lg mx-auto"
              style={{ color: "#64748b" }}
            >
              Have a project idea, internship opportunity, or just want to say
              hi? I&apos;d love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Left — info */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              <div
                className="info-card p-5 rounded-2xl flex items-start gap-4"
                data-ocid="contact.email_card"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                  }}
                >
                  ✉️
                </div>
                <div className="min-w-0">
                  <p
                    className="text-[11px] font-bold uppercase tracking-widest mb-1"
                    style={{ color: "#4f46e5" }}
                  >
                    Email
                  </p>
                  <a
                    href="mailto:nimbalmutturaj@gmail.com"
                    className="text-[13px] font-semibold text-slate-800 hover:text-indigo-600 transition-colors truncate block"
                  >
                    nimbalmutturaj@gmail.com
                  </a>
                  <p className="text-[12px]" style={{ color: "#94a3b8" }}>
                    Response within 24 hours
                  </p>
                </div>
              </div>

              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid={s.ocid}
                  className="info-card p-5 rounded-2xl flex items-center gap-4 no-underline group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                    style={{ background: s.bg, color: s.color }}
                  >
                    {s.icon}
                  </div>
                  <div>
                    <p
                      className="text-[11px] font-bold uppercase tracking-widest mb-0.5"
                      style={{ color: "#4f46e5" }}
                    >
                      {s.label}
                    </p>
                    <p className="text-[13px] font-semibold text-slate-800">
                      {s.handle}
                    </p>
                  </div>
                  <span className="ml-auto text-slate-300 group-hover:text-indigo-400 transition-colors">
                    ↗
                  </span>
                </a>
              ))}
            </div>

            {/* Right — form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div
                  className="h-full flex flex-col items-center justify-center text-center p-10 rounded-2xl min-h-64"
                  style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}
                  data-ocid="contact.success_message"
                >
                  <div className="text-5xl mb-4">🎉</div>
                  <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-[14px]" style={{ color: "#64748b" }}>
                    Thanks for reaching out. I&apos;ll get back to you within 24
                    hours.
                  </p>
                  <button
                    type="button"
                    className="mt-6 btn-primary px-5 py-2.5 rounded-xl text-[13px] font-semibold"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-7 rounded-2xl flex flex-col gap-5"
                  style={{ background: "#f8faff", border: "1px solid #e0e7ff" }}
                  data-ocid="contact.form"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                    >
                      Name <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      onBlur={() => handleBlur("name")}
                      placeholder="Your full name"
                      data-ocid="contact.input.name"
                      className="w-full px-4 py-3 rounded-xl text-[14px] outline-none transition-all focus:ring-2 focus:ring-indigo-300"
                      style={{
                        background: "white",
                        border: errors.name
                          ? "1.5px solid #ef4444"
                          : "1.5px solid #e0e7ff",
                        color: "#1e293b",
                      }}
                    />
                    {errors.name && (
                      <p
                        className="text-[12px] mt-1.5"
                        style={{ color: "#ef4444" }}
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                    >
                      Email <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      onBlur={() => handleBlur("email")}
                      placeholder="your@email.com"
                      data-ocid="contact.input.email"
                      className="w-full px-4 py-3 rounded-xl text-[14px] outline-none transition-all focus:ring-2 focus:ring-indigo-300"
                      style={{
                        background: "white",
                        border: errors.email
                          ? "1.5px solid #ef4444"
                          : "1.5px solid #e0e7ff",
                        color: "#1e293b",
                      }}
                    />
                    {errors.email && (
                      <p
                        className="text-[12px] mt-1.5"
                        style={{ color: "#ef4444" }}
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-semibold text-slate-700 mb-1.5"
                    >
                      Message <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      onBlur={() => handleBlur("message")}
                      placeholder="Tell me about your project or say hello..."
                      data-ocid="contact.input.message"
                      className="w-full px-4 py-3 rounded-xl text-[14px] outline-none transition-all focus:ring-2 focus:ring-indigo-300 resize-none"
                      style={{
                        background: "white",
                        border: errors.message
                          ? "1.5px solid #ef4444"
                          : "1.5px solid #e0e7ff",
                        color: "#1e293b",
                      }}
                    />
                    {errors.message && (
                      <p
                        className="text-[12px] mt-1.5"
                        style={{ color: "#ef4444" }}
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    data-ocid="contact.submit"
                    className="btn-primary py-3.5 rounded-xl text-[14px] font-semibold w-full"
                  >
                    Send Message →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
