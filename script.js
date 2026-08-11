const projects = [
  {
    id: "ocr",
    category: "ai",
    type: "AI SYSTEM",
    title: "Document intelligence with OCR",
    accent: "violet",
    summary:
      "An OCR-focused workflow designed to turn document information into usable, searchable output.",
    contribution: [
      "OCR-driven document processing",
      "AI-assisted information workflows",
      "Product-focused implementation",
    ],
    impact: "Reduced the gap between raw documents and structured decisions.",
    stack: ["OCR", "AI integration", "JavaScript"],
  },
  {
    id: "support",
    category: "ai",
    type: "ENTERPRISE TOOL",
    title: "Support response accelerator",
    accent: "amber",
    summary:
      "A support-response tool for a Tata context, oriented around helping teams move from tickets to clear next actions.",
    contribution: [
      "Response-assistance workflow",
      "Enterprise support context",
      "Operational UX",
    ],
    impact: "Made recurring support work easier to scan, prioritize, and answer.",
    stack: ["LLMs", "REST APIs", "Product design"],
  },
  {
    id: "athena",
    category: "platform",
    type: "PLATFORM WORK",
    title: "Athena experience",
    accent: "blue",
    summary: "Platform work delivered as part of a broader production software environment.",
    contribution: [
      "Frontend implementation",
      "Cross-functional collaboration",
      "Production delivery",
    ],
    impact: "Contributed to a product surface built for real users and operational constraints.",
    stack: ["React.js", "TypeScript", "APIs"],
  },
  {
    id: "web",
    category: "frontend",
    type: "LIVE WEBSITES",
    title: "Brands with a digital front door",
    accent: "green",
    summary:
      "Public-facing web experiences spanning cloud commerce and an online bakery ordering journey.",
    contribution: [
      "Website implementation",
      "Responsive frontend work",
      "Live product experiences",
    ],
    impact: "Helped brands present clearer product journeys across device sizes.",
    stack: ["React.js", "JavaScript", "CSS"],
  },
];

const experience = [
  {
    period: "2024 - PRESENT",
    role: "Software Engineer / Frontend Developer",
    org: "AppGallop",
    detail:
      "Contributing to cloud commerce and marketplace product experiences, with frontend engineering and AI integration work.",
  },
  {
    period: "2023 - 2024",
    role: "Team Lead",
    org: "Excelerate",
    detail:
      "Led collaborative delivery work, balancing team coordination with building a clear, usable outcome.",
  },
  {
    period: "SELECTED PRACTICE",
    role: "AI + OCR product projects",
    org: "Independent / project work",
    detail:
      "Explored applied AI, OCR, and workflow tools where the experience has to be understandable as well as technically capable.",
  },
];

const stacks = {
  frontend: {
    label: "Frontend systems",
    tools: "React.js / TypeScript / JavaScript / HTML / CSS",
    detail:
      "Builds responsive, accessible interfaces with reusable UI patterns and product-focused interaction states.",
  },
  backend: {
    label: "Application and API",
    tools: "Java / Spring Boot / REST APIs / MySQL",
    detail:
      "Comfortable connecting frontend surfaces to APIs, data models, and backend workflows.",
  },
  ai: {
    label: "AI and automation",
    tools: "LLMs / OCR / AI-assisted workflows",
    detail:
      "Uses AI where it helps people move faster through documents, support tasks, or repetitive decisions.",
  },
  delivery: {
    label: "Delivery",
    tools: "Git / Postman / Agile collaboration",
    detail:
      "Works with version control, API testing, and team delivery practices to keep product work practical.",
  },
};

const profiles = {
  github: "",
  linkedin: "",
};

let activeFilter = "all";
let activeProjectIndex = 0;

const projectGrid = document.querySelector("#projectGrid");
const timeline = document.querySelector("#timeline");
const stackList = document.querySelector("#stackList");
const stackDetail = document.querySelector("#stackDetail");
const projectDialog = document.querySelector("#projectDialog");
const commandDialog = document.querySelector("#commandDialog");
const dialogContent = document.querySelector("#dialogContent");

function projectCard(project, index) {
  return `
    <button class="project ${project.accent}" data-project="${project.id}" style="--delay:${index * 80}ms">
      <div>
        <span>${String(index + 1).padStart(2, "0")} / ${project.type}</span>
        <b aria-hidden="true">^</b>
      </div>
      <h3>${project.title}</h3>
      <p>${project.stack.join(" / ")}</p>
      <div class="project-visual ${project.id}" aria-hidden="true"><i></i><i></i><i></i></div>
    </button>
  `;
}

function renderProjects() {
  const visibleProjects = projects.filter(
    (project) => activeFilter === "all" || project.category === activeFilter,
  );

  projectGrid.innerHTML = visibleProjects.map(projectCard).join("");

  projectGrid.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.project));
    button.addEventListener("pointermove", tiltProject);
    button.addEventListener("pointerleave", resetTilt);
  });
}

function openProject(projectId) {
  activeProjectIndex = projects.findIndex((project) => project.id === projectId);
  renderDialog();
  projectDialog.showModal();
}

function renderDialog() {
  const project = projects[activeProjectIndex];
  dialogContent.innerHTML = `
    <p class="eyebrow">${project.type}</p>
    <h2 id="dialogTitle">${project.title}</h2>
    <p class="dialog-summary">${project.summary}</p>
    <div class="dialog-columns">
      <div>
        <small>CONTRIBUTION</small>
        ${project.contribution.map((item) => `<p>- ${item}</p>`).join("")}
      </div>
      <div>
        <small>TOOLKIT</small>
        <p class="tag-list">${project.stack.map((item) => `<span>${item}</span>`).join("")}</p>
      </div>
    </div>
    <p class="impact"><strong>Outcome:</strong> ${project.impact}</p>
    <div class="dialog-actions">
      <button type="button" data-step="-1">Previous</button>
      <button type="button" data-step="1">Next</button>
    </div>
    <p class="disclaimer">Project information is based on the supplied resume. Private implementation details are intentionally not published.</p>
  `;

  dialogContent.querySelectorAll("[data-step]").forEach((button) => {
    button.addEventListener("click", () => {
      const step = Number(button.dataset.step);
      activeProjectIndex = (activeProjectIndex + step + projects.length) % projects.length;
      renderDialog();
    });
  });
}

function tiltProject(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 5}deg)`;
}

function resetTilt(event) {
  event.currentTarget.style.transform = "";
}

function renderTimeline() {
  timeline.innerHTML = experience
    .map(
      (item, index) => `
        <article class="timeline-item">
          <p>${item.period}</p>
          <div>
            <span>0${index + 1}</span>
            <h3>${item.role}</h3>
            <h4>${item.org}</h4>
            <p>${item.detail}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderStacks(activeKey = "frontend") {
  stackList.innerHTML = Object.entries(stacks)
    .map(
      ([key, stack], index) => `
        <button class="stack-row ${key === activeKey ? "active" : ""}" type="button" data-stack="${key}">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <strong>${stack.label}</strong>
          <i>${stack.tools}</i>
        </button>
      `,
    )
    .join("");

  activateStack(activeKey);

  stackList.querySelectorAll("[data-stack]").forEach((row) => {
    row.addEventListener("click", () => activateStack(row.dataset.stack));
  });
}

function activateStack(key) {
  stackList.querySelectorAll(".stack-row").forEach((item) => {
    item.classList.toggle("active", item.dataset.stack === key);
  });

  document.querySelectorAll(".skill-orbit [data-stack]").forEach((item) => {
    item.classList.toggle("active", item.dataset.stack === key);
  });

  document.querySelector(".skill-orbit").dataset.mode = key;
  updateStackDetail(key);
}

function updateStackDetail(key) {
  const stack = stacks[key];
  stackDetail.innerHTML = `
    <p class="eyebrow">CURRENT FOCUS</p>
    <h3>${stack.label}</h3>
    <p>${stack.detail}</p>
  `;
}

function updateSocialLinks() {
  const links = [
    { selector: "#githubLink", value: profiles.github, label: "GitHub" },
    { selector: "#linkedinLink", value: profiles.linkedin, label: "LinkedIn" },
  ];

  links.forEach(({ selector, value, label }) => {
    const link = document.querySelector(selector);
    if (value) {
      link.href = value;
      link.target = "_blank";
      link.rel = "noreferrer";
      return;
    }

    link.href = "#contact";
    link.classList.add("disabled-link");
    link.setAttribute("aria-label", `${label} link pending`);
    link.title = "Add the verified profile URL in script.js before publishing.";
  });
}

function updateScrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
  document.querySelector(".scroll-progress").style.width = `${progress}%`;
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 },
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function setupCopyEmail() {
  const button = document.querySelector(".copy-email");
  const status = document.querySelector("#copyStatus");
  const email = "Maheksehgal2805@gmail.com";

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = "Email copied.";
    } catch {
      status.textContent = email;
    }

    window.setTimeout(() => {
      status.textContent = "";
    }, 2200);
  });
}

function setupThemeToggle() {
  const button = document.querySelector(".theme-toggle");
  const storedTheme = localStorage.getItem("portfolio-theme");

  if (storedTheme === "light") {
    document.body.classList.add("light-mode");
  }

  button.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    localStorage.setItem(
      "portfolio-theme",
      document.body.classList.contains("light-mode") ? "light" : "dark",
    );
  });
}

function setupDialogs() {
  document.querySelectorAll(".close").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });

  document.querySelector(".palette-open").addEventListener("click", () => commandDialog.showModal());
  document.querySelectorAll(".command-options a").forEach((link) => {
    link.addEventListener("click", () => commandDialog.close());
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      commandDialog.showModal();
    }
  });
}

function setupFilters() {
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects();
    });
  });
}

function setupCursorGlow() {
  const glow = document.querySelector(".cursor-glow");
  document.addEventListener("pointermove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  });
}

renderProjects();
renderTimeline();
renderStacks();
updateSocialLinks();
setupFilters();
setupDialogs();
setupReveal();
setupCopyEmail();
setupThemeToggle();
setupCursorGlow();
updateScrollProgress();

document.querySelectorAll(".skill-orbit [data-stack]").forEach((node) => {
  node.addEventListener("click", () => activateStack(node.dataset.stack));
});

document.querySelector("#year").textContent = new Date().getFullYear();
window.addEventListener("scroll", updateScrollProgress, { passive: true });
