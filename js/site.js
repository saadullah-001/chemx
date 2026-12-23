const finishes = [
  {
    name: "European oak",
    copy: "A calm, light oak for lounges and bedrooms. The grain stays readable in Lahore daylight, and the matte finish stands up to dust and daily traffic.",
    thick: "14 mm",
    wear: "AC5",
    best: "Lounges",
    img: "images/wood.jpg",
    alt: "Light oak floor running through a bright hallway",
    tone: "#c6a36a"
  },
  {
    name: "Smoked walnut",
    copy: "A deeper board for rooms with heavier furniture. The tone hides everyday scuffs and gives white walls a finished edge.",
    thick: "14 mm",
    wear: "AC5",
    best: "Family rooms",
    img: "images/stone.jpg",
    alt: "Dark hardwood floor in a furnished living room",
    tone: "#4a3428"
  },
  {
    name: "Warm timber",
    copy: "A mid-tone wood for open plans, so the lounge, dining, and kitchen share one continuous floor.",
    thick: "15 mm",
    wear: "AC4",
    best: "Open plans",
    img: "images/living.jpg",
    alt: "Warm wood floor in a sunlit living room",
    tone: "#8a5a32"
  },
  {
    name: "Stone porcelain",
    copy: "Large-format porcelain for kitchens, baths, and ground floors. It takes mopping, humidity, and the grit that comes in from the street.",
    thick: "9 mm",
    wear: "PEI 5",
    best: "Wet rooms",
    img: "images/bath.jpg",
    alt: "Large dark porcelain tiles in a modern bathroom",
    tone: "#3e4550"
  },
  {
    name: "Pale oak",
    copy: "A lighter board when you want the room to feel taller. The matte lacquer keeps afternoon glare down.",
    thick: "12 mm",
    wear: "AC4",
    best: "Bedrooms",
    img: "images/darkwood.jpg",
    alt: "Pale oak floor in a light living room",
    tone: "#e2cba6"
  }
];

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("chemx-theme", theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#f3efe6" : "#0c0e12");
  const btn = document.querySelector(".theme-btn");
  if (!btn) return;
  const word = btn.querySelector(".theme-word");
  if (word) word.textContent = theme === "dark" ? "Dark" : "Light";
  btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
}

function bindTheme() {
  const btn = document.querySelector(".theme-btn");
  if (!btn) return;
  applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });
}

function bindMenu() {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".nav-links");
  if (!burger || !nav) return;
  const close = () => {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
  };
  burger.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

function markNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === page) link.setAttribute("aria-current", "page");
  });
}

function bindReveal() {
  const nodes = document.querySelectorAll("[data-reveal]");
  if (!nodes.length || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-in"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
  nodes.forEach((node) => observer.observe(node));
}

function bindCounters() {
  const nodes = document.querySelectorAll("[data-count]");
  if (!nodes.length) return;
  const run = (node) => {
    const target = Number(node.dataset.count);
    const suffix = node.dataset.suffix || "";
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / 1100);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!("IntersectionObserver" in window)) {
    nodes.forEach(run);
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      run(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.6 });
  nodes.forEach((node) => observer.observe(node));
}

function bindTabs() {
  document.querySelectorAll("[data-tabs]").forEach((root) => {
    const buttons = root.querySelectorAll("[data-tab]");
    const panels = root.querySelectorAll("[data-panel]");
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((item) => item.classList.remove("is-on"));
        panels.forEach((panel) => panel.classList.remove("is-on"));
        button.classList.add("is-on");
        button.setAttribute("aria-selected", "true");
        buttons.forEach((item) => item.setAttribute("aria-selected", item === button ? "true" : "false"));
        root.querySelector(`[data-panel="${button.dataset.tab}"]`).classList.add("is-on");
      });
    });
  });
}

function bindFilters() {
  const bar = document.querySelector("[data-filters]");
  if (!bar) return;
  const buttons = bar.querySelectorAll("button");
  const cards = document.querySelectorAll("[data-cat]");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => {
        item.classList.remove("is-on");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("is-on");
      button.setAttribute("aria-pressed", "true");
      const filter = button.dataset.filter;
      cards.forEach((card) => {
        const cats = card.dataset.cat.split(" ");
        card.classList.toggle("is-out", filter !== "all" && !cats.includes(filter));
      });
    });
  });
}

function mountStudio() {
  const root = document.querySelector("[data-studio]");
  if (!root) return;
  const name = root.querySelector("[data-finish-name]");
  const copy = root.querySelector("[data-finish-copy]");
  const thick = root.querySelector("[data-finish-thick]");
  const wear = root.querySelector("[data-finish-wear]");
  const best = root.querySelector("[data-finish-best]");
  const img = root.querySelector("[data-finish-img]");
  const swatches = root.querySelector("[data-swatches]");

  const paint = (finish, animate) => {
    const apply = () => {
      name.textContent = finish.name;
      copy.textContent = finish.copy;
      thick.textContent = finish.thick;
      wear.textContent = finish.wear;
      best.textContent = finish.best;
      img.src = finish.img;
      img.alt = finish.alt;
      img.style.opacity = "1";
    };
    if (!animate) {
      apply();
      return;
    }
    img.style.opacity = "0";
    window.setTimeout(apply, 180);
  };

  finishes.forEach((finish, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "swatch" + (index === 0 ? " is-on" : "");
    button.style.background = finish.tone;
    button.setAttribute("aria-label", finish.name);
    button.addEventListener("click", () => {
      swatches.querySelectorAll(".swatch").forEach((item) => item.classList.remove("is-on"));
      button.classList.add("is-on");
      paint(finish, true);
    });
    swatches.appendChild(button);
  });
  paint(finishes[0], false);
}

function gmailComposeUrl(payload) {
  const lines = [
    "Name: " + (payload.name || ""),
    "Phone: " + (payload.phone || ""),
    "Email: " + (payload.email || "Not given"),
    "Area: " + (payload.area || ""),
    "Service: " + (payload.service || ""),
    "Property: " + (payload.property || "Not given"),
    "",
    payload.note || "No extra note."
  ];
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: "chemx70@gmail.com",
    su: "Chemx visit request — " + (payload.service || "Lahore"),
    body: lines.join("\n")
  });
  return "https://mail.google.com/mail/?" + params.toString();
}

function bindForms() {
  document.querySelectorAll(".quote-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let valid = true;
      form.querySelectorAll("[required]").forEach((field) => {
        const wrap = field.closest(".field");
        let message = "";
        if (!field.value.trim()) message = "Add this so we can reach you.";
        if (field.name === "phone") {
          const digits = field.value.replace(/\D/g, "");
          if (digits.length < 10) message = "Enter a phone number we can call.";
        }
        wrap.classList.toggle("is-error", Boolean(message));
        const err = wrap.querySelector(".err");
        if (err && message) err.textContent = message;
        if (message) valid = false;
      });
      const email = form.querySelector('[name="email"]');
      if (email && email.value.trim() && !email.value.includes("@")) {
        const wrap = email.closest(".field");
        wrap.classList.add("is-error");
        const err = wrap.querySelector(".err");
        if (err) err.textContent = "Enter an email address, or leave it blank.";
        valid = false;
      }
      if (!valid) {
        const first = form.querySelector(".is-error input, .is-error select, .is-error textarea");
        if (first) first.focus();
        return;
      }

      const payload = Object.fromEntries(new FormData(form).entries());
      const url = gmailComposeUrl(payload);
      window.open(url, "_blank");
      const success = form.nextElementSibling;
      const link = success ? success.querySelector("[data-gmail]") : null;
      if (link) link.href = url;
      form.hidden = true;
      if (success) success.hidden = false;
    });
  });
}

function bindScroll() {
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    const root = document.documentElement;
    const max = root.scrollHeight - root.clientHeight;
    root.style.setProperty("--scroll", max > 0 ? String(root.scrollTop / max) : "0");
    if (header) header.classList.toggle("is-scrolled", root.scrollTop > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

bindTheme();
bindMenu();
markNav();
bindReveal();
bindCounters();
bindTabs();
bindFilters();
mountStudio();
bindForms();
bindScroll();
