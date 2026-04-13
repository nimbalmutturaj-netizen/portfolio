/* ============================================================
   Bhimashankar K N — Portfolio JavaScript
   - Night sky: animated star canvas + shooting stars + parallax
   - Navbar scroll shadow + hamburger toggle
   - Active nav link by current page filename
   - Scroll reveal (IntersectionObserver)
   - Progress bar animation (skills page)
   - Contact form validation
   - Footer year
   ============================================================ */

/* ---- Helpers ---- */
const qs = (selector, ctx) => (ctx || document).querySelector(selector);
const qsa = (selector, ctx) => Array.from((ctx || document).querySelectorAll(selector));

/* ====================================================
   FOOTER YEAR
==================================================== */
const yearEl = qs("#year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

/* ====================================================
   NIGHT SKY — STAR CANVAS
==================================================== */
(function initStars() {
  const canvas = document.createElement("canvas");
  canvas.id = "stars-canvas";
  canvas.style.cssText = [
    "position:fixed",
    "top:0",
    "left:0",
    "width:100%",
    "height:100%",
    "z-index:-1",
    "pointer-events:none",
  ].join(";");
  document.body.insertBefore(canvas, document.body.firstChild);

  const ctx = canvas.getContext("2d");
  const STAR_COUNT = 180;
  let stars = [];
  let animFrameId = null;

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function createStar() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: randomBetween(0.4, 1.8),
      baseOpacity: randomBetween(0.4, 1.0),
      phase: Math.random() * Math.PI * 2,
      speed: randomBetween(0.5, 2.0),
    };
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push(createStar());
    }
  }

  function drawStars(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const star of stars) {
      const opacity = star.baseOpacity * (0.5 + 0.5 * Math.sin(time * 0.001 * star.speed + star.phase));
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      /* soft glow: slightly larger transparent circle underneath */
      const grd = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.radius * 3.5);
      grd.addColorStop(0, `rgba(200, 220, 255, ${opacity})`);
      grd.addColorStop(0.5, `rgba(180, 200, 255, ${opacity * 0.35})`);
      grd.addColorStop(1, "rgba(180, 200, 255, 0)");
      ctx.fillStyle = grd;
      ctx.arc(star.x, star.y, star.radius * 3.5, 0, Math.PI * 2);
      ctx.fill();

      /* bright core */
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(220, 235, 255, ${opacity})`;
      ctx.fill();
    }
  }

  function loop(time) {
    drawStars(time);
    animFrameId = requestAnimationFrame(loop);
  }

  resizeCanvas();
  if (animFrameId !== null) cancelAnimationFrame(animFrameId);
  animFrameId = requestAnimationFrame(loop);

  window.addEventListener("resize", resizeCanvas, { passive: true });

  /* Parallax: subtle canvas shift on scroll */
  window.addEventListener(
    "scroll",
    () => {
      canvas.style.transform = `translateY(${window.scrollY * 0.08}px)`;
    },
    { passive: true }
  );
})();

/* ====================================================
   SHOOTING STARS
==================================================== */
(function initShootingStars() {
  function createShootingStar() {
    const el = document.createElement("div");
    el.className = "shooting-star";

    const startX = 20 + Math.random() * 70;
    const startY = 2 + Math.random() * 38;
    const duration = 1500 + Math.random() * 1500;
    const delay = Math.random() * 600;

    el.style.cssText = [
      `left:${startX}vw`,
      `top:${startY}vh`,
      `animation-duration:${duration}ms`,
      `animation-delay:${delay}ms`,
    ].join(";");

    document.body.appendChild(el);

    el.addEventListener("animationend", () => {
      el.remove();
    });
  }

  /* First shooting star after a short delay */
  setTimeout(createShootingStar, 1800);

  /* Subsequent ones at random intervals between 4–8 seconds */
  function scheduleNext() {
    const interval = 4000 + Math.random() * 4000;
    setTimeout(() => {
      createShootingStar();
      scheduleNext();
    }, interval);
  }
  scheduleNext();
})();

/* ====================================================
   NAVBAR — SCROLL SHADOW
==================================================== */
const navbar = qs("#navbar");
if (navbar) {
  const handleNavScroll = () => {
    if (window.scrollY > 10) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", handleNavScroll, { passive: true });
  handleNavScroll();
}

/* ====================================================
   HAMBURGER MENU TOGGLE
==================================================== */
const hamburger = qs("#hamburger");
const navLinks = qs("#nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  for (const link of qsa(".nav-link", navLinks)) {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  }

  document.addEventListener("click", (e) => {
    if (navbar && !navbar.contains(e.target)) {
      navLinks.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });
}

/* ====================================================
   ACTIVE NAV LINK — detect by current filename
==================================================== */
const pathname = window.location.pathname;
const rawFile = pathname.split("/").pop().replace(".html", "");
const filename = rawFile === "" || rawFile === "/" ? "index" : rawFile;

for (const link of qsa("[data-page]")) {
  if (link.getAttribute("data-page") === filename) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
}

/* ====================================================
   SCROLL REVEAL — IntersectionObserver
==================================================== */
const animEls = qsa(".section-animate");

if (animEls.length > 0 && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  for (const el of animEls) {
    revealObserver.observe(el);
  }
} else {
  for (const el of animEls) {
    el.classList.add("in-view");
  }
}

/* ====================================================
   PROGRESS BARS — animate when in view (skills page)
==================================================== */
const progressBars = qsa(".progress-bar");

const animateBar = (bar) => {
  const width = bar.getAttribute("data-width") || "0";
  const pctEl = bar.closest(".skill-bar-item")
    ? bar.closest(".skill-bar-item").querySelector(".skill-percent")
    : null;

  bar.style.width = `${width}%`;

  if (pctEl) {
    const target = Number.parseInt(width, 10);
    const duration = 1200;
    let startTime = null;

    const countUp = (timestamp) => {
      if (!startTime) {
        startTime = timestamp;
      }
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      const current = Math.round(target * eased);
      pctEl.textContent = `${current}%`;
      if (progress < 1) {
        requestAnimationFrame(countUp);
      }
    };
    requestAnimationFrame(countUp);
  }
};

if (progressBars.length > 0 && "IntersectionObserver" in window) {
  const barObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          animateBar(entry.target);
          barObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.3 }
  );
  for (const bar of progressBars) {
    barObserver.observe(bar);
  }
} else {
  for (const bar of progressBars) {
    animateBar(bar);
  }
}

/* ====================================================
   CONTACT FORM VALIDATION
==================================================== */
const form = qs("#contact-form");

if (form) {
  const nameInput = qs("#name");
  const emailInput = qs("#email");
  const messageInput = qs("#message");
  const nameError = qs("#name-error");
  const emailError = qs("#email-error");
  const msgError = qs("#message-error");
  const successMsg = qs("#form-success");

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const showError = (input, errorEl, msg) => {
    input.classList.add("error");
    errorEl.textContent = msg;
  };

  const clearError = (input, errorEl) => {
    input.classList.remove("error");
    errorEl.textContent = "";
  };

  const validateName = () => {
    const val = nameInput.value.trim();
    if (!val) {
      showError(nameInput, nameError, "Please enter your full name.");
      return false;
    }
    if (val.length < 2) {
      showError(nameInput, nameError, "Name must be at least 2 characters.");
      return false;
    }
    clearError(nameInput, nameError);
    return true;
  };

  const validateEmail = () => {
    const val = emailInput.value.trim();
    if (!val) {
      showError(emailInput, emailError, "Please enter your email address.");
      return false;
    }
    if (!isValidEmail(val)) {
      showError(emailInput, emailError, "Please enter a valid email address.");
      return false;
    }
    clearError(emailInput, emailError);
    return true;
  };

  const validateMessage = () => {
    const val = messageInput.value.trim();
    if (!val) {
      showError(messageInput, msgError, "Please enter your message.");
      return false;
    }
    if (val.length < 10) {
      showError(messageInput, msgError, "Message must be at least 10 characters.");
      return false;
    }
    clearError(messageInput, msgError);
    return true;
  };

  nameInput.addEventListener("blur", validateName);
  emailInput.addEventListener("blur", validateEmail);
  messageInput.addEventListener("blur", validateMessage);

  nameInput.addEventListener("input", () => clearError(nameInput, nameError));
  emailInput.addEventListener("input", () => clearError(emailInput, emailError));
  messageInput.addEventListener("input", () => clearError(messageInput, msgError));

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameOk = validateName();
    const emailOk = validateEmail();
    const msgOk = validateMessage();

    if (nameOk && emailOk && msgOk) {
      for (const inp of qsa(".form-input", form)) {
        inp.value = "";
      }
      if (successMsg) {
        successMsg.hidden = false;
        successMsg.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => {
          successMsg.hidden = true;
        }, 6000);
      }
    } else {
      const firstErr = form.querySelector(".form-input.error");
      if (firstErr) {
        firstErr.focus();
      }
    }
  });
}
