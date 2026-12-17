/* ===== Content config — edit here only. null = hidden or disabled. ===== */
const SITE = {
  github: "https://github.com/tousibhasnat",
  linkedin: "https://www.linkedin.com/in/tousibhasnat/",
  email: "tousibhasnat@gmail.com",
  resumeUrl: "https://drive.google.com/drive/folders/1DINwCZaAcMapMGtsNA8njhnc1MBDsOr7?usp=sharing",
  openToInternships: true,
  profileImage: "assets/profile.jpg",
  skills: [
    { group: "Programming languages", items: [{n:"C"},{n:"C++"},{n:"Dart"}] },
    { group: "Core concepts", items: [{n:"OOP"},{n:"Data Structures",focus:true}] },
    { group: "Tools", items: [{n:"Git & GitHub"},{n:"VS Code"}] }
  ],
  projects: [
    { title: "Task Manager App",
      /* Edit after the repo README is written. Do not add features that are not in the code. */
      description: "A Flutter task manager app that demonstrates state management with the Provider package.",
      tags: ["Flutter","Dart","Provider"], cat: "Dart",
      repo: "https://github.com/tousibhasnat/Task-Manager-app",
      live: null, screenshots: [], highlights: [] },
    { title: "Student Attendance Tracker",
      /* Edit after the repo README is written. Do not add features that are not in the code. */
      description: "A Flutter app for tracking student attendance, built with Provider for state management.",
      tags: ["Flutter","Dart","Provider"], cat: "Dart",
      repo: "https://github.com/tousibhasnat/Student-Attendance-Tracker",
      live: null, screenshots: [], highlights: [] },
    { title: "Blood Request System",
      description: "A C++ project for managing blood requests, built while learning OOP.",
      tags: ["C++","OOP"], cat: "C++",
      repo: null, live: null, screenshots: [], highlights: [] },
    { title: "Wallo — Expense Tracker",
      description: "An income and expense tracker app, built while learning Dart.",
      tags: ["Dart"], cat: "Dart",
      repo: null, live: null, screenshots: [], highlights: [] }
  ]
};

const ok = u => typeof u === "string" && u.trim() && u.trim() !== "#";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const NEW = '<span class="sr"> (opens in new tab)</span>';
const ICON = {
  gh: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.500.1-3.100 0 0 1-.3 3.200 1.200a11 11 0 0 1 5.800 0C17.300 4.900 18.300 5.200 18.300 5.200c.6 1.600.2 2.800.1 3.100.8.8 1.200 1.800 1.200 3.100 0 4.400-2.700 5.400-5.300 5.700.4.4.8 1.100.8 2.200v3.200c0 .3.2.7.8.6A11.500 11.500 0 0 0 23.500 12 11.500 11.500 0 0 0 12 .5z"/></svg>',
  li: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 20.5h-3.600v-5.600c0-1.300 0-3-1.800-3s-2.100 1.400-2.100 2.900v5.700H9.300V9h3.400v1.600h.1c.5-.9 1.600-1.800 3.400-1.800 3.600 0 4.300 2.400 4.300 5.500v6.200zM5.300 7.400a2.100 2.100 0 1 1 0-4.200 2.100 2.100 0 0 1 0 4.200zM7.100 20.500H3.600V9h3.500v11.500zM22.200 0H1.800C.8 0 0 .8 0 1.700v20.600c0 .9.8 1.700 1.800 1.700h20.400c1 0 1.800-.8 1.800-1.700V1.700C24 .8 23.200 0 22.200 0z"/></svg>',
  mail: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h20v14H2V5zm2 2v.5l8 5.500 8-5.500V7H4zm16 3-8 5.500L4 10v7h16v-7z"/></svg>'
};
const SECTIONS = [["about","About"],["skills","Skills"],["projects","Projects"],["education","Education"],["contact","Contact"]];

/* nav */
const navLinks = SECTIONS.map(([id,l]) => `<a href="#${id}">${l}</a>`);
document.getElementById("dnav").innerHTML = navLinks.map(a => `<li>${a}</li>`).join("");
document.getElementById("mnav").innerHTML = navLinks.join("");
const btn = document.getElementById("menuBtn"), mnav = document.getElementById("mnav");
const closeMenu = (refocus) => { mnav.classList.remove("open"); btn.setAttribute("aria-expanded","false"); if (refocus) btn.focus(); };
btn.addEventListener("click", () => { const o = mnav.classList.toggle("open"); btn.setAttribute("aria-expanded", String(o)); });
mnav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && mnav.classList.contains("open")) closeMenu(true); });

/* scroll-spy */
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) document.querySelectorAll("nav a[href^='#']").forEach(a => {
    if (a.getAttribute("href") === "#" + e.target.id) a.setAttribute("aria-current","location"); else a.removeAttribute("aria-current");
  });
}), { rootMargin: "-45% 0px -50% 0px" });
SECTIONS.forEach(([id]) => spy.observe(document.getElementById(id)));

/* hero */
if (!SITE.openToInternships) document.getElementById("status").remove();
const gh = document.getElementById("ghHero"); gh.href = SITE.github;
if (ok(SITE.profileImage)) {
  const t = document.getElementById("tag");
  t.classList.add("photo");
  t.innerHTML = `<img src="${esc(SITE.profileImage)}" alt="Photo of Mohammed Tousib Hasnat" width="96" height="96">`;
  const cc = document.querySelector(".codecard");
  cc.removeAttribute("aria-hidden");
  cc.querySelector(".cbar").setAttribute("aria-hidden", "true");
  cc.querySelector("pre").setAttribute("aria-hidden", "true");
}
document.getElementById("resumeSlot").innerHTML = ok(SITE.resumeUrl)
  ? `<a class="btn ghost" href="${esc(SITE.resumeUrl)}" target="_blank" rel="noopener noreferrer">Get My Resume${NEW}</a>`
  : `<button class="btn ghost" type="button" aria-disabled="true" title="Resume coming soon">Resume coming soon</button>`;
document.querySelector("[aria-disabled=true]")?.addEventListener("click", e => e.preventDefault());

/* skills */
document.getElementById("skillGrid").innerHTML = SITE.skills.map(g =>
  `<div class="card"><h3>${esc(g.group)}</h3><ul class="chips">${g.items.map(i =>
    `<li>${esc(i.n)}${i.focus ? "<small>Current focus</small>" : ""}</li>`).join("")}</ul></div>`).join("");

/* projects */
const CATS = ["All", ...new Set(SITE.projects.map(p => p.cat).filter(Boolean))];
function renderProjects(cat) {
  document.getElementById("projFilters").innerHTML = CATS.map(c =>
    `<button type="button" data-cat="${esc(c)}" class="${c === cat ? "on" : ""}" aria-pressed="${c === cat}">${esc(c)}</button>`).join("");
  document.querySelectorAll("[data-cat]").forEach(b =>
    b.addEventListener("click", () => renderProjects(b.dataset.cat)));
  document.getElementById("projGrid").innerHTML = SITE.projects
    .filter(p => cat === "All" || p.cat === cat).map(p => {
    const media = p.screenshots.length
      ? `<div class="shots" tabindex="0" role="group" aria-label="${esc(p.title)} screenshots">${p.screenshots.map(s => `<img src="${esc(s.src)}" alt="${esc(s.alt)}" width="1280" height="800" loading="lazy">`).join("")}</div>`
      : `<div class="shot" aria-hidden="true">${esc(p.title)}</div>`;
    const hl = p.highlights.length ? `<ul class="hl">${p.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul>` : "";
    const live = ok(p.live) ? `<a class="btn primary" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Live demo${NEW}</a>` : "";
    const repo = ok(p.repo) ? `<a class="btn ghost" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">${ICON.gh}View on GitHub${NEW}</a>` : "";
    return `<article class="card proj">${media}<h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
      <ul class="chips">${p.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>${hl}
      <div class="acts">${repo}${live}</div></article>`;
  }).join("");
  document.querySelectorAll("#projGrid .card").forEach(c => c.addEventListener("pointermove", e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px");
    c.style.setProperty("--my", (e.clientY - r.top) + "px");
  }));
}
renderProjects("All");

/* contact */
const links = [`<a class="card clink" href="${esc(SITE.github)}" target="_blank" rel="noopener noreferrer">${ICON.gh}<div>GitHub<span>@tousibhasnat</span></div>${NEW}</a>`];
if (ok(SITE.linkedin)) links.push(`<a class="card clink" href="${esc(SITE.linkedin)}" target="_blank" rel="noopener noreferrer">${ICON.li}<div>LinkedIn<span>@tousibhasnat</span></div>${NEW}</a>`);
if (ok(SITE.email)) links.push(`<div class="card clink">${ICON.mail}<div class="copyrow"><div>Email<span><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></span></div><button type="button" id="copyBtn">Copy email</button><span class="sr" id="copyMsg" aria-live="polite"></span></div></div>`);
document.getElementById("contactLinks").innerHTML = links.join("");
document.getElementById("copyBtn")?.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(SITE.email); document.getElementById("copyMsg").textContent = "Email copied"; }
  catch { document.getElementById("copyMsg").textContent = "Copy failed. Select the email text instead."; }
});

/* scroll reveal + card spotlight */
document.documentElement.classList.add("js");
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll("h2, .lede, .card, .about p").forEach((el, i) => { el.classList.add("rv"); el.style.transitionDelay = (i % 3) * 80 + "ms"; rv.observe(el); });
document.querySelectorAll(".card").forEach(c => c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px"); }));

document.getElementById("copy").textContent = "© " + new Date().getFullYear() + " Mohammed Tousib Hasnat";

/* ---- Midnight Navy + Teal interactive upgrade ---- */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* typing roles */
  const roles = ["CSE Student at IIUC", "C, C++ & OOP", "Learning Data Structures", "Exploring AI & Cybersecurity"];
  const typed = document.getElementById("typed");
  if (typed && !reduce) {
    let ri = 0, ci = roles[0].length, del = true;
    (function type() {
      const w = roles[ri];
      typed.textContent = w.slice(0, ci);
      if (!del) { ci++; if (ci > w.length) { del = true; return setTimeout(type, 1600); } }
      else { ci--; if (ci === 0) { del = false; ri = (ri + 1) % roles.length; } }
      setTimeout(type, del ? 34 : 68);
    })();
  }
  /* counters */
  document.querySelectorAll("[data-n]").forEach(b => {
    const t = +b.dataset.n;
    if (reduce) { b.textContent = t; return; }
    let s = 0;
    const iv = setInterval(() => { s++; b.textContent = s; if (s >= t) clearInterval(iv); }, t > 10 ? 45 : 260);
  });
  /* scroll progress */
  const bar = document.getElementById("progress");
  if (bar) addEventListener("scroll", () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  }, { passive: true });
  /* data-structure node canvas */
  const cv = document.getElementById("dsCanvas");
  if (!cv || reduce) return;
  const ctx = cv.getContext("2d");
  let W, H, mx = -999, my = -999;
  const nodes = Array.from({ length: 36 }, () => ({
    x: Math.random(), y: Math.random(),
    vx: (Math.random() - .5) * .0009, vy: (Math.random() - .5) * .0009
  }));
  function size() { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; }
  size(); addEventListener("resize", size);
  const home = document.getElementById("home");
  home.addEventListener("pointermove", e => {
    const r = cv.getBoundingClientRect();
    mx = e.clientX - r.left; my = e.clientY - r.top;
  });
  home.addEventListener("pointerleave", () => { mx = my = -999; });
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > 1) n.vx *= -1;
      if (n.y < 0 || n.y > 1) n.vy *= -1;
      const dx = n.x * W - mx, dy = n.y * H - my, d = Math.hypot(dx, dy);
      if (d < 100 && d > 0) { n.x += dx / d * .0016; n.y += dy / d * .0016; }
    });
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j], d = Math.hypot((a.x - b.x) * W, (a.y - b.y) * H);
      if (d < 130) {
        ctx.strokeStyle = "rgba(56,189,248," + (0.34 - d / 400) + ")";
        ctx.beginPath(); ctx.moveTo(a.x * W, a.y * H); ctx.lineTo(b.x * W, b.y * H); ctx.stroke();
      }
    }
    nodes.forEach(n => {
      ctx.fillStyle = "#0EA5B7";
      ctx.beginPath(); ctx.arc(n.x * W, n.y * H, 2.4, 0, 7); ctx.fill();
    });
    requestAnimationFrame(draw);
  })();
})();
