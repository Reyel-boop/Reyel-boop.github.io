// Your websites. To add one, copy a block and change the details.
// category: "learning" | "school" | "business". Leave code empty ("") for private code.
const projects = [
  {
    name: "Momo Smart",
    description: "Learning management system for schools: courses, quizzes, timed exams, learning games, DepEd grading and report cards, plus a free public library of 300+ lessons.",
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
    name: "Aral Math",
    description: "ARAL Math for Grades 7–10: help the Bilang Monsters by mastering lessons that follow the ARAL worksheets. Coins, stars and a buddy to dress up; class progress and printable sheets for teachers.",
    tags: ["Game-based", "JavaScript", "AskReyel app"],
    category: "learning",
    icon: "",
    grad: "#06b6d4,#4338ca",
    live: "https://school-hub-ten-orcin.vercel.app/aralmath/",
    featured: true,
    code: "https://github.com/Reyel-boop/school-hub",
  },
  {
    name: "Aral Reading",
    description: "ARAL Reading for Grades 7–10: short stories read line by line with a narrator, comprehension questions, and class progress for teachers.",
    tags: ["Game-based", "JavaScript", "AskReyel app"],
    category: "learning",
    icon: "",
    grad: "#ec4899,#9d174d",
    live: "https://school-hub-ten-orcin.vercel.app/aralread/",
    featured: true,
    code: "https://github.com/Reyel-boop/school-hub",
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
    name: "AskReyel (SVNHS School Hub)",
    description: "One sign-in for all of San Vicente NHS's systems, with Reyel, a friendly AI companion. Opens Momo, Tuon, Aral Math, Aral Reading and the school apps below. Installable on phones.",
    tags: ["JavaScript", "Vercel"],
    category: "school",
    icon: "icons/school-hub.png",
    live: "https://school-hub-ten-orcin.vercel.app",
    code: "https://github.com/Reyel-boop/school-hub",
    featured: true,
  },
  {
    name: "Enrollment System",
    description: "Online enrollment: learners or parents fill out the form, the Registrar checks requirements and assigns sections, and advisers get their class lists.",
    tags: ["AskReyel app", "JavaScript"],
    category: "school",
    icon: "",
    grad: "#a855f7,#6b21a8",
    live: "https://school-hub-ten-orcin.vercel.app/enrollment/",
    code: "https://github.com/Reyel-boop/school-hub",
  },
  {
    name: "Registrar",
    description: "Document requests: Form 137 (SF10), report card copies, certificates of enrollment and graduation, diplomas and CAV, with a release logbook.",
    tags: ["AskReyel app", "JavaScript"],
    category: "school",
    icon: "",
    grad: "#d946ef,#86198f",
    live: "https://school-hub-ten-orcin.vercel.app/registrar/",
    code: "https://github.com/Reyel-boop/school-hub",
  },
  {
    name: "ID System",
    description: "School IDs: students and staff apply with a photo, the ID Office approves and prints cards with QR codes, and guards can verify any ID.",
    tags: ["AskReyel app", "JavaScript"],
    category: "school",
    icon: "",
    grad: "#64748b,#1e293b",
    live: "https://school-hub-ten-orcin.vercel.app/idsystem/",
    code: "https://github.com/Reyel-boop/school-hub",
  },
  {
    name: "E-Guidance",
    description: "Guidance Office: teacher referrals, counseling and Good Moral Certificate requests, session scheduling and private counselor notes.",
    tags: ["AskReyel app", "JavaScript"],
    category: "school",
    icon: "",
    grad: "#10b981,#0f766e",
    live: "https://school-hub-ten-orcin.vercel.app/guidance/",
    code: "https://github.com/Reyel-boop/school-hub",
  },
  {
    name: "E-Clinic",
    description: "School clinic: clinic passes, visit logs with vital signs, learner health profiles and allergies, and medicine stock.",
    tags: ["AskReyel app", "JavaScript"],
    category: "school",
    icon: "",
    grad: "#0ea5e9,#0c4a6e",
    live: "https://school-hub-ten-orcin.vercel.app/clinic/",
    code: "https://github.com/Reyel-boop/school-hub",
  },
  {
    name: "ICT Concerns",
    description: "Report computer, internet, printer or account problems. Each concern gets a ticket number and the ICT admin updates its status.",
    tags: ["AskReyel app", "JavaScript"],
    category: "school",
    icon: "",
    grad: "#f43f5e,#9f1239",
    live: "https://school-hub-ten-orcin.vercel.app/ict/",
    code: "https://github.com/Reyel-boop/school-hub",
  },
  {
    name: "Teacher Tools",
    description: "ILAW lesson plan maker, a PowerPoint maker that downloads a real .pptx, and a live quiz game with a join code and leaderboard.",
    tags: ["AskReyel app", "JavaScript"],
    category: "school",
    icon: "",
    grad: "#eab308,#a16207",
    live: "https://school-hub-ten-orcin.vercel.app/teachertools/",
    code: "https://github.com/Reyel-boop/school-hub",
  },
  {
    name: "IPCR · LAC · Test Bank",
    description: "Teacher performance and growth: IPCR with self and rater ratings, LAC sessions with attendance and certificates, and a shared test bank with item analysis.",
    tags: ["AskReyel app", "JavaScript"],
    category: "school",
    icon: "",
    grad: "#ec4899,#831843",
    live: "https://school-hub-ten-orcin.vercel.app/rpms/",
    code: "https://github.com/Reyel-boop/school-hub",
  },
  {
    name: "Accounting System",
    description: "School finances: MOOE, canteen and other funds; collections and disbursements; fund requests with Principal approval; and monthly cash-flow reports.",
    tags: ["AskReyel app", "JavaScript"],
    category: "school",
    icon: "",
    grad: "#6366f1,#312e81",
    live: "https://school-hub-ten-orcin.vercel.app/accounting/",
    code: "https://github.com/Reyel-boop/school-hub",
  },
  {
    name: "Cashiering System",
    description: "Official receipts (cash, GCash, bank), end-of-day closing, and remittances sent straight to the Accounting System.",
    tags: ["AskReyel app", "JavaScript"],
    category: "school",
    icon: "",
    grad: "#22c55e,#14532d",
    live: "https://school-hub-ten-orcin.vercel.app/cashiering/",
    code: "https://github.com/Reyel-boop/school-hub",
  },
  {
    name: "HR",
    description: "Human resources: employee 201 files, leave applications with Principal approval, leave credits, Certificates of Employment and Service Records.",
    tags: ["AskReyel app", "JavaScript"],
    category: "school",
    icon: "",
    grad: "#14b8a6,#134e4a",
    live: "https://school-hub-ten-orcin.vercel.app/hr/",
    code: "https://github.com/Reyel-boop/school-hub",
  },
  {
    name: "Property Inventory System",
    description: "Property custodian system: school equipment and supplies, property numbers and labels, issuance to employees, and inventory reports.",
    tags: ["Web app", "Vercel"],
    category: "school",
    icon: "icons/property-inventory.svg",
    live: "https://svnhs-property.vercel.app",
    code: "",
  },
  {
    name: "JHS Lab Kiosk",
    description: "Computer lab kiosk: learners time in and out of the JHS computer lab, and teachers see who used which PC and when.",
    tags: ["Web app", "Vercel"],
    category: "school",
    icon: "",
    grad: "#3b82f6,#1d4ed8",
    live: "https://jhs-complab.vercel.app",
    code: "",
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
    description: "Campus safety: QR entry terminal at the gate, learner attendance and SF2, parent messaging, an emergency console and an audit log. (The free server may take a minute to wake up.)",
    tags: ["Web app", "Render"],
    category: "school",
    icon: "icons/campusshield.png",
    live: "https://campusshieldpro.onrender.com",
    code: "https://reyel-boop.github.io/campusshieldprolandingpage/",
    codeLabel: "Landing page",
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
    name: "Loan Tracker",
    description: "Tracks loans, balances and late payments, with automatic reminders before and after the due date. Demo with sample data only; no real emails are sent.",
    tags: ["JavaScript", "Automation", "Demo"],
    category: "business",
    icon: "",
    grad: "#1f5eff,#1d2433",
    live: "https://reyel-boop.github.io/loan-tracker-demo/",
    code: "https://github.com/Reyel-boop/loan-tracker-demo",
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
    name: "Fondly",
    description: "Personal money app with a squirrel buddy: a money pot for cash-in, spending breakdowns, a smart coach, goals, bills and debt tracking, and a ₱199 Premium unlock via GCash, QR Ph or card.",
    tags: ["JavaScript", "PWA", "Vercel"],
    category: "business",
    icon: "icons/fondly.png",
    live: "https://fondly-seven.vercel.app",
    code: "https://github.com/Reyel-boop/fondly",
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
  const bg = p.grad ? ` style="background:linear-gradient(135deg,${p.grad})"` : "";
  return `<span class="icon letter"${bg} aria-hidden="true">${p.name[0]}</span>`;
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
          ${p.code ? `<a class="code" href="${p.code}" target="_blank" rel="noopener">${p.codeLabel || "Code"}</a>` : ""}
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
