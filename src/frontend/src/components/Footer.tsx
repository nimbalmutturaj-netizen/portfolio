function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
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

function GitHubIcon({ size = 18 }: { size?: number }) {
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

function EmailIcon({ size = 18 }: { size?: number }) {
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
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

const FOOTER_LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

function scrollTo(href: string) {
  const el = document.getElementById(href.replace("#", ""));
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer style={{ background: "#0f172a" }} className="text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-[11px] font-black"
                style={{
                  background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                }}
              >
                BKN
              </div>
              <span className="font-bold text-[15px]">Bhimashankar K N</span>
            </div>
            <p
              className="text-[13px] leading-relaxed mb-4"
              style={{ color: "#94a3b8" }}
            >
              I am a CSE student and passionate about innovation.
            </p>
            <p className="text-[13px]" style={{ color: "#475569" }}>
              Engineering Student at Vidya Vardhak CE, Mysore.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="font-bold text-[11px] uppercase tracking-widest mb-5"
              style={{ color: "#64748b" }}
            >
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    data-ocid="footer.nav.link"
                    onClick={() => scrollTo(item.href)}
                    className="text-[14px] transition-colors hover:text-white text-left"
                    style={{ color: "#94a3b8" }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4
              className="font-bold text-[11px] uppercase tracking-widest mb-5"
              style={{ color: "#64748b" }}
            >
              Connect
            </h4>
            <div className="flex gap-3 mb-5">
              {[
                {
                  href: "https://linkedin.com/in/bhimashankar",
                  icon: <LinkedInIcon />,
                  label: "LinkedIn",
                  hoverBg: "#4f46e5",
                  hoverColor: "white",
                  ocid: "footer.link.linkedin",
                },
                {
                  href: "https://github.com/bhimashankar",
                  icon: <GitHubIcon />,
                  label: "GitHub",
                  hoverBg: "white",
                  hoverColor: "#0f172a",
                  ocid: "footer.link.github",
                },
                {
                  href: "mailto:nimbalmutturaj@gmail.com",
                  icon: <EmailIcon />,
                  label: "Email",
                  hoverBg: "#4f46e5",
                  hoverColor: "white",
                  ocid: "footer.link.email",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={
                    social.href.startsWith("mailto") ? undefined : "_blank"
                  }
                  rel="noopener noreferrer"
                  data-ocid={social.ocid}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    color: "#94a3b8",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = social.hoverBg;
                    e.currentTarget.style.color = social.hoverColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.07)";
                    e.currentTarget.style.color = "#94a3b8";
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="text-[13px] italic" style={{ color: "#475569" }}>
              &ldquo;Building tomorrow&apos;s solutions today.&rdquo;
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px]"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            color: "#475569",
          }}
        >
          <span>&copy; {year} Bhimashankar K N. All rights reserved.</span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
