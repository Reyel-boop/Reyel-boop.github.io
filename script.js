// Your websites. To add one, copy a block and change the details.
// category: "learning" | "school" | "business". Leave code empty ("") for private code.
const projects = [
  {
    name: "Momo Smart",
    description: "Learning management system used in my classes: courses, quizzes, timed exams, learning games, DepEd grading and report cards, plus a free public library of 300+ lessons.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    category: "learning",
    icon: "icons/momo-smart.png",
    live: "https://www.momo-smart.com",
    code: "https://github.com/Reyel-boop/momo-smart",
    featured: true,
  },
  {
    name: "Aral Code",
    description: "Free coding lessons in Taglish for Filipino students: 16 courses and 305 lessons with live Try-it editors, runnable SQL and quizzes.",
    tags: ["JavaScript", "Static site", "Vercel"],
    category: "learning",
    icon: "icons/aral-code.svg",
    live: "https://www.aralcode.com",
    code: "",
    featured: true,
  },
  {
    name: "Aral Telecom",
    description: "Sister site of Aral Code for TLE Contact Center Services: 8 courses, 77 lessons, sample call transcripts and practice tools.",
    tags: ["JavaScript", "Static site", "Vercel"],
    category: "learning",
    icon: "icons/tle.svg",
    live: "https://aral-telecom.vercel.app",
    code: "",
  },
  {
    name: "Tuon",
    description: "Bite-size Spanish, French, Japanese and Cebuano lessons. Installable web app; progress is saved in the browser.",
    tags: ["JavaScript", "PWA"],
    category: "learning",
    icon: "icons/tuon.svg",
    live: "https://reyel-boop.github.io/tuon/",
    code: "https://github.com/Reyel-boop/tuon",
  },
  {
    name: "Contact Center Review Quiz",
    description: "TLE 9 first-term review quiz for Contact Center Services.",
    tags: ["HTML", "JavaScript"],
    category: "learning",
    icon: "icons/tle.svg",
    live: "https://reyel-boop.github.io/TLE91stTerm/",
    code: "https://github.com/Reyel-boop/TLE91stTerm",
  },
  {
    name: "CSS Basics Review Quiz",
    description: "TLE 10 first-term review quiz on CSS basics.",
    tags: ["HTML", "JavaScript"],
    category: "learning",
    icon: "icons/tle.svg",
    live: "https://reyel-boop.github.io/TLE101stermReview/",
    code: "https://github.com/Reyel-boop/TLE101stermReview",
  },
  {
    name: "SVNHS School Hub",
    description: "All of San Vicente NHS's systems in one place: Aral Math, Aral Read, enrollment, cashiering, accounting, clinic, guidance and HR.",
    tags: ["JavaScript", "Vercel"],
    category: "school",
    icon: "icons/school-hub.png",
    live: "https://school-hub-ten-orcin.vercel.app",
    code: "https://github.com/Reyel-boop/school-hub",
    featured: true,
  },
  {
    name: "BLESS PRAISE Portal",
    description: "Awards and monitoring portal for San Vicente NHS: uploaded records, scoreboard, reports and certificates.",
    tags: ["JavaScript", "Firebase"],
    category: "school",
    icon: "icons/bless-praise.png",
    live: "https://reyel-boop.github.io/bless-praise-portal/",
    code: "https://github.com/Reyel-boop/bless-praise-portal",
  },
  {
    name: "ILAW Assist",
    description: "Demo that drafts DepEd lesson plans in the ILAW format.",
    tags: ["JavaScript", "AI"],
    category: "school",
    icon: "icons/ilaw-assist.svg",
    live: "https://reyel-boop.github.io/ilaw-assist-demo/",
    code: "https://github.com/Reyel-boop/ilaw-assist-demo",
  },
  {
    name: "CampusShield Pro",
    description: "Landing page for a campus gate and student log system.",
    tags: ["HTML", "CSS"],
    category: "school",
    icon: "icons/campusshield.png",
    live: "https://reyel-boop.github.io/campusshieldprolandingpage/",
    code: "https://github.com/Reyel-boop/campusshieldprolandingpage",
  },
  {
    name: "SVNHS Senior High Strands",
    description: "Enrollment page that introduces San Vicente NHS's Senior High School strands.",
    tags: ["HTML", "CSS"],
    category: "school",
    icon: "icons/enrollment.svg",
    live: "https://reyel-boop.github.io/svenroll/",
    code: "https://github.com/Reyel-boop/svenroll",
  },
  {
    name: "PickleSlot",
    description: "Pickleball court booking for many venues: players, venue owners and staff, GCash payments, an open-play queue and a try-it demo mode.",
    tags: ["Next.js", "PostgreSQL", "Vercel"],
    category: "business",
    icon: "icons/pickleslot.svg",
    live: "https://pickleslot.vercel.app",
    code: "",
    featured: true,
  },
  {
    name: "Hatod Bai!",
    description: "Ride-hailing and padala app: motorcycle, pedicab, car and delivery bookings.",
    tags: ["Web app", "Vercel"],
    category: "business",
    icon: "icons/hatod-bai.svg",
    live: "https://hatod-bai.vercel.app",
    code: "",
  },
  {
    name: "Valiant Cashbook",
    description: "Cash-flow and cashbook system for a client, with a 5-day online trial.",
    tags: ["HTML", "JavaScript"],
    category: "business",
    icon: "icons/valiant-cashbook.png",
    live: "https://reyel-boop.github.io/valiant-cashbook-trial/",
    code: "https://github.com/Reyel-boop/valiant-cashbook-trial",
  },
  {
    name: "Queue Desk",
    description: "Customer service CRM simulation for practicing ticket queues and customer records.",
    tags: ["HTML", "JavaScript"],
    category: "business",
    icon: "",
    live: "https://reyel-boop.github.io/tele/",
    code: "https://github.com/Reyel-boop/tele",
  },
  {
    name: "Zoho Guide",
    description: "Step-by-step guide to using Zoho.",
    tags: ["HTML"],
    category: "business",
    icon: "",
    live: "https://reyel-boop.github.io/ZOHOGuide/",
    code: "https://github.com/Reyel-boop/ZOHOGuide",
  },
];

const labels = { learning: "Learning", school: "School systems", business: "Business & apps" };
const grid = document.getElementById("project-grid");

function host(url) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function iconHtml(p) {
  if (p.icon) return `<img class="icon" src="${p.icon}" alt="" width="44" height="44" loading="lazy">`;
  return `<span class="icon letter" aria-hidden="true">${p.name[0]}</span>`;
}

function renderProjects(filter) {
  const shown = projects.filter((p) => filter === "all" || p.category === filter);
  grid.innerHTML = shown
    .map(
      (p) => `
      <article class="card${p.featured ? " featured" : ""}">
        <div class="card-head">
          ${iconHtml(p)}
          <div>
            <h3>${p.name}</h3>
            <span class="cat">${labels[p.category]}</span>
          </div>
        </div>
        <p>${p.description}</p>
        <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        <div class="links">
          <a href="${p.live}" target="_blank" rel="noopener">${host(p.live)} ↗</a>
          ${p.code ? `<a class="code" href="${p.code}" target="_blank" rel="noopener">Code</a>` : ""}
        </div>
      </article>`
    )
    .join("");
}

// Filter buttons with counts
document.querySelectorAll(".chip").forEach((chip) => {
  const f = chip.dataset.filter;
  const n = projects.filter((p) => f === "all" || p.category === f).length;
  chip.insertAdjacentHTML("beforeend", ` <span class="count">${n}</span>`);
  chip.addEventListener("click", () => {
    document.querySelector(".chip.active").classList.remove("active");
    chip.classList.add("active");
    renderProjects(f);
  });
});

document.getElementById("site-count").textContent = projects.length;

// Light/dark theme, remembered between visits
const root = document.documentElement;
const saved = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
root.dataset.theme = saved || (prefersDark ? "dark" : "light");

document.getElementById("theme-toggle").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProjects("all");
