const F = {
  "links/linkedin.md": `# LinkedIn

https://www.linkedin.com/in/haroon-nadeem-261434318/`,
  "links/github.md": `# GitHub

https://github.com/Hqroon`,
  "experience/luxshare-ict.md": `# LUXSHARE-ICT

**Position:** Artificial Intelligence Intern
**Period:** May 2026 - Aug 2026
**Location:** Jiangsu, China
// Technologies: Python, Pandas, Playwright

## Achievements

- Built and deployed an automated audit reporting system.
- Turned raw CSV files into analysis-ready data with Python and Pandas.
- Removed manual web portal entry with Playwright automation.
- Added scheduled report generation and email distribution.
- Raised output from 7-8 to 40-50 reports a day.
- Cut time per report from about 1 hour to 5-10 minutes.`,
  "projects/lance.md": `# Lance: real-time wellness monitor

**Event:** HackDKU 2026, 1st Prize (Luxshare track), team project
// Technologies: React, FastAPI, GPT-4o vision, Ollama

- Uses a laptop webcam to track posture, eye strain, hydration and drowsiness.

**Code:** https://github.com/Hqroon/watchdog`,
  "projects/kankan.md": `# Kankan 看看

**Event:** CrossPointX 2026, Reverse UX track
// Technologies: React, Node.js, PDF.js, Capacitor (Android)

- Adds friction to reel scrolling and quizzes you on your own course slides.
- Works on top of apps such as Instagram and counts your scrolls.

**Code:** https://github.com/Hqroon/CPX-Hackathon`,
  "projects/dusty.md": `# Dusty: dual-mode autonomous car

**Event:** Makers on Site, Session 3 (winner), team of four
// Technologies: Arduino, motors, cameras

- Drives by joystick, or on its own using real-time AI human detection.`,
  "projects/pet-enzyme.md": `# PET enzyme design

**Event:** DKU iGEM Hackathon, Environment & Agriculture track winner

- Computational design and screening of enzyme fusions aimed at breaking down crystalline PET plastic.`,
  "awards.md": `# Honors and awards

- Dec 2026: DKU iGEM Hackathon, Winner (Environment & Agriculture track)
- Apr 2026: HackDKU 2026, 1st Prize (Luxshare track)
- Mar 2026: Makers on Site, Session 3, Winner`,
  "curriculum.md": `# Curriculum vitae

## Experience
- AI Intern, LUXSHARE-ICT (2026)

## Education
- Duke University and Duke Kunshan University (2025 - 2029)

## Also
- Core member, DKU AI Club`,
  "education.md": `# Education

## Duke University
**Degree:** BS, Mathematics and Computer Science
**Period:** 2025 - 2029

## Duke Kunshan University
**Degree:** BASc, Computer Science
**Period:** 2025 - 2029

## International School Lahore
**Period:** 2022 - 2024

## Certificate
- Introduction to Programming Using Python, MIT (2023)`,
  "languages.json": `{
  "languages": [
    { "name": "English" },
    { "name": "Chinese", "level": "Elementary (HSK 3 coursework)" }
  ]
}`,
  "README.md": `# Haroon Nadeem

I'm a computer science and math student at Duke University and Duke Kunshan University who likes building tools that solve real problems.

## Right now
- Class of 2029, based in Kunshan, China
- Core member, DKU AI Club
- Winner, DKU iGEM Hackathon (Environment & Agriculture track)

## Start here
- experience/luxshare-ict.md
- projects/lance.md
- awards.md`,
  "skills.json": `{
  "programming": ["Python", "JavaScript"],
  "web": ["React", "Node.js", "FastAPI"],
  "data_and_automation": ["Pandas", "Playwright", "Data pipelines"],
  "hardware": ["Arduino"]
}`,
};
const $ = (i) => document.getElementById(i),
  el = (t, c, x) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (x != null) e.textContent = x;
    return e;
  };
const icon = (k, c = "") => {
  const n = "http://www.w3.org/2000/svg",
    s = document.createElementNS(n, "svg"),
    u = document.createElementNS(n, "use");
  s.setAttribute("class", "i " + c);
  u.setAttribute("href", "#i-" + k);
  s.append(u);
  return s;
};
const base = (f) => f.split("/").pop(),
  kind = (f) =>
    f === "README.md" ? ["info", "md"] : f.endsWith(".json") ? ["braces", "json"] : ["doc", "md"],
  slug = (f) => "#" + base(f).replace(/\./g, "-");
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches,
  cols = ["#4ec9b0", "#569cd6", "#e2b84b", "#c586c0"];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function paint(l, f) {
  const s = esc(l);
  if (/^\s*\/\//.test(l)) return `<span class="c">${s}</span>`;
  if (f.endsWith(".json"))
    return s.replace(/"[^"]*"(\s*:)?/g, (m, k) => `<span class="${k ? "k" : "s"}">${m}</span>`);
  if (/^#/.test(l)) return `<span class="h">${s}</span>`;
  return s
    .replace(/\*\*(.+?)\*\*/g, '<span class="k">**$1**</span>')
    .replace(/https:\/\/\S+/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`)
    .replace(/^- /, '<span class="k">- </span>');
}
function render(box, text, f, cursor) {
  box.innerHTML = text
    .split("\n")
    .map((l, i) => `<div class="ln"><b>${i + 1}</b><span>${paint(l, f) || " "}</span></div>`)
    .join("");
  if (cursor) {
    const c = el("i", "cur");
    c.style.background = cursor;
    box.lastChild.lastChild.append(c);
    box.scrollTop = box.scrollHeight;
  }
}
function reveal() {
  const c = $("code");
  c.classList.remove("reveal");
  [...c.children].forEach((l, i) => l.style.setProperty("--i", i));
  void c.offsetWidth;
  c.classList.add("reveal");
}
let open = ["README.md"],
  cur = "README.md";
function show(f, push = true) {
  const fresh = !open.includes(f);
  cur = f;
  if (fresh) open.push(f);
  $("tabs").replaceChildren(
    ...open.map((n) => {
      const t = el("div", "tab" + (n === cur ? " on" : "") + (fresh && n === f ? " new" : "")),
        a = el("button");
      a.append(icon(...kind(n)), el("span", "", base(n)));
      a.onclick = () => show(n);
      t.append(a);
      if (open.length > 1) {
        const x = el("button", "", "×");
        x.setAttribute("aria-label", "Close " + base(n));
        x.onclick = () => {
          open = open.filter((o) => o !== n);
          show(cur === n ? open[open.length - 1] : cur);
        };
        t.append(x);
      }
      return t;
    }),
  );
  render($("code"), F[f], f);
  reveal();
  $("code").scrollTop = 0;
  $("name").textContent = base(f);
  $("lang").textContent = f.endsWith(".json") ? "JSON" : "Markdown";
  $("pos").textContent = "Ln 1, Col 1";
  document.querySelectorAll("nav .row[data-f]").forEach((b) => {
    const on = b.dataset.f === f;
    b.classList.toggle("on", on);
    if (on && b.parentNode.tagName === "DETAILS") b.parentNode.open = true;
  });
  const g = f.startsWith("experience")
    ? 5
    : f.startsWith("projects")
      ? 1
      : f.startsWith("links")
        ? 3
        : f === "education.md"
          ? 4
          : f === "README.md"
            ? 2
            : 0;
  [...$("act").children].forEach((b, i) => b.classList.toggle("on", i === g));
  $("tabs").querySelector(".on").scrollIntoView({ block: "nearest", inline: "nearest" });
  $("nav").classList.remove("open");
  if (push)
    try {
      history.replaceState(null, "", slug(f));
    } catch (e) {}
}
$("code").onclick = (e) => {
  const l = e.target.closest(".ln");
  if (!l) return;
  $("code").querySelector(".at")?.classList.remove("at");
  l.classList.add("at");
  $("pos").textContent =
    `Ln ${l.firstChild.textContent}, Col ${l.lastChild.textContent.trimEnd().length + 1}`;
};
const row = (f) => {
  const b = el("button", "row");
  b.dataset.f = f;
  b.append(icon(...kind(f)), el("span", "", base(f)));
  b.onclick = () => {
    done();
    show(f);
  };
  return b;
};
["links", "experience", "projects"].forEach((d) => {
  const x = el("details"),
    s = el("summary", "row");
  s.append(icon("chev"), el("span", "", d));
  x.open = d === "experience";
  x.append(
    s,
    ...Object.keys(F)
      .filter((f) => f.startsWith(d + "/"))
      .map(row),
  );
  $("nav").append(x);
});
[
  "awards.md",
  "curriculum.md",
  "education.md",
  "languages.json",
  "README.md",
  "skills.json",
].forEach((f) => $("nav").append(row(f)));
[...$("act").children].forEach(
  (b) =>
    (b.onclick = () => {
      done();
      const f = b.dataset.go;
      if (f) show(f);
      else $("nav").classList.toggle("open");
    }),
);
// questions
const QA = [
  [
    "What did he do at LUXSHARE-ICT?",
    "He built an automated audit reporting system with Python, Pandas and Playwright, raising output from 7-8 to 40-50 reports a day.",
    "experience/luxshare-ict.md",
  ],
  [
    "What has he won?",
    "DKU iGEM Hackathon (Environment & Agriculture track), HackDKU 2026 (Luxshare track) and Makers on Site, Session 3.",
    "awards.md",
  ],
  [
    "What are his main skills?",
    "Python, JavaScript, React, Node.js, FastAPI, Pandas, Playwright and Arduino.",
    "skills.json",
  ],
  ["How can I reach him?", "Through LinkedIn. His code is on GitHub.", "links/linkedin.md"],
];
let typing;
const ans = el("div", "msg");
ans.hidden = true;
ans.setAttribute("aria-live", "polite");
function type(t) {
  clearInterval(typing);
  if (calm) {
    ans.textContent = t;
    return;
  }
  let i = 0;
  typing = setInterval(() => {
    ans.textContent = t.slice(0, (i += 2));
    if (i >= t.length) clearInterval(typing);
  }, 18);
}
QA.forEach(([q, a, f]) => {
  const b = el("button", "q", q);
  b.onclick = () => {
    ans.hidden = false;
    type(a);
    done();
    show(f);
  };
  $("chat").append(b);
});
$("chat").append(ans);
$("ask").onclick = () => $("chat").classList.toggle("open");
function toast(t) {
  $("toast")?.remove();
  const d = el("div", "", t);
  d.id = "toast";
  d.setAttribute("role", "status");
  document.body.append(d);
  setTimeout(() => d.remove(), 3500);
}
// CV download is paused for now: the button stays but nothing downloads
$("cv").onclick = () => toast("CV coming soon.");
// intro: four files typed at once
let anim,
  finished = false,
  begun = false;
function done() {
  if (finished) return;
  finished = true;
  cancelAnimationFrame(anim);
  $("intro").remove();
  $("skip").remove();
  [...document.querySelectorAll("#act>*,nav>*,details>.row")].forEach((e, i) =>
    e.style.setProperty("--i", i % 14),
  );
  $("win").classList.add("stagger");
  reveal();
  setTimeout(() => $("win").classList.remove("stagger"), 1600);
}
function begin() {
  if (begun || finished) return;
  begun = true;
  if (calm) {
    done();
    return;
  }
  const P = ["README.md", "experience/luxshare-ict.md", "skills.json", "projects/lance.md"].map(
    (f, i) => {
      const p = el("div", "pane"),
        h = el("h3", "", base(f)),
        b = el("div", "body");
      h.style.borderTopColor = cols[i];
      p.append(h, b);
      $("intro").append(p);
      return { f, c: cols[i], b, n: -1 };
    },
  );
  let t0;
  const tick = (t) => {
    t0 ??= t;
    const n = Math.max(0, Math.floor((t - t0 - 600) * 0.09));
    P.forEach((p) => {
      const m = Math.min(n, F[p.f].length);
      if (m !== p.n) {
        p.n = m;
        render(p.b, F[p.f].slice(0, m), p.f, p.c);
      }
    });
    if (t - t0 < 6500) anim = requestAnimationFrame(tick);
    else done();
  };
  anim = requestAnimationFrame(tick);
}
$("skip").onclick = done;
// desktop and window
let isOpen = false,
  moving;
function from() {
  const w = $("win").getBoundingClientRect(),
    a = $("app").firstElementChild.getBoundingClientRect();
  return `translate(${a.left + a.width / 2 - w.left - w.width / 2}px,${a.top + a.height / 2 - w.top - w.height / 2}px) scale(.07)`;
}
function openApp(instant) {
  if (isOpen) return;
  isOpen = true;
  moving?.cancel();
  const f = from();
  $("win").classList.remove("closed");
  document.body.classList.add("busy");
  $("desk").inert = true;
  if (!calm && !instant) {
    moving = $("win").animate(
      [
        { transform: f, opacity: 0, filter: "blur(10px)" },
        { transform: "scale(1.025)", opacity: 1, filter: "blur(0)", offset: 0.75 },
        { transform: "none" },
      ],
      { duration: 650, easing: "cubic-bezier(.2,.8,.3,1)" },
    );
    const r = $("app").getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 40);
  }
  begin();
  $("x").focus({ preventScroll: true });
}
function shut() {
  if (!isOpen) return;
  isOpen = false;
  done();
  document.body.classList.remove("busy");
  $("desk").inert = false;
  const end = () => {
    $("win").classList.add("closed");
    $("app").focus({ preventScroll: true });
  };
  if (calm) {
    end();
    return;
  }
  moving = $("win").animate(
    [
      { transform: "none", opacity: 1 },
      { transform: from(), opacity: 0 },
    ],
    { duration: 420, easing: "cubic-bezier(.6,0,.8,.4)" },
  );
  moving.onfinish = end;
}
$("app").onclick = () => openApp();
$("x").onclick = shut;
$("mini").onclick = shut;
$("max").onclick = () => $("win").classList.toggle("max");
let loaded = false,
  loadT;
function endLoad() {
  if (loaded) return;
  loaded = true;
  clearTimeout(loadT);
  const l = $("load");
  l.classList.add("out");
  setTimeout(() => l.remove(), 550);
  if (!isOpen) document.body.classList.remove("busy");
}
$("load").onclick = endLoad;
addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!loaded) endLoad();
  else if (isOpen) {
    done();
    $("chat").classList.remove("open");
    $("nav").classList.remove("open");
  }
});
const find = () => Object.keys(F).find((f) => slug(f) === location.hash);
addEventListener("hashchange", () => {
  const f = find();
  if (f) {
    openApp(true);
    done();
    show(f, false);
  }
});
// wallpaper: an original night scene, drawn once per resize
const bgc = $("bg"),
  bx = bgc.getContext("2d");
function scene() {
  const d = Math.min(devicePixelRatio || 1, 2),
    w = innerWidth,
    h = innerHeight,
    c = bx;
  bgc.width = w * d;
  bgc.height = h * d;
  const s = Math.max(w / 1600, h / 900);
  c.setTransform(d * s, 0, 0, d * s, (d * (w - 1600 * s)) / 2, (d * (h - 900 * s)) / 2);
  let sd = 11;
  const r = () => {
      sd = (sd + 0x6d2b79f5) | 0;
      let t = Math.imul(sd ^ (sd >>> 15), 1 | sd);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    rr = (a, b) => a + r() * (b - a);
  const circ = (x, y, q, f, a = 1) => {
    c.globalAlpha = a;
    c.fillStyle = f;
    c.beginPath();
    c.arc(x, y, q, 0, 7);
    c.fill();
  };
  const glow = (x, y, q, stops) => {
    const g = c.createRadialGradient(x, y, 0, x, y, q);
    stops.forEach(([o, v]) => g.addColorStop(o, v));
    c.globalAlpha = 1;
    c.fillStyle = g;
    c.fillRect(x - q, y - q, q * 2, q * 2);
  };
  let g = c.createLinearGradient(0, 0, 0, 900);
  [
    [0, "#141627"],
    [0.42, "#2a2e46"],
    [0.66, "#585c77"],
    [1, "#3b3e54"],
  ].forEach(([o, v]) => g.addColorStop(o, v));
  c.fillStyle = g;
  c.fillRect(0, 0, 1600, 900);
  for (let i = 0; i < 240; i++) {
    const y = Math.pow(r(), 1.7) * 580;
    circ(rr(0, 1600), y, rr(0.4, 1.3), "#e8eeff", rr(0.25, 0.9) * (1 - y / 700));
  }
  for (let i = 0; i < 7; i++) {
    const x = rr(0, 1600),
      y = rr(150, 450);
    glow(x, y, 7, [
      [0, "#ffffffcc"],
      [1, "#fff0"],
    ]);
    circ(x, y, 1.4, "#fff");
  }
  for (let i = 0; i < 9; i++) {
    c.globalAlpha = 0.05;
    c.fillStyle = "#d6d9ec";
    c.beginPath();
    c.ellipse(rr(0, 1600), rr(470, 610), rr(220, 520), rr(5, 14), 0, 0, 7);
    c.fill();
  }
  glow(300, 330, 70, [
    [0, "#ffe0e4"],
    [0.2, "#ffa0b2"],
    [0.27, "#ff9fb055"],
    [1, "#ff9fb000"],
  ]);
  glow(560, 600, 300, [
    [0, "#ffc8a0f2"],
    [0.2, "#ff9fb0d9"],
    [0.5, "#ff86a855"],
    [1, "#ff80a000"],
  ]);
  c.save();
  c.translate(540, 598);
  c.scale(4.2, 1);
  glow(0, 0, 90, [
    [0, "#ffa6b866"],
    [1, "#ffa6b800"],
  ]);
  c.restore();
  glow(585, 610, 85, [
    [0, "#ffcf9e"],
    [0.75, "#ffb49aee"],
    [1, "#ffb49a00"],
  ]);
  const ridge = new Path2D(
    "M0 770C190 712 420 652 640 646C770 640 860 606 990 642C1160 700 1400 770 1600 800V900H0Z",
  );
  g = c.createLinearGradient(0, 600, 0, 900);
  g.addColorStop(0, "#2c2e42");
  g.addColorStop(1, "#11121b");
  c.globalAlpha = 1;
  c.fillStyle = g;
  c.fill(ridge);
  c.save();
  c.clip(ridge);
  glow(560, 640, 260, [
    [0, "#ff9fb040"],
    [1, "#ff9fb000"],
  ]);
  c.restore();
  c.strokeStyle = "#ffb3c4";
  c.globalAlpha = 0.25;
  c.lineWidth = 2;
  c.stroke(
    new Path2D("M0 770C190 712 420 652 640 646C770 640 860 606 990 642C1160 700 1400 770 1600 800"),
  );
  c.globalAlpha = 1;
  c.fillStyle = "#141520";
  c.fill(
    new Path2D(
      "M780 640C812 606 828 562 826 505C824 466 812 436 796 410L816 404C838 432 851 462 855 492C870 462 896 442 926 426L932 437C902 457 879 482 869 522C862 562 872 604 908 642Z",
    ),
  );
  c.strokeStyle = "#141520";
  c.lineCap = "round";
  [
    [806, 414, 736, 382, 8],
    [818, 420, 860, 350, 7],
    [880, 440, 960, 400, 6],
    [796, 412, 770, 340, 5],
  ].forEach(([a, b, x, y, l]) => {
    c.lineWidth = l;
    c.beginPath();
    c.moveTo(a, b);
    c.quadraticCurveTo((a + x) / 2, b - 10, x, y);
    c.stroke();
  });
  const pal = ["#222740", "#3d4669", "#5d6b96", "#8696c2", "#b3c0e2"],
    B = [];
  for (let i = 0; i < 420; i++) {
    const a = rr(0, 6.28),
      k = Math.sqrt(r());
    let x = 830 + Math.cos(a) * 200 * k,
      y = 355 + Math.sin(a) * (Math.sin(a) > 0 ? 80 : 125) * k;
    const t = ((830 - x) / 200 + (355 - y) / 125) / 2 + rr(-0.45, 0.45);
    B.push([t, x, y, rr(9, 22)]);
  }
  B.sort((p, q) => p[0] - q[0]).forEach(([t, x, y, q]) => {
    let f = pal[Math.max(0, Math.min(4, Math.floor((t + 1) * 2.5)))];
    if (x < 770 && y > 370 && r() < 0.45) f = "#b893bb";
    for (let j = 0; j < 3; j++)
      circ(x + rr(-q, q) * 0.6, y + rr(-q, q) * 0.5, q * rr(0.45, 0.75), f, 0.95);
  });
  for (let i = 0; i < 820; i++) {
    const t = Math.pow(r(), 1.5),
      x = 960 + t * 700 + rr(-40, 30),
      y = 360 - t * 170 + rr(-1, 1) * (95 + t * 340),
      z = rr(2, 6.5) * (1 - t * 0.45),
      k = r();
    c.globalAlpha = k < 0.5 ? rr(0.55, 0.95) : 0.85;
    c.fillStyle = k < 0.5 ? "#aac6f0" : k < 0.72 ? "#6d7dab" : "#181a28";
    c.beginPath();
    c.ellipse(x, y, z, z * 0.62, rr(0, 3.14), 0, 7);
    c.fill();
  }
  g = c.createLinearGradient(0, 700, 0, 900);
  g.addColorStop(0, "#0a0a1000");
  g.addColorStop(1, "#0a0a10a0");
  c.globalAlpha = 1;
  c.fillStyle = g;
  c.fillRect(0, 700, 1600, 200);
  c.globalAlpha = 1;
}
addEventListener("resize", scene);
scene();
// top bar clock
const clk = () => {
  const n = new Date();
  $("clock").textContent =
    n.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }) +
    " | " +
    n.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
};
clk();
setInterval(clk, 15000);
// snow, cursor ring and sparks
const cv = $("fx"),
  g = cv.getContext("2d"),
  fine = matchMedia("(pointer:fine)").matches;
let W,
  H,
  flakes = [],
  sparks = [],
  snowing = !calm,
  mx = -99,
  my = -99,
  rx = -99,
  ry = -99,
  hot = 0,
  wind = 0,
  last = 0;
const R = (a, b) => a + Math.random() * (b - a);
const SF = document.createElement("canvas");
SF.width = SF.height = 64;
{
  const q = SF.getContext("2d");
  q.translate(32, 32);
  q.strokeStyle = "#fff";
  q.lineCap = "round";
  q.lineWidth = 3;
  q.shadowColor = "#fff";
  q.shadowBlur = 3;
  for (let i = 0; i < 6; i++) {
    q.beginPath();
    q.moveTo(0, 0);
    q.lineTo(0, -27);
    [
      [11, 8],
      [19, 6],
    ].forEach(([y, l]) => {
      q.moveTo(0, -y);
      q.lineTo(-l * 0.77, -y - l * 0.64);
      q.moveTo(0, -y);
      q.lineTo(l * 0.77, -y - l * 0.64);
    });
    q.stroke();
    q.rotate(Math.PI / 3);
  }
}
const flake = (top) => {
  const z = Math.random();
  return {
    x: R(0, W),
    y: top ? -12 : R(0, H),
    r: 1.6 + z * 3.4,
    v: 16 + z * 32,
    a: 0.3 + z * 0.45,
    o: R(0, 6.3),
    s: R(0, 6.3),
    w: R(-1, 1),
  };
};
function size() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth;
  H = innerHeight;
  cv.width = W * d;
  cv.height = H * d;
  g.setTransform(d, 0, 0, d, 0, 0);
  flakes = Array.from({ length: Math.min(90, Math.round(W / 16)) }, () => flake());
}
addEventListener("resize", size);
size();
function dot(x, y, r, c, a) {
  g.globalAlpha = a;
  g.fillStyle = c;
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.fill();
}
function burst(x, y, n) {
  if (calm) return;
  for (let i = 0; i < n; i++) {
    const q = R(0, 6.3),
      v = R(30, 150);
    sparks.push({
      x,
      y,
      dx: Math.cos(q) * v,
      dy: Math.sin(q) * v,
      l: 1,
      r: R(0.8, 2.2),
      c: cols[i % 4],
    });
  }
}
addEventListener("pointermove", (e) => {
  if (!fine || calm) return;
  wind += (e.movementX || 0) * 0.15;
  mx = e.clientX;
  my = e.clientY;
  hot = e.target.closest?.("a,button,summary") ? 1 : 0;
  if (Math.random() < 0.35)
    sparks.push({
      x: mx,
      y: my + 12,
      dx: R(-15, 15),
      dy: R(5, 35),
      l: 0.7,
      r: R(0.6, 1.5),
      c: "#bfefff",
    });
});
addEventListener("pointerdown", (e) => burst(e.clientX, e.clientY, 16));
document.documentElement.addEventListener("pointerleave", () => {
  mx = my = -99;
});
let ring = 0;
function frame(t) {
  const dt = Math.min((t - last) / 1000, 0.05);
  last = t;
  g.clearRect(0, 0, W, H);
  wind = Math.max(-60, Math.min(60, wind * 0.96));
  if (snowing)
    flakes.forEach((f, i) => {
      f.y += f.v * dt;
      f.x += (Math.sin(t / 900 + f.o) * 12 + wind * f.r * 0.4) * dt;
      if (f.y > H + 12) flakes[i] = flake(true);
      if (f.x > W + 12) f.x = -12;
      if (f.x < -12) f.x = W + 12;
      g.globalAlpha = f.a;
      g.save();
      g.translate(f.x, f.y);
      g.rotate((f.s += f.w * dt));
      g.drawImage(SF, -f.r * 2, -f.r * 2, f.r * 4, f.r * 4);
      g.restore();
    });
  sparks = sparks.filter((p) => (p.l -= dt * 1.5) > 0);
  sparks.forEach((p) => {
    p.x += p.dx * dt;
    p.y += p.dy * dt;
    p.dx *= 0.95;
    p.dy = p.dy * 0.95 + 60 * dt;
    dot(p.x, p.y, p.r, p.c, p.l);
  });
  if (mx > -50) {
    rx += (mx - rx) * Math.min(1, dt * 14);
    ry += (my - ry) * Math.min(1, dt * 14);
    ring += ((hot ? 22 : 16) - ring) * 0.2;
    g.globalAlpha = hot ? 0.9 : 0.45;
    g.strokeStyle = hot ? "#ffffff" : "#9fe8ff";
    g.lineWidth = 1.3;
    g.setLineDash(hot ? [5, 4] : []);
    g.lineDashOffset = -t / 40;
    g.beginPath();
    g.arc(rx, ry, ring, 0, 7);
    g.stroke();
    g.setLineDash([]);
  }
  g.globalAlpha = 1;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
function label() {
  $("snow").textContent = snowing ? "Snow on" : "Snow off";
  $("snow").setAttribute("aria-pressed", snowing);
}
$("snow").onclick = () => {
  snowing = !snowing;
  label();
};
label();

// lofi player: original loops synthesised live, so there are no audio files
const TR = [
  {
    n: "Kunshan rain",
    bpm: 72,
    ch: [
      [50, 53, 57, 60, 64],
      [43, 53, 59, 64, 69],
      [48, 52, 55, 59, 62],
      [45, 52, 55, 60, 64],
    ],
    hits: [0, 10],
    kick: [0, 7, 10],
    snare: [4, 12],
    hat: 2,
  },
  {
    n: "Late night debug",
    bpm: 82,
    ch: [
      [53, 57, 60, 64, 67],
      [52, 55, 59, 62, 66],
      [50, 53, 57, 60, 64],
      [48, 52, 55, 59, 64],
    ],
    hits: [0, 6, 10],
    kick: [0, 3, 8, 11],
    snare: [4, 12],
    hat: 1,
    keys: "square",
    v: 0.35,
    mel: 0.3,
    cut: 3000,
  },
  {
    n: "Snow day",
    bpm: 64,
    ch: [
      [48, 52, 55, 59, 62],
      [45, 48, 52, 55, 59],
      [41, 45, 48, 52, 55],
      [43, 47, 50, 52, 57],
    ],
    hits: [0],
    sus: 1.7,
    att: 0.25,
    keys: "sine",
    kick: [0, 8],
    snare: [12],
    hat: 4,
    arp: 1,
    mel: 0,
  },
  {
    n: "Library hours",
    bpm: 76,
    ch: [
      [53, 57, 60, 64, 67],
      [52, 55, 59, 62, 67],
      [50, 53, 57, 60, 65],
      [48, 52, 55, 59, 64],
    ],
    hits: [0],
    sus: 1.3,
    kick: [0, 6, 10],
    snare: [4, 12],
    hat: 2,
    mel: 0.6,
    cut: 2600,
  },
  {
    n: "Bus to Shanghai",
    bpm: 90,
    ch: [
      [45, 57, 60, 64, 67],
      [41, 57, 60, 65, 69],
      [48, 55, 60, 64, 67],
      [43, 55, 59, 62, 67],
    ],
    hits: [0, 3, 6, 10, 13],
    sus: 0.35,
    roll: 0.008,
    kick: [0, 6, 8, 14],
    snare: [4, 12],
    hat: 1,
    mel: 0.25,
    cut: 4500,
    sw: 0.12,
  },
  {
    n: "3am commit",
    bpm: 60,
    ch: [
      [48, 51, 55, 58, 62],
      [44, 51, 55, 60, 63],
      [41, 48, 51, 55, 58],
      [43, 50, 53, 55, 59],
    ],
    hits: [0],
    sus: 1.8,
    att: 0.3,
    keys: "sine",
    kick: [0, 10],
    snare: [8],
    hat: 0,
    arp: 1,
    mel: 0.15,
    cut: 2000,
  },
  {
    n: "Tea and code",
    bpm: 84,
    ch: [
      [50, 53, 57, 60, 64],
      [43, 53, 57, 59, 64],
      [48, 52, 55, 59, 62],
      [45, 55, 58, 61, 64],
    ],
    hits: [0, 7, 10],
    kick: [0, 7, 10],
    snare: [4, 12],
    hat: 2,
    mel: 0.5,
    sw: 0.28,
  },
  {
    n: "Lantern walk",
    bpm: 70,
    ch: [
      [41, 57, 60, 64, 69],
      [45, 55, 60, 64, 67],
      [50, 57, 62, 65, 69],
      [46, 53, 58, 62, 65],
    ],
    hits: [0, 8],
    kick: [0, 10],
    snare: [4, 12],
    hat: 2,
    arp: 1,
    mel: 0.2,
    cut: 3200,
  },
];
let ac,
  M,
  LP,
  bus,
  noise,
  timer,
  step = 0,
  next = 0,
  ti = Math.floor(Math.random() * TR.length),
  on = false;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
function setup() {
  ac = new (window.AudioContext || window.webkitAudioContext)();
  const cp = ac.createDynamicsCompressor(),
    lp = ac.createBiquadFilter();
  M = ac.createGain();
  lp.type = "lowpass";
  lp.frequency.value = 3800;
  LP = lp;
  M.connect(lp);
  lp.connect(cp);
  cp.connect(ac.destination);
  noise = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const c = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate),
    e = c.getChannelData(0);
  for (let i = 0; i < e.length; i++)
    e[i] =
      (Math.random() * 2 - 1) * 0.006 + (Math.random() < 0.00018 ? (Math.random() - 0.5) * 0.5 : 0);
  const s = ac.createBufferSource();
  s.buffer = c;
  s.loop = true;
  const g = ac.createGain();
  g.gain.value = 0.5;
  s.connect(g);
  g.connect(M);
  s.start();
  level();
}
function level() {
  if (M) M.gain.setTargetAtTime(($("vol").value / 100) * 0.9, ac.currentTime, 0.05);
}
function env(t, peak, a, len) {
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  g.connect(bus);
  return g;
}
function tone(t, f, type, peak, a, len, detune = 0, drop) {
  const o = ac.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (drop) o.frequency.exponentialRampToValueAtTime(drop, t + 0.14);
  o.detune.value = detune;
  o.connect(env(t, peak, a, len));
  o.start(t);
  o.stop(t + len + 0.05);
}
function hiss(t, type, f, peak, len) {
  const s = ac.createBufferSource(),
    q = ac.createBiquadFilter();
  s.buffer = noise;
  q.type = type;
  q.frequency.value = f;
  s.connect(q);
  q.connect(env(t, peak, 0.004, len));
  s.start(t, Math.random());
  s.stop(t + len + 0.05);
}
function play16(i, t, T) {
  const k = i % 16,
    c = T.ch[Math.floor(i / 16) % T.ch.length],
    s = 60 / T.bpm / 4,
    v = T.v || 1,
    a = T.att || 0.02;
  if (T.hits.includes(k)) {
    const len = s * (k ? 6 : 10) * (T.sus || 1),
      p = k ? 0.035 : 0.055;
    c.slice(1).forEach((m, j) => {
      const w = t + j * (T.roll ?? 0.022);
      tone(w, hz(m), T.keys || "triangle", p * v, a, len, -6);
      tone(w, hz(m), "sine", p * 0.9, a, len, 7);
      tone(w, hz(m + 12), "sine", 0.008, 0.01, len * 0.4);
    });
    tone(t, hz(c[0] - 12), "sine", 0.2, 0.03, Math.max(len * 0.85, s * 2));
  }
  if (T.kick.includes(k)) tone(t, 115, "sine", k % 8 ? 0.22 : 0.34, 0.005, 0.3, 0, 42);
  if (T.snare.includes(k)) {
    hiss(t, "bandpass", 1700, 0.13, 0.17);
    tone(t, 190, "triangle", 0.05, 0.004, 0.1);
  }
  if (T.hat && k % T.hat === 0) hiss(t, "highpass", 7200, k % 4 ? 0.022 : 0.04, 0.045);
  if (T.arp && k % 2 === 0) tone(t, hz(c[1 + ((k / 2) % 4)] + 12), "sine", 0.035, 0.005, s * 3);
  if ([3, 6, 14].includes(k) && Math.random() < (T.mel ?? 0.4))
    tone(t, hz(c[1 + Math.floor(Math.random() * 4)] + 12), "sine", 0.05, 0.015, s * 4);
}
function tune() {
  if (LP) LP.frequency.setTargetAtTime(TR[ti].cut || 3800, ac.currentTime, 0.4);
}
function schedule() {
  let T = TR[ti],
    s = 60 / T.bpm / 4;
  while (next < ac.currentTime + 1.3) {
    play16(step, next + (step % 2 ? s * (T.sw ?? 0.22) : 0), T);
    next += s;
    step++;
    if (step >= 512) {
      step = 0;
      ti = (ti + 1) % TR.length;
      ui();
      tune();
      T = TR[ti];
      s = 60 / T.bpm / 4;
    }
  }
}
function stop() {
  clearInterval(timer);
  if (!bus) return;
  const b = bus;
  bus = null;
  b.gain.setTargetAtTime(0, ac.currentTime, 0.05);
  setTimeout(() => b.disconnect(), 400);
}
function startMusic() {
  if (!ac) setup();
  ac.resume();
  stop();
  bus = ac.createGain();
  bus.connect(M);
  step = 0;
  next = ac.currentTime + 0.1;
  schedule();
  timer = setInterval(schedule, 200);
  tune();
}
function ui() {
  document.querySelectorAll(".track").forEach((e) => (e.textContent = TR[ti].n));
  document.querySelectorAll("[data-m=play]").forEach((b) => {
    b.replaceChildren(icon(on ? "pause" : "play"));
    b.setAttribute("aria-label", on ? "Pause music" : "Play music");
  });
  document.body.classList.toggle("playing", on);
  document.querySelectorAll("#tracks li").forEach((li, i) => li.classList.toggle("on", i === ti));
}
function act(m) {
  if (m === "play") {
    on = !on;
    if (on) startMusic();
    else {
      stop();
      setTimeout(() => {
        if (!on) ac.suspend();
      }, 450);
    }
  } else {
    ti = (ti + (m === "next" ? 1 : TR.length - 1)) % TR.length;
    on = true;
    startMusic();
  }
  ui();
}
let skipPlay = false; // set when the first press only unlocks autoplayed sound
document.querySelectorAll("[data-m]").forEach(
  (b) =>
    (b.onclick = () => {
      if (skipPlay && b.dataset.m === "play") {
        skipPlay = false;
        return;
      }
      try {
        act(b.dataset.m);
      } catch (e) {
        on = false;
        ui();
        toast("Music could not start in this browser.");
      }
    }),
);
$("vol").oninput = () => {
  level();
  $("vol").style.setProperty("--v", $("vol").value + "%");
};

// track list in the Music app: click a track to play it
TR.forEach((T, i) => {
  const li = el("li"),
    b = el("button");
  b.append(el("span", "num", i + 1), el("span", "", T.n), el("span", "bpm", T.bpm + " bpm"));
  b.onclick = () => {
    skipPlay = false;
    ti = i;
    on = true;
    try {
      startMusic();
    } catch (e) {
      on = false;
      toast("Music could not start in this browser.");
    }
    ui();
  };
  li.append(b);
  $("tracks").append(li);
});
ui();

// autoplay: music is on from the start. Browsers keep sound blocked until the
// visitor first clicks or presses a key, so that first interaction unlocks it.
try {
  on = true;
  startMusic();
  ui();
  const events = ["pointerdown", "keydown"],
    cleanup = () => events.forEach((t) => removeEventListener(t, unlock, true)),
    unlock = (e) => {
      if (!on || ac.state === "running") return cleanup();
      if (e.key === "Escape") return; // browsers do not let Escape unlock sound
      ac.resume().then(() => {
        if (ac.state === "running") cleanup();
      });
      const pressesPlay =
        e.target.closest?.("[data-m=play]") &&
        (e.type === "pointerdown" || e.key === "Enter" || e.key === " ");
      if (pressesPlay) {
        skipPlay = true; // this press started the sound, so it should not also pause it
        setTimeout(() => (skipPlay = false), 1000);
      }
    };
  events.forEach((t) => addEventListener(t, unlock, true));
} catch (e) {
  on = false;
  ui();
}

// draggable music bar: drag from anywhere except its buttons and slider
{
  const p = $("player"),
    KEY = "playerPos",
    pad = 8;
  let dx = 0,
    dy = 0,
    dragId = null;

  const place = (x, y) => {
    const maxX = innerWidth - p.offsetWidth - pad,
      maxY = innerHeight - p.offsetHeight - pad;
    p.style.left = Math.max(pad, Math.min(maxX, x)) + "px";
    p.style.top = Math.max(pad, Math.min(maxY, y)) + "px";
    p.style.bottom = "auto";
  };

  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s) place(s.x, s.y);
  } catch (e) {}

  p.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest("button,input")) return;
    const r = p.getBoundingClientRect();
    dx = e.clientX - r.left;
    dy = e.clientY - r.top;
    dragId = e.pointerId;
    p.setPointerCapture(dragId);
    p.classList.add("dragging");
  });

  p.addEventListener("pointermove", (e) => {
    if (e.pointerId === dragId) place(e.clientX - dx, e.clientY - dy);
  });

  const drop = (e) => {
    if (e.pointerId !== dragId) return;
    dragId = null;
    p.classList.remove("dragging");
    if (p.style.top) {
      try {
        localStorage.setItem(KEY, JSON.stringify({ x: p.offsetLeft, y: p.offsetTop }));
      } catch (err) {}
    }
  };
  p.addEventListener("pointerup", drop);
  p.addEventListener("pointercancel", drop);

  // keep it on screen when the window shrinks
  addEventListener("resize", () => {
    if (p.style.top) place(p.offsetLeft, p.offsetTop);
  });
}

// floating app windows (About me, Music): open from the dock, drag by the title bar
{
  let topZ = 5;
  const offsets = { aboutWin: [-190, -10], musicWin: [360, 0] };
  const dockBtn = (w) => document.querySelector(`[data-open="${w.id}"]`);

  const keepOnScreen = (w, x, y) => {
    const pad = 8;
    w.style.left = Math.max(pad, Math.min(innerWidth - w.offsetWidth - pad, x)) + "px";
    w.style.top = Math.max(pad + 30, Math.min(innerHeight - w.offsetHeight - pad, y)) + "px";
  };
  const front = (w) => (w.style.zIndex = ++topZ);

  // transform that shrinks the window into its dock icon
  const intoDock = (w) => {
    const d = dockBtn(w).getBoundingClientRect(),
      r = w.getBoundingClientRect();
    const x = d.left + d.width / 2 - (r.left + r.width / 2),
      y = d.top + d.height / 2 - (r.top + r.height / 2);
    return `translate(${x}px, ${y}px) scale(0.08)`;
  };

  // minus button: shrink into the dock icon; the icon keeps its "open" dot
  function minimizeWin(w) {
    if (w.hidden || w.classList.contains("closing") || w.dataset.min) return;
    w.dataset.min = "1";
    w.anim?.cancel();
    if (calm) {
      w.hidden = true;
      return;
    }
    w.style.pointerEvents = "none";
    w.anim = w.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: intoDock(w), opacity: 0 },
      ],
      { duration: 380, easing: "cubic-bezier(.5,0,.75,0)" },
    );
    w.anim.onfinish = () => {
      w.style.pointerEvents = "";
      w.hidden = true;
    };
  }

  // dock click on a minimized window: grow it back out of the icon
  function restoreWin(w) {
    delete w.dataset.min;
    w.anim?.cancel();
    w.style.pointerEvents = "";
    w.style.animation = "none"; // skip the normal open animation
    w.hidden = false;
    front(w);
    if (!calm) {
      w.anim = w.animate(
        [
          { transform: intoDock(w), opacity: 0 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 380, easing: "cubic-bezier(.2,.8,.3,1)" },
      );
    }
  }

  function openWin(w) {
    if (w.dataset.min) return restoreWin(w);
    const wasClosing = w.classList.contains("closing");
    w.classList.remove("closing");
    if (!w.hidden) {
      // already open (or reopened mid-close): just bring it forward
      if (wasClosing) dockBtn(w)?.classList.add("running");
      return front(w);
    }
    w.hidden = false;
    if (!w.style.left) {
      // first open: roughly centred, each app slightly offset so they don't stack exactly
      const [ox, oy] = offsets[w.id] || [0, 0];
      keepOnScreen(
        w,
        (innerWidth - w.offsetWidth) / 2 + ox,
        (innerHeight - w.offsetHeight) / 2 + oy - 30,
      );
    }
    front(w);
    dockBtn(w)?.classList.add("running");
    w.querySelector("[data-close]").focus({ preventScroll: true });
  }

  function closeWin(w) {
    if (w.hidden || w.classList.contains("closing")) return;
    dockBtn(w)?.classList.remove("running");
    w.style.animation = ""; // let the CSS close animation run (restore sets this to none)
    if (calm) {
      w.hidden = true;
      return;
    }
    w.classList.add("closing");
    const done = (e) => {
      if (e.target !== w) return; // ignore animations of things inside the window
      w.removeEventListener("animationend", done);
      if (w.classList.contains("closing")) {
        w.hidden = true;
        w.classList.remove("closing");
      }
    };
    w.addEventListener("animationend", done);
  }

  document.querySelectorAll("[data-open]").forEach((b) => {
    b.onclick = () => openWin($(b.dataset.open));
  });

  document.querySelectorAll(".appwin").forEach((w) => {
    w.querySelector("[data-close]").onclick = () => closeWin(w);
    w.querySelector("[data-min]").onclick = () => minimizeWin(w);
    w.addEventListener("pointerdown", () => front(w));

    // drag by the title bar
    const bar = w.querySelector(".bar");
    let dx = 0,
      dy = 0,
      id = null;
    bar.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest("button")) return;
      dx = e.clientX - w.offsetLeft;
      dy = e.clientY - w.offsetTop;
      id = e.pointerId;
      bar.setPointerCapture(id);
      w.classList.add("dragging");
    });
    bar.addEventListener("pointermove", (e) => {
      if (e.pointerId === id) keepOnScreen(w, e.clientX - dx, e.clientY - dy);
    });
    const drop = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      w.classList.remove("dragging");
    };
    bar.addEventListener("pointerup", drop);
    bar.addEventListener("pointercancel", drop);
  });

  // Escape closes the front-most app window (when the code window isn't open)
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || isOpen || !loaded) return;
    const open = [...document.querySelectorAll(".appwin:not([hidden])")];
    if (open.length) closeWin(open.sort((a, b) => b.style.zIndex - a.style.zIndex)[0]);
  });

  addEventListener("resize", () => {
    document
      .querySelectorAll(".appwin:not([hidden])")
      .forEach((w) => keepOnScreen(w, w.offsetLeft, w.offsetTop));
  });
}

// click sound: a short, crisp mechanical "click" on every button
let cx, clickNoise;
function pop() {
  try {
    cx ??= new (window.AudioContext || window.webkitAudioContext)();
    cx.resume();
    const t = cx.currentTime,
      pitch = 0.94 + Math.random() * 0.12; // tiny variation so repeated clicks feel natural

    // a very short burst of noise that dies away fast: the "tick"
    if (!clickNoise) {
      const len = Math.floor(cx.sampleRate * 0.03);
      clickNoise = cx.createBuffer(1, len, cx.sampleRate);
      const d = clickNoise.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.12));
    }
    const n = cx.createBufferSource(),
      band = cx.createBiquadFilter(),
      nv = cx.createGain();
    n.buffer = clickNoise;
    band.type = "bandpass";
    band.frequency.value = 3800 * pitch;
    band.Q.value = 1.2;
    nv.gain.value = 0.55;
    n.connect(band);
    band.connect(nv);
    nv.connect(cx.destination);
    n.start(t);

    // a quick low knock underneath: the "body" of the click
    const o = cx.createOscillator(),
      v = cx.createGain();
    o.type = "triangle";
    o.frequency.value = 520 * pitch;
    v.gain.setValueAtTime(0.0001, t);
    v.gain.exponentialRampToValueAtTime(0.12, t + 0.002);
    v.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    o.connect(v);
    v.connect(cx.destination);
    o.start(t);
    o.stop(t + 0.04);
  } catch (e) {}
}
document.addEventListener(
  "pointerdown",
  (e) => {
    if (e.button === 0 && e.target.closest?.("button,summary,a,#load")) pop();
  },
  true,
);
document.addEventListener(
  "keydown",
  (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.closest?.("button,summary,a")) pop();
  },
  true,
);
const start = find();
show(start || "README.md", false);
if (start) {
  $("load").remove();
  loaded = true;
  done();
  openApp(true);
} else {
  // show the spinner until the page has loaded, for at least 1.5 seconds
  const minTime = new Promise((res) => setTimeout(res, calm ? 200 : 1500)),
    pageLoaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((res) => addEventListener("load", res, { once: true }));
  Promise.all([minTime, pageLoaded]).then(endLoad);
  loadT = setTimeout(endLoad, 6000); // fallback if something never finishes loading
}
