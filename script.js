const ICONS = [
  { id: "about", label: "My Computer", sub: "About Me", icon: "💻", x: 18, y: 18 },
  { id: "resume", label: "My Documents", sub: "Resume", icon: "📄", x: 18, y: 108 },
  { id: "projects", label: "Projects", sub: "Explorer", icon: "📁", x: 18, y: 198 },
  { id: "experience", label: "Experience", sub: "Work", icon: "🧰", x: 18, y: 288 },
  { id: "skills", label: "Skills", sub: "Manager", icon: "⚙", x: 118, y: 18 },
  { id: "contact", label: "Contact", sub: "Address Book", icon: "✉", x: 118, y: 108 },
  { id: "lessons", label: "Recycle Bin", sub: "Lessons", icon: "🗑", x: 118, y: 198 },
  { id: "social", label: "Internet Explorer", sub: "Social Links", icon: "🌐", x: 118, y: 288 },
  { id: "shooter", label: "Snake Game", sub: "Classic Game", icon: "🐍", x: 218, y: 18 }
];

const PROJECTS = [
  {
    id: "olist",
    folder: "Olist E-Commerce Analysis",
    title: "OlistAnalysis.exe",
    image: "assets/thumbs/olist.jpeg",
    tags: ["Python", "PostgreSQL", "Power BI", "DAX"],
    features: [
      "Analyzed a multi-table relational dataset of 96,000+ customer orders to evaluate purchasing behavior, logistics bottlenecks, and revenue growth",
      "Implemented RFM segmentation and cohort retention analysis to identify high-value customer clusters and seasonal drop-off rates",
      "Developed an end-to-end Power BI report pinpointing delivery delay patterns, with recommendations to mitigate a key driver of customer dissatisfaction"
    ],
    body: "Olist E-Commerce Customer & Revenue Analysis using Python, PostgreSQL, Power BI, and DAX across 96,000+ customer orders.",
    screenshots: [
      { src: "assets/thumbs/olist.jpeg", label: "Olist Overview Dashboard" },
      { src: "outputs/olist/monthly_trend.png", label: "Monthly Revenue & Order Trend" },
      { src: "outputs/olist/cohort_retention_heatmap.png", label: "Cohort Retention Heatmap" },
      { src: "outputs/olist/rfm_segment_distribution.png", label: "RFM Customer Segment Distribution" },
      { src: "outputs/olist/rfm_segment_revenue.png", label: "RFM Segment Revenue" },
      { src: "outputs/olist/category_revenue.png", label: "Category Revenue Analysis" },
      { src: "outputs/olist/late_delivery_by_category.png", label: "Late Delivery by Category" },
      { src: "outputs/olist/delay_vs_review.png", label: "Delivery Delay vs Review Score" },
      { src: "outputs/olist/delivery_time_dist.png", label: "Delivery Time Distribution" },
      { src: "outputs/olist/seller_performance.png", label: "Seller Performance Analysis" },
      { src: "outputs/olist/state_analysis.png", label: "State-Wise Sales Analysis" },
      { src: "outputs/olist/payment_distribution.png", label: "Payment Method Distribution" }
    ]
  },
  {
    id: "banking_churn",
    folder: "Banking Churn & BI Dashboard",
    title: "BankingChurnBI.exe",
    image: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230b2b6b'/%3E%3Cstop offset='100%25' stop-color='%23185adb'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='360' fill='url(%23g)'/%3E%3Crect x='36' y='36' width='568' height='288' rx='10' fill='rgba(255,255,255,0.08)' stroke='rgba(255,255,255,0.22)'/%3E%3Ctext x='64' y='88' fill='%23f2c811' font-family='Tahoma,Arial,sans-serif' font-size='20' font-weight='700'%3EPOWER BI %C2%B7 CHURN INTELLIGENCE%3C/text%3E%3Ctext x='64' y='124' fill='%23ffffff' font-family='Tahoma,Arial,sans-serif' font-size='26' font-weight='700'%3EBanking Customer Churn %26 BI Dashboard%3C/text%3E%3Crect x='64' y='156' width='156' height='74' rx='6' fill='rgba(255,255,255,0.12)'/%3E%3Ctext x='80' y='186' fill='%23a9c8ff' font-family='Tahoma,Arial,sans-serif' font-size='13'%3ECUSTOMERS ANALYZED%3C/text%3E%3Ctext x='80' y='215' fill='%23ffffff' font-family='Tahoma,Arial,sans-serif' font-size='24' font-weight='700'%3E10,000+%3C/text%3E%3Crect x='240' y='156' width='156' height='74' rx='6' fill='rgba(255,255,255,0.12)'/%3E%3Ctext x='256' y='186' fill='%23a9c8ff' font-family='Tahoma,Arial,sans-serif' font-size='13'%3ECORE STACK%3C/text%3E%3Ctext x='256' y='215' fill='%23f2c811' font-family='Tahoma,Arial,sans-serif' font-size='18' font-weight='700'%3EPower BI %C2%B7 DAX%3C/text%3E%3Crect x='416' y='156' width='160' height='74' rx='6' fill='rgba(255,255,255,0.12)'/%3E%3Ctext x='432' y='186' fill='%23a9c8ff' font-family='Tahoma,Arial,sans-serif' font-size='13'%3EANALYTICS%3C/text%3E%3Ctext x='432' y='215' fill='%236ef3a5' font-family='Tahoma,Arial,sans-serif' font-size='18' font-weight='700'%3ESQL %C2%B7 Python%3C/text%3E%3Crect x='64' y='254' width='512' height='40' rx='6' fill='rgba(0,0,0,0.22)'/%3E%3Ctext x='80' y='279' fill='%23e2ecff' font-family='Tahoma,Arial,sans-serif' font-size='14'%3EDAX Measures %E2%80%A2 Cohort Tracking %E2%80%A2 Churn-Risk Behavioral Metrics%3C/text%3E%3C/svg%3E",
    tags: ["Python", "SQL", "Power BI", "DAX", "Scikit-learn"],
    features: [
      "Built an interactive churn intelligence dashboard analyzing customer transaction history, product adoption, and demographic segments",
      "Extracted and transformed 10,000+ customer records using SQL and Pandas, engineering key churn-risk behavioral metrics",
      "Designed DAX measures and cohort tracking views to help account management teams proactively target high-risk accounts and support retention strategies"
    ],
    body: "Interactive banking customer churn intelligence dashboard powered by SQL, Python (Pandas, Scikit-learn), Power BI, and DAX."
  },
  {
    id: "codeprism",
    folder: "CodePrism — Skill Lab",
    title: "CodePrism.exe",
    image: "assets/thumbs/CodePrism.jpeg",
    tags: ["Python", "Streamlit", "AST", "SQLite", "Data Analytics", "Backend"],
    features: [
      "Developed end-to-end skill intelligence platform using AST",
      "Engineered analytics engine (Brier Scores, Speed Indices)",
      "Integrated LeetCode/Codeforces APIs via GraphQL/REST",
      "Streamlit dashboard for visualizing performance trends"
    ],
    body: "Built a code analysis platform using Python's AST module to detect structural patterns and algorithmic heuristics."
  },
  {
    id: "eda",
    folder: "Intelligent EDA Engine",
    title: "EDAEngine.exe",
    image: "assets/thumbs/OptiEDA_Engine.jpeg",
    tags: ["Python", "Pandas", "Data Profiling", "Performance Analysis", "Data Science"],
    features: [
      "Profiles datasets to recommend optimal EDA tools",
      "Analyzes structural and computational characteristics",
      "Benchmarked multiple automated EDA libraries",
      "Evaluated scalability and memory efficiency"
    ],
    body: "An intelligent data analysis helper that optimizes exploratory workflows based on dataset characteristics."
  },
  {
    id: "ai_resume",
    folder: "AI Resume Screener",
    title: "ResumeScanner.exe",
    image: "assets/thumbs/ai_resume_screener.png",
    tags: ["Python", "NLP", "LLM", "OpenAI", "SpaCy", "Flask", "Backend"],
    features: [
      "Reduced screening time by 65% via automated ranking",
      "NLP pipeline (NLTK/SpaCy) for entity extraction",
      "LLM-based resume-to-JD scoring (90% accuracy)",
      "Built structured REST endpoints for integration"
    ],
    body: "Built an end-to-end recruitment automation tool using NLP and ML to parse resumes and score candidates."
  },
  {
    id: "car_price",
    folder: "Car Price Prediction",
    title: "CarPricePredictor.exe",
    image: "assets/thumbs/car_price_prediction.png",
    tags: ["Python", "Scikit-learn", "Pandas", "Streamlit", "Machine Learning"],
    features: [
      "Achieved R² score of 0.89 using advanced regression",
      "Trained on 10k+ vehicle records",
      "Thorough EDA and feature engineering for Random Forest",
      "Live Streamlit app for real-time price estimation"
    ],
    body: "A machine learning app for vehicle price prediction using regression techniques and a Streamlit interface."
  },
  {
    id: "fire",
    folder: "Fire Safety Initiative",
    title: "FireRisk.exe",
    image: "assets/thumbs/fire_safety_initiative.png",
    tags: ["Python", "SQLite", "Data Analysis", "ETL", "Data Engineering"],
    features: [
      "Improved fire risk prediction accuracy by 20%",
      "Analyzed multi-year incident data for high-risk zones",
      "Automated ETL scripts for raw emergency service logs",
      "Structured incident trends into SQLite database"
    ],
    body: "A data initiative focused on fire risk analysis with automated ETL and historical incident trend modeling."
  },
  {
    id: "styleswap",
    folder: "StyleSwap (E-commerce)",
    title: "StyleSwap.exe",
    image: "assets/thumbs/styleswap.png",
    tags: ["Node.js", "Tailwind", "Web", "Backend"],
    features: [
      "High-performance fashion marketplace",
      "Improved image load performance by 40%",
      "RESTful APIs for product management",
      "Responsive UI with sustainable shopping toggles"
    ],
    body: "A modern fashion marketplace built for performance and sustainability."
  },
  {
    id: "car_rental",
    folder: "Car Rental DBMS",
    title: "CarRental.exe",
    image: "assets/thumbs/car_rental_dbms.png",
    tags: ["Python", "MySQL", "Database Design", "SQL", "Backend"],
    features: [
      "Reduced query latency by 30% for high-concurrency",
      "Normalized relational schema for inventory",
      "Complex SQL for tracking and billing",
      "Robust management system for bookings"
    ],
    body: "A high-concurrency car rental database management system."
  },
  {
    id: "wheels",
    folder: "Wheels on Demand",
    title: "WheelsOnDemand.exe",
    image: "assets/thumbs/wheels_on_demand.png",
    tags: ["Java", "JDBC", "MySQL", "Backend", "Database"],
    features: [
      "Optimized JDBC connection pooling (100+ users)",
      "Full CRUD functionality for car rental",
      "Complex stored procedures for tracking",
      "Robust backend logic with Java and MySQL"
    ],
    body: "Java-based car rental management system optimized for concurrent users."
  },
  {
    id: "mess",
    folder: "Mess Oversight System",
    title: "MessOversight.exe",
    image: "assets/thumbs/mess_oversight.png",
    tags: ["Python", "SQL", "Flask", "Matplotlib", "Backend"],
    features: [
      "Automated billing and inventory (saved 15+ hours/week)",
      "Full-featured tool for hostel mess services",
      "Relational schema for daily consumption logs",
      "Visualization of financial logs with Matplotlib"
    ],
    body: "Automated management tool for hostel mess billing and inventory."
  },
  {
    id: "bank",
    folder: "Banking Logic Suite",
    title: "BankingLogic.exe",
    image: "assets/thumbs/bank_account_test.png",
    tags: ["Java", "JUnit", "Software Testing", "Backend"],
    features: [
      "100% reliability through rigorous unit testing",
      "Complex transactional logic (transfers, deposits)",
      "Comprehensive JUnit test cases for edge cases",
      "Ensured stability of core banking operations"
    ],
    body: "A core banking logic suite focused on reliability and transactional integrity."
  }
];

const SCREENSHOTS = PROJECTS.map(project => project.image);

const EXPERIENCES = [
  {
    id: "wipro",
    company: "Wipro Limited",
    role: "Data Analyst",
    location: "Pune, Maharashtra",
    dates: "Jan 2024 – Present",
    tags: ["Power BI", "DAX", "Power Query", "SQL", "Python", "ETL", "Tableau", "Agile"],
    bullets: [
      "Designed, built, and deployed 10+ interactive Power BI dashboards tracking core operational KPIs, supporting data-driven decision-making for executive leadership.",
      "Engineered end-to-end automated ETL pipelines using Python and SQL, eliminating manual spreadsheet updates and reducing recurring reporting turnaround time by 35%.",
      "Authored and tuned complex SQL queries (CTEs, window functions, stored procedures) across large-scale relational databases, improving query runtime by 25% for high-frequency reports.",
      "Collaborated with cross-functional business stakeholders to gather technical specifications and translate raw business questions into scalable data models and analytics workflows.",
      "Implemented data cleansing, profiling, and validation routines in Python, boosting reporting accuracy and data consistency across disparate enterprise sources.",
      "Championed Agile practices (Sprint Planning, Stand-ups, Retrospectives) to deliver analytics solutions, ad-hoc research, and trend analyses ahead of sprint deadlines."
    ]
  }
];

const SKILLS = {
  "Business Intelligence & Analytics": [["Power BI (DAX, Power Query)", 95], ["Tableau", 88], ["Advanced Excel (Pivot Tables)", 92], ["Data Modeling", 90], ["KPI Development", 94]],
  "Languages & Databases": [["Python (Pandas, NumPy, Scikit-learn)", 94], ["SQL & PL/SQL", 95], ["PostgreSQL", 90], ["MySQL", 90], ["SQLite", 86], ["MongoDB", 78]],
  "Analytics Methodologies": [["Exploratory Data Analysis (EDA)", 95], ["Cohort Analysis", 92], ["RFM Segmentation", 92], ["Statistical Modeling", 86], ["Data Profiling & Validation", 92]],
  "Tools & Frameworks": [["Git / GitHub", 92], ["Jupyter Notebook", 92], ["VS Code", 90], ["Streamlit", 88], ["REST APIs", 86], ["Linux", 84]]
};

const state = {
  z: 20,
  windows: new Map(),
  activeProject: PROJECTS[0],
  developerMode: false,
  konami: []
};

const $ = (selector, root = document) => root.querySelector(selector);
const desktopIcons = $("#desktopIcons");
const windowLayer = $("#windowLayer");
const startMenu = $("#startMenu");
const taskbarApps = $("#taskbarApps");

function xpSound() {
  try {
    const ctx = new AudioContext();
    const notes = [523, 659, 784, 1046];
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, ctx.currentTime + index * 0.12);
      gain.gain.linearRampToValueAtTime(0.045, ctx.currentTime + index * 0.12 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.12 + 0.28);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + index * 0.12);
      osc.stop(ctx.currentTime + index * 0.12 + 0.32);
    });
  } catch {
    /* Browser may block audio until user interaction. */
  }
}

function boot() {
  const bootScreen = $("#bootScreen");
  const dismiss = () => {
    if (bootScreen) {
      bootScreen.classList.add("hidden");
      bootScreen.style.display = "none";
      bootScreen.style.pointerEvents = "none";
    }
    xpSound();
  };
  setTimeout(dismiss, 2200);
  if (bootScreen) {
    bootScreen.addEventListener("click", dismiss);
  }
}

function renderIcons() {
  const isMobile = window.innerWidth <= 820;
  ICONS.forEach(item => {
    const button = document.createElement("button");
    button.className = `desktop-icon ${item.class || ""}`;
    button.type = "button";
    button.dataset.id = item.id;
    if (!isMobile) {
      button.style.left = `${item.x}px`;
      button.style.top = `${item.y}px`;
    }
    button.innerHTML = `<div class="xp-icon">${item.icon}</div><span>${item.label}<br>${item.sub}</span>`;

    button.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll(".desktop-icon").forEach(icon => icon.classList.remove("selected"));
      button.classList.add("selected");
      if (isMobile) {
        openWindow(item.id);
      }
    });

    button.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      openWindow(item.id);
    });

    if (!isMobile) {
      makeDraggable(button, button);
    }
    desktopIcons.appendChild(button);
  });
}

function getDesktopBounds() {
  const w = windowLayer?.clientWidth || window.innerWidth;
  const h = windowLayer?.clientHeight || Math.max(260, window.innerHeight - 40);
  return { w, h };
}

function fitWindowToBounds(win, desired = {}) {
  if (window.innerWidth <= 820 || win.classList.contains("maximized")) return;
  const bounds = getDesktopBounds();
  const desiredW = desired.w ?? (parseFloat(win.style.width) || 720);
  const desiredH = desired.h ?? (parseFloat(win.style.height) || 470);
  const margin = 8;

  const w = Math.min(desiredW, Math.max(320, bounds.w - margin * 2));
  const h = Math.min(desiredH, Math.max(220, bounds.h - margin * 2));

  const rawX = desired.x ?? (parseFloat(win.style.left) || 260);
  const rawY = desired.y ?? (parseFloat(win.style.top) || 32);
  const x = Math.max(margin, Math.min(rawX, Math.max(margin, bounds.w - w - margin)));
  const y = Math.max(margin, Math.min(rawY, Math.max(margin, bounds.h - h - margin)));

  win.style.width = `${w}px`;
  win.style.height = `${h}px`;
  win.style.left = `${x}px`;
  win.style.top = `${y}px`;
}

function makeDraggable(node, handle) {
  if (window.innerWidth <= 820) return; // Disable dragging on mobile
  let dragging = false;
  let hasMoved = false;
  let startX = 0;
  let startY = 0;
  let initialX = 0;
  let initialY = 0;

  handle.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    dragging = true;
    hasMoved = false;
    startX = event.clientX;
    startY = event.clientY;

    if (node.classList.contains("maximized")) {
      toggleMaximize(node);
      initialX = Math.max(0, event.clientX - node.offsetWidth / 2);
      initialY = Math.max(0, event.clientY - 15);
      node.style.left = `${initialX}px`;
      node.style.top = `${initialY}px`;
    } else {
      initialX = node.offsetLeft;
      initialY = node.offsetTop;
    }

    node.style.zIndex = ++state.z;
  });

  handle.addEventListener("pointermove", event => {
    if (!dragging) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.hypot(dx, dy) > 5) {
      if (!hasMoved) {
        hasMoved = true;
        try { handle.setPointerCapture(event.pointerId); } catch {}
      }
      const bounds = getDesktopBounds();
      const maxX = Math.max(0, bounds.w - (node.classList.contains("xp-window") ? 80 : node.offsetWidth || 92));
      const maxY = Math.max(0, bounds.h - (node.classList.contains("xp-window") ? 32 : node.offsetHeight || 80));
      node.style.left = `${Math.max(0, Math.min(initialX + dx, maxX))}px`;
      node.style.top = `${Math.max(0, Math.min(initialY + dy, maxY))}px`;
    }
  });

  handle.addEventListener("pointerup", event => {
    if (dragging) {
      dragging = false;
      try {
        if (handle.hasPointerCapture && handle.hasPointerCapture(event.pointerId)) {
          handle.releasePointerCapture(event.pointerId);
        }
      } catch {}
    }
  });
}

function toggleMaximize(win) {
  const maxBtn = win.querySelector('[data-action="max"]');
  const isMaximized = win.classList.contains("maximized");

  if (!isMaximized) {
    win.dataset.prevLeft = win.style.left;
    win.dataset.prevTop = win.style.top;
    win.dataset.prevWidth = win.style.width;
    win.dataset.prevHeight = win.style.height;

    win.classList.add("maximized");
    win.style.left = "0px";
    win.style.top = "0px";
    win.style.width = "100%";
    win.style.height = "100%";

    if (maxBtn) {
      maxBtn.innerHTML = "❐";
      maxBtn.title = "Restore Down";
    }
  } else {
    win.classList.remove("maximized");
    win.style.left = win.dataset.prevLeft || "100px";
    win.style.top = win.dataset.prevTop || "32px";
    win.style.width = win.dataset.prevWidth || "720px";
    win.style.height = win.dataset.prevHeight || "470px";
    fitWindowToBounds(win);

    if (maxBtn) {
      maxBtn.innerHTML = "□";
      maxBtn.title = "Maximize";
    }
  }
}

function windowTemplate(id, title, content, size = {}) {
  if (state.windows.has(id)) {
    const existing = state.windows.get(id);
    existing.classList.remove("minimized");
    fitWindowToBounds(existing);
    focusWindow(existing);
    return existing;
  }

  const win = document.createElement("section");
  win.className = "xp-window";
  win.dataset.id = id;
  const openCount = state.windows.size;
  const desired = {
    w: size.w || 720,
    h: size.h || 470,
    x: size.x ?? (240 + openCount * 24),
    y: size.y ?? (32 + openCount * 22)
  };
  win.innerHTML = `
    <header class="title-bar">
      <span class="title-text"><span>🪟</span>${title}</span>
      <div class="window-buttons">
        <button type="button" data-action="min" title="Minimize">_</button>
        <button type="button" data-action="max" title="Maximize">□</button>
        <button type="button" data-action="close" class="close" title="Close">×</button>
      </div>
    </header>
    <div class="window-body">${content}</div>
  `;

  windowLayer.appendChild(win);
  state.windows.set(id, win);
  fitWindowToBounds(win, desired);
  const titleBar = $(".title-bar", win);
  makeDraggable(win, titleBar);
  titleBar.addEventListener("dblclick", (e) => {
    if (e.target.closest(".window-buttons")) return;
    toggleMaximize(win);
  });
  focusWindow(win);
  addTaskbarTab(id, title);

  win.addEventListener("pointerdown", () => focusWindow(win));
  win.querySelectorAll(".window-buttons button").forEach(btn => {
    btn.addEventListener("pointerdown", e => e.stopPropagation());
  });

  win.querySelector('[data-action="close"]').addEventListener("click", (e) => {
    e.stopPropagation();
    closeWindow(id);
  });
  win.querySelector('[data-action="min"]').addEventListener("click", (e) => {
    e.stopPropagation();
    minimizeWindow(id);
  });
  win.querySelector('[data-action="max"]').addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMaximize(win);
  });

  return win;
}

function focusWindow(win) {
  win.style.zIndex = ++state.z;
  document.querySelectorAll(".task-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.id === win.dataset.id));
}

function addTaskbarTab(id, title) {
  const tab = document.createElement("button");
  tab.className = "task-tab active";
  tab.dataset.id = id;
  tab.textContent = title;
  tab.addEventListener("click", () => {
    const win = state.windows.get(id);
    if (!win) return;
    win.classList.toggle("minimized");
    if (!win.classList.contains("minimized")) focusWindow(win);
  });
  document.querySelectorAll(".task-tab").forEach(item => item.classList.remove("active"));
  taskbarApps.appendChild(tab);
}

function closeWindow(id) {
  const win = state.windows.get(id);
  if (win) win.remove();
  state.windows.delete(id);
  const tab = $(`.task-tab[data-id="${id}"]`);
  if (tab) tab.remove();
}

function minimizeWindow(id) {
  const win = state.windows.get(id);
  if (win) win.classList.add("minimized");
  const tab = $(`.task-tab[data-id="${id}"]`);
  if (tab) tab.classList.remove("active");
}

function openPlaneShooter() {
  const win = windowTemplate("shooter", "Retro Shooter.exe", `
    <div class="shooter-container" id="shooterWrapper">
      <canvas id="shooterCanvas" width="600" height="400"></canvas>
      <div class="shooter-ui">
        <div id="shooterScore">Score: 0 | High: 0</div>
        <button id="shooterStart" class="xp-button">Start Mission</button>
      </div>
    </div>
  `, { w: 640, h: 480 });

  const canvas = $("#shooterCanvas", win);
  const ctx = canvas.getContext("2d");
  const scoreEl = $("#shooterScore", win);
  const startBtn = $("#shooterStart", win);
  
  let gameRunning = false;
  let gameState = 'start'; // 'start', 'playing', 'gameover'
  let score = 0;
  let highScore = parseInt(localStorage.getItem("xp_shooter_highscore") || "0", 10);
  let lives = 3;
  let player = { x: 50, y: 200, w: 34, h: 22, invincibilityFrames: 0, tripleShotTime: 0 };
  let bullets = [];
  let enemyBullets = [];
  let enemies = [];
  let powerups = [];
  let particles = [];
  let frames = 0;
  let requestId = null;
  let lastShootTime = 0;
  let shakeTime = 0;
  let shakeIntensity = 0;
  
  let mouse = { x: 50, y: 200 };
  let keys = {};
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
  }

  function playSynthSound(type) {
    try {
      const audio = getAudioContext();
      if (audio.state === "suspended") audio.resume();
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.connect(gain);
      gain.connect(audio.destination);
      
      if (type === 'shoot') {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(600, audio.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audio.currentTime + 0.12);
        gain.gain.setValueAtTime(0.04, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.12);
        osc.start();
        osc.stop(audio.currentTime + 0.12);
      } else if (type === 'hit') {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(120, audio.currentTime);
        osc.frequency.linearRampToValueAtTime(40, audio.currentTime + 0.15);
        gain.gain.setValueAtTime(0.12, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.15);
        osc.start();
        osc.stop(audio.currentTime + 0.15);
      } else if (type === 'explosion') {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(160, audio.currentTime);
        osc.frequency.exponentialRampToValueAtTime(10, audio.currentTime + 0.35);
        gain.gain.setValueAtTime(0.18, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.35);
        osc.start();
        osc.stop(audio.currentTime + 0.35);
      } else if (type === 'powerup') {
        osc.type = "sine";
        osc.frequency.setValueAtTime(220, audio.currentTime);
        osc.frequency.linearRampToValueAtTime(440, audio.currentTime + 0.08);
        osc.frequency.linearRampToValueAtTime(880, audio.currentTime + 0.18);
        gain.gain.setValueAtTime(0.06, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.22);
        osc.start();
        osc.stop(audio.currentTime + 0.22);
      } else if (type === 'gameover') {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(280, audio.currentTime);
        osc.frequency.linearRampToValueAtTime(140, audio.currentTime + 0.25);
        osc.frequency.linearRampToValueAtTime(70, audio.currentTime + 0.6);
        gain.gain.setValueAtTime(0.08, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.6);
        osc.start();
        osc.stop(audio.currentTime + 0.6);
      }
    } catch (e) {
      // Audio context blocked or not supported
    }
  }

  function triggerShake(time, intensity) {
    shakeTime = time;
    shakeIntensity = intensity;
  }

  function createExplosion(x, y, color, count = 12) {
    for (let i = 0; i < count; i++) {
      particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 7,
        vy: (Math.random() - 0.5) * 7,
        size: Math.random() * 4 + 1.5,
        color: color,
        alpha: 1,
        decay: Math.random() * 0.025 + 0.015
      });
    }
  }

  function spawnEnemy() {
    const rand = Math.random();
    let type = 'ufo';
    let hp = 1;
    let speed = 2 + Math.random() * 2;
    let color = '#ff3333';
    let w = 26;
    let h = 20;
    
    if (rand < 0.2) {
      type = 'dart';
      speed = 5 + Math.random() * 2;
      color = '#3388ff';
      w = 20;
      h = 14;
    } else if (rand < 0.35) {
      type = 'bomber';
      speed = 1 + Math.random() * 0.8;
      hp = 3;
      color = '#ffbb00';
      w = 34;
      h = 32;
    }

    enemies.push({
      x: 600,
      y: Math.random() * 320 + 30,
      w: w,
      h: h,
      type: type,
      hp: hp,
      maxHp: hp,
      speed: speed,
      color: color,
      shootCooldown: type === 'bomber' ? 30 + Math.random() * 40 : 0
    });
  }

  function rectIntersect(r1, r2) {
    return r1.x < r2.x + r2.w && r1.x + r1.w > r2.x && r1.y < r2.y + r2.h && r1.y + r1.h > r2.y;
  }

  function shoot() {
    if (frames - lastShootTime < 10) return; // limit fire rate
    lastShootTime = frames;
    playSynthSound('shoot');
    
    if (player.tripleShotTime > 0) {
      bullets.push({ x: player.x + player.w, y: player.y + player.h / 2 - 2, w: 12, h: 4, vx: 10, vy: 0 });
      bullets.push({ x: player.x + player.w, y: player.y + player.h / 2 - 6, w: 12, h: 4, vx: 9.6, vy: -2 });
      bullets.push({ x: player.x + player.w, y: player.y + player.h / 2 + 2, w: 12, h: 4, vx: 9.6, vy: 2 });
    } else {
      bullets.push({ x: player.x + player.w, y: player.y + player.h / 2 - 2, w: 12, h: 4, vx: 10, vy: 0 });
    }
  }

  function handleHit() {
    if (player.invincibilityFrames > 0) return;
    lives--;
    player.invincibilityFrames = 60; // 1 second of invincibility at 60fps
    triggerShake(15, 8);
    
    if (lives <= 0) {
      createExplosion(player.x + player.w/2, player.y + player.h/2, '#00ffcc', 35);
      createExplosion(player.x + player.w/2, player.y + player.h/2, '#ffffff', 20);
      gameOver();
    } else {
      playSynthSound('hit');
    }
  }

  function update() {
    if (!gameRunning) return;
    frames++;

    // Enemy Spawning
    const spawnRate = Math.max(25, 50 - Math.floor(score / 150) * 5);
    if (frames % spawnRate === 0) spawnEnemy();

    // Player Cooldowns
    if (player.invincibilityFrames > 0) player.invincibilityFrames--;
    if (player.tripleShotTime > 0) player.tripleShotTime--;

    // Key Movement
    let dx = 0;
    let dy = 0;
    const speed = 5.5;
    if (keys['w'] || keys['ArrowUp']) dy = -speed;
    if (keys['s'] || keys['ArrowDown']) dy = speed;
    if (keys['a'] || keys['ArrowLeft']) dx = -speed;
    if (keys['d'] || keys['ArrowRight']) dx = speed;

    if (dx !== 0 || dy !== 0) {
      player.x = Math.max(10, Math.min(250, player.x + dx));
      player.y = Math.max(10, Math.min(380 - player.h, player.y + dy));
      // update mouse to sync with player if keyboard is used
      mouse.x = player.x + player.w/2;
      mouse.y = player.y + player.h/2;
    } else {
      // Mouse Smooth Follow
      player.x += (mouse.x - player.w/2 - player.x) * 0.15;
      player.y += (mouse.y - player.h/2 - player.y) * 0.15;
      player.x = Math.max(10, Math.min(250, player.x));
      player.y = Math.max(10, Math.min(380 - player.h, player.y));
    }

    if (keys[' '] || keys['Spacebar']) shoot();

    // Bullets update
    bullets.forEach(b => {
      b.x += b.vx;
      b.y += b.vy;
      if (b.x > 610 || b.y < -10 || b.y > 410) b.dead = true;
    });

    // Enemy Bullets update
    enemyBullets.forEach(eb => {
      eb.x -= eb.speed;
      if (eb.x < -20) {
        eb.dead = true;
      } else if (rectIntersect(eb, player)) {
        eb.dead = true;
        handleHit();
      }
    });

    // Particles update
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;
      if (p.alpha <= 0) p.dead = true;
    });

    // Powerups update
    powerups.forEach(pw => {
      pw.x -= 2;
      if (pw.x < -20) {
        pw.dead = true;
      } else if (rectIntersect(pw, player)) {
        pw.dead = true;
        playSynthSound('powerup');
        if (pw.type === 'shield') {
          lives = Math.min(4, lives + 1);
        } else if (pw.type === 'weapon') {
          player.tripleShotTime = 400; // ~7 seconds
        } else if (pw.type === 'bomb') {
          triggerShake(20, 15);
          playSynthSound('explosion');
          enemies.forEach(e => {
            e.dead = true;
            createExplosion(e.x + e.w/2, e.y + e.h/2, e.color, 10);
            score += e.scoreVal;
          });
        }
      }
    });

    // Enemies update
    enemies.forEach(e => {
      e.x -= e.speed;
      
      // Sinusoidal movement for UFOs
      if (e.type === 'ufo') {
        e.y += Math.sin(frames * 0.08) * 2;
      }
      
      // Fire shooter bullets for Gold Bombers
      if (e.type === 'bomber') {
        e.shootCooldown--;
        if (e.shootCooldown <= 0) {
          enemyBullets.push({ x: e.x, y: e.y + e.h/2 - 2, w: 8, h: 4, speed: 4.5 });
          e.shootCooldown = 90 + Math.random() * 80;
        }
      }

      if (e.x < -35) {
        e.dead = true;
        score = Math.max(0, score - 5);
      }

      // Check collision with Player
      if (rectIntersect(player, e)) {
        e.dead = true;
        createExplosion(e.x + e.w/2, e.y + e.h/2, e.color, 12);
        handleHit();
      }

      // Check collision with Bullets
      bullets.forEach(b => {
        if (b.dead || e.dead) return;
        if (rectIntersect(b, e)) {
          b.dead = true;
          e.hp--;
          createExplosion(b.x, b.y, '#ffff00', 4);
          
          if (e.hp <= 0) {
            e.dead = true;
            playSynthSound('explosion');
            createExplosion(e.x + e.w/2, e.y + e.h/2, e.color, 15);
            score += e.scoreVal;
            
            // Drop powerups occasionally (15% chance)
            if (Math.random() < 0.15) {
              const types = ['shield', 'weapon', 'bomb'];
              const type = types[Math.floor(Math.random() * types.length)];
              powerups.push({ x: e.x, y: e.y, w: 18, h: 18, type: type });
            }
          } else {
            playSynthSound('hit');
          }
        }
      });
    });

    // Filter out dead objects
    bullets = bullets.filter(b => !b.dead);
    enemyBullets = enemyBullets.filter(eb => !eb.dead);
    enemies = enemies.filter(e => !e.dead);
    powerups = powerups.filter(pw => !pw.dead);
    particles = particles.filter(p => !p.dead);

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("xp_shooter_highscore", highScore);
    }

    scoreEl.innerText = `Score: ${score} | High: ${highScore}`;
    draw();
    requestId = requestAnimationFrame(update);
  }

  function draw() {
    ctx.clearRect(0, 0, 600, 400);
    ctx.save();
    
    // Screen Shake Translation
    if (shakeTime > 0) {
      const dx = (Math.random() - 0.5) * shakeIntensity;
      const dy = (Math.random() - 0.5) * shakeIntensity;
      ctx.translate(dx, dy);
      shakeTime--;
    }

    // Space Nebula Backdrop
    let nebulaGlow = ctx.createRadialGradient(300, 200, 50, 300, 200, 300);
    nebulaGlow.addColorStop(0, "#080512");
    nebulaGlow.addColorStop(1, "#000000");
    ctx.fillStyle = nebulaGlow;
    ctx.fillRect(0, 0, 600, 400);

    // Stars Parallax scrolling
    ctx.fillStyle = "#fff";
    for (let i = 0; i < 40; i++) {
      let layer = i % 3; // 3 layers of stars
      let speed = layer === 0 ? 0.8 : layer === 1 ? 2 : 4;
      let starSize = layer === 0 ? 1 : layer === 1 ? 1.5 : 2;
      let alpha = layer === 0 ? 0.3 : layer === 1 ? 0.6 : 0.9;
      
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.fillRect((10000 + i * 85 - frames * speed) % 600, (i * 11) % 400, starSize, starSize);
    }

    // Draw Powerups
    powerups.forEach(pw => {
      ctx.save();
      ctx.shadowBlur = 10;
      let pColor = '#00ff00';
      let char = 'S';
      if (pw.type === 'weapon') { pColor = '#ffff00'; char = 'W'; }
      else if (pw.type === 'bomb') { pColor = '#ff3333'; char = 'B'; }
      ctx.shadowColor = pColor;
      ctx.fillStyle = "#111";
      ctx.strokeStyle = pColor;
      ctx.lineWidth = 2;
      ctx.fillRect(pw.x, pw.y, pw.w, pw.h);
      ctx.strokeRect(pw.x, pw.y, pw.w, pw.h);
      
      ctx.fillStyle = pColor;
      ctx.font = 'bold 12px Courier New';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(char, pw.x + pw.w/2, pw.y + pw.h/2);
      ctx.restore();
    });

    // Draw Enemy Bullets
    ctx.fillStyle = "#ff5555";
    ctx.shadowBlur = 5;
    ctx.shadowColor = "#ff0000";
    enemyBullets.forEach(eb => {
      ctx.fillRect(eb.x, eb.y, eb.w, eb.h);
    });
    ctx.shadowBlur = 0;

    // Draw Player Bullets
    ctx.fillStyle = player.tripleShotTime > 0 ? "#00ffff" : "#ffff33";
    bullets.forEach(b => {
      ctx.fillRect(b.x, b.y, b.w, b.h);
    });

    // Draw Player Spaceship
    ctx.save();
    // Engine plume glow
    let plume = 8 + Math.sin(frames * 0.4) * 4;
    let plumeGrad = ctx.createLinearGradient(player.x - plume, player.y + player.h/2, player.x, player.y + player.h/2);
    plumeGrad.addColorStop(0, "rgba(255, 100, 0, 0)");
    plumeGrad.addColorStop(0.5, "rgba(255, 200, 0, 0.8)");
    plumeGrad.addColorStop(1, "rgba(0, 255, 255, 1)");
    ctx.fillStyle = plumeGrad;
    ctx.fillRect(player.x - plume, player.y + player.h/2 - 4, plume, 8);

    if (!(player.invincibilityFrames > 0 && Math.floor(frames / 4) % 2 === 0)) {
      // Wings
      ctx.fillStyle = "#3b5998";
      ctx.beginPath();
      ctx.moveTo(player.x + 4, player.y + player.h/2);
      ctx.lineTo(player.x - 2, player.y - 3);
      ctx.lineTo(player.x + 8, player.y - 3);
      ctx.lineTo(player.x + 16, player.y + player.h/2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(player.x + 4, player.y + player.h/2);
      ctx.lineTo(player.x - 2, player.y + player.h + 3);
      ctx.lineTo(player.x + 8, player.y + player.h + 3);
      ctx.lineTo(player.x + 16, player.y + player.h/2);
      ctx.fill();

      // Fuselage
      ctx.fillStyle = "#eeeeee";
      ctx.beginPath();
      ctx.moveTo(player.x, player.y + player.h/2 - 6);
      ctx.lineTo(player.x + player.w - 8, player.y + player.h/2 - 6);
      ctx.lineTo(player.x + player.w, player.y + player.h/2);
      ctx.lineTo(player.x + player.w - 8, player.y + player.h/2 + 6);
      ctx.lineTo(player.x, player.y + player.h/2 + 6);
      ctx.closePath();
      ctx.fill();

      // Cockpit
      ctx.fillStyle = "#00ffcc";
      ctx.beginPath();
      ctx.moveTo(player.x + player.w - 14, player.y + player.h/2 - 3);
      ctx.lineTo(player.x + player.w - 3, player.y + player.h/2);
      ctx.lineTo(player.x + player.w - 14, player.y + player.h/2 + 3);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Draw Enemies
    enemies.forEach(e => {
      ctx.save();
      ctx.fillStyle = e.color;
      if (e.type === 'ufo') {
        // Red saucer UFO
        ctx.beginPath();
        ctx.ellipse(e.x + e.w/2, e.y + e.h/2, e.w/2, e.h/3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#99ffff";
        ctx.beginPath();
        ctx.arc(e.x + e.w/2, e.y + e.h/3, e.w/5, 0, Math.PI * 2);
        ctx.fill();
      } else if (e.type === 'dart') {
        // Swift Blue Dart
        ctx.beginPath();
        ctx.moveTo(e.x + e.w, e.y + e.h/2);
        ctx.lineTo(e.x, e.y);
        ctx.lineTo(e.x + e.w/3, e.y + e.h/2);
        ctx.lineTo(e.x, e.y + e.h);
        ctx.closePath();
        ctx.fill();
        // Dart Engine fire
        ctx.fillStyle = "#ffaa00";
        ctx.fillRect(e.x + e.w, e.y + e.h/2 - 2, 4, 4);
      } else if (e.type === 'bomber') {
        // Gold Bomber heavy cruiser
        ctx.fillRect(e.x + 8, e.y, e.w - 16, e.h);
        ctx.fillRect(e.x, e.y + 8, e.w, e.h - 16);
        // Armor bars
        ctx.fillStyle = "#333";
        ctx.fillRect(e.x + 10, e.y + 10, e.w - 20, 2);
        ctx.fillRect(e.x + 10, e.y + 20, e.w - 20, 2);
        // HP bar above bomber
        if (e.hp < e.maxHp) {
          ctx.fillStyle = '#ff0000';
          ctx.fillRect(e.x, e.y - 8, e.w, 3);
          ctx.fillStyle = '#00ff00';
          ctx.fillRect(e.x, e.y - 8, e.w * (e.hp / e.maxHp), 3);
        }
      }
      ctx.restore();
    });

    // Draw Particles
    particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
      ctx.restore();
    });

    // Draw Interface Info (Lives / Powerups remaining)
    ctx.fillStyle = "#0f0";
    ctx.font = "12px 'Courier New', Courier, monospace";
    ctx.textAlign = "left";
    
    // Draw Shield Bars
    ctx.fillText("SHIELDS: ", 15, 30);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i < lives ? (lives === 1 ? "#ff3333" : "#00ffcc") : "#333333";
      ctx.fillRect(80 + i * 15, 20, 10, 10);
    }
    
    // Draw Active Powerup text
    if (player.tripleShotTime > 0) {
      ctx.fillStyle = "#ffff00";
      ctx.fillText(`TRIPLE SHOT: ${Math.ceil(player.tripleShotTime / 60)}s`, 15, 55);
    }

    ctx.restore();

    // Canvas Overlay if in start or gameover state
    if (gameState === 'start') {
      drawScreenOverlay("RETRO SPACE FIGHTER", "PRESS START TO LAUNCH", "CONTROLS: WASD/ARROWS & SPACEBAR (OR MOUSE)");
    } else if (gameState === 'gameover') {
      drawScreenOverlay("MISSION FAILED", `FINAL SCORE: ${score}`, "CLICK RESTART TO TRY AGAIN");
    }
  }

  function drawScreenOverlay(titleText, promptText, controlText) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
    ctx.fillRect(0, 0, 600, 400);

    ctx.textAlign = "center";
    
    // Title
    ctx.fillStyle = "#00ffcc";
    ctx.font = "bold 26px 'Courier New', Courier, monospace";
    ctx.shadowBlur = 12;
    ctx.shadowColor = "#00ffcc";
    ctx.fillText(titleText, 300, 150);
    
    // Prompt
    ctx.shadowBlur = 0;
    ctx.fillStyle = Math.floor(frames / 30) % 2 === 0 ? "#ffffff" : "#888888";
    ctx.font = "14px 'Courier New', Courier, monospace";
    ctx.fillText(promptText, 300, 200);

    // Controls
    ctx.fillStyle = "#888888";
    ctx.font = "11px 'Courier New', Courier, monospace";
    ctx.fillText(controlText, 300, 320);
  }

  function gameOver() {
    gameRunning = false;
    gameState = 'gameover';
    playSynthSound('gameover');
    cancelAnimationFrame(requestId);
    startBtn.style.display = "block";
    startBtn.innerText = "MISSION FAILED. RESTART?";
  }

  startBtn.onclick = () => {
    gameRunning = true;
    gameState = 'playing';
    score = 0;
    lives = 3;
    bullets = [];
    enemyBullets = [];
    enemies = [];
    powerups = [];
    particles = [];
    player.x = 50;
    player.y = 200;
    player.tripleShotTime = 0;
    player.invincibilityFrames = 0;
    startBtn.style.display = "none";
    
    // Initialize sound context
    getAudioContext();
    update();
  };

  const handleMouseMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    mouse.x = (e.clientX - rect.left) * scaleX;
    mouse.y = (e.clientY - rect.top) * scaleY;
  };

  const handleMouseDown = (e) => {
    if (!gameRunning) return;
    shoot();
  };

  const handleKeyDown = (e) => {
    keys[e.key] = true;
    if (e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      if (gameRunning) shoot();
    }
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
    }
  };

  const handleKeyUp = (e) => {
    keys[e.key] = false;
  };

  canvas.addEventListener("mousemove", handleMouseMove);
  canvas.addEventListener("mousedown", handleMouseDown);
  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);

  // Clean up when window is closed
  const interval = setInterval(() => {
    if (!state.windows.has("shooter")) {
      gameRunning = false;
      cancelAnimationFrame(requestId);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mousedown", handleMouseDown);
      clearInterval(interval);
      audioCtx = null;
    }
  }, 500);
  
  // Initial draw to render Start Screen
  draw();
}

function openSnakeGame() {
  const alreadyOpen = state.windows.has("shooter");
  const win = windowTemplate("shooter", "Classic Snake.exe", `
    <div class="snake-container">
      <div class="snake-header">
        <span>🐍 SNAKE GAME</span>
        <span id="snakeScore">Score: 0 | High: 0</span>
      </div>
      <canvas id="snakeCanvas" width="400" height="320"></canvas>
      <div class="snake-controls">
        <div class="dpad">
          <button id="btnUp" type="button" aria-label="Move Up">▲</button>
          <div class="dpad-row">
            <button id="btnLeft" type="button" aria-label="Move Left">◀</button>
            <button id="btnDown" type="button" aria-label="Move Down">▼</button>
            <button id="btnRight" type="button" aria-label="Move Right">▶</button>
          </div>
        </div>
        <div class="game-btn-group">
          <button id="btnSnakeStart" class="xp-button" type="button">▶ Start / Restart</button>
        </div>
      </div>
    </div>
  `, { w: 460, h: 520 });

  if (alreadyOpen && win.dataset.snakeInitialized === "true") {
    return;
  }
  win.dataset.snakeInitialized = "true";

  const canvas = $("#snakeCanvas", win);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const scoreEl = $("#snakeScore", win);
  const startBtn = $("#btnSnakeStart", win);

  const gridSize = 16;
  const cols = canvas.width / gridSize;
  const rows = canvas.height / gridSize;

  let snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
  let dx = 1;
  let dy = 0;
  let dirQueue = [];
  let food = { x: 15, y: 10 };
  let score = 0;
  let highScore = parseInt(localStorage.getItem("xp_snake_highscore") || "0", 10);
  let gameInterval = null;
  let isRunning = false;
  let isGameOver = false;

  function queueDirection(nextDx, nextDy) {
    if (!isRunning) return;
    const last = dirQueue.length > 0 ? dirQueue[dirQueue.length - 1] : { dx, dy };
    if ((nextDx === -last.dx && nextDy === -last.dy) || (nextDx === last.dx && nextDy === last.dy)) {
      return;
    }
    if (dirQueue.length < 2) {
      dirQueue.push({ dx: nextDx, dy: nextDy });
    }
  }

  function placeFood() {
    const occupied = new Set(snake.map(s => `${s.x},${s.y}`));
    const freeCells = [];
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        if (!occupied.has(`${x},${y}`)) {
          freeCells.push({ x, y });
        }
      }
    }
    if (freeCells.length === 0) {
      gameOver(true);
      return;
    }
    food = freeCells[Math.floor(Math.random() * freeCells.length)];
  }

  function draw() {
    ctx.fillStyle = "#0c180c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(0, 255, 0, 0.05)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    ctx.fillStyle = "#ff3333";
    ctx.shadowBlur = 8;
    ctx.shadowColor = "#ff3333";
    ctx.beginPath();
    ctx.arc(food.x * gridSize + gridSize / 2, food.y * gridSize + gridSize / 2, gridSize / 2 - 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 6;
    ctx.shadowColor = "#00ff66";
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? "#00ff66" : "#00cc55";
      ctx.fillRect(segment.x * gridSize + 1, segment.y * gridSize + 1, gridSize - 2, gridSize - 2);
    });
    ctx.shadowBlur = 0;

    if (!isRunning && !isGameOver) {
      ctx.fillStyle = "rgba(0,0,0,0.65)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#00ff66";
      ctx.font = "bold 18px monospace";
      ctx.textAlign = "center";
      ctx.fillText("PRESS START TO PLAY", canvas.width / 2, canvas.height / 2);
    }
  }

  function tick() {
    if (!isRunning) return;

    if (dirQueue.length > 0) {
      const nextDir = dirQueue.shift();
      dx = nextDir.dx;
      dy = nextDir.dy;
    }

    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    if (head.x < 0) head.x = cols - 1;
    if (head.x >= cols) head.x = 0;
    if (head.y < 0) head.y = rows - 1;
    if (head.y >= rows) head.y = 0;

    const willEat = head.x === food.x && head.y === food.y;
    const bodyToCheck = willEat ? snake : snake.slice(0, -1);

    if (bodyToCheck.some(segment => segment.x === head.x && segment.y === head.y)) {
      gameOver(false);
      return;
    }

    snake.unshift(head);

    if (willEat) {
      score += 10;
      if (score > highScore) {
        highScore = score;
        localStorage.setItem("xp_snake_highscore", highScore);
      }
      placeFood();
    } else {
      snake.pop();
    }

    scoreEl.textContent = `Score: ${score} | High: ${highScore}`;
    if (isRunning) draw();
  }

  function gameOver(won = false) {
    isRunning = false;
    isGameOver = true;
    if (gameInterval) {
      clearInterval(gameInterval);
      gameInterval = null;
    }
    draw();
    ctx.fillStyle = "rgba(0,0,0,0.75)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = won ? "#00ff66" : "#ff3333";
    ctx.font = "bold 20px monospace";
    ctx.textAlign = "center";
    ctx.fillText(won ? "YOU WIN!" : "GAME OVER!", canvas.width / 2, canvas.height / 2 - 10);
    ctx.fillStyle = "#ffffff";
    ctx.font = "14px monospace";
    ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 15);
  }

  function startGame() {
    if (gameInterval) clearInterval(gameInterval);
    snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
    dx = 1;
    dy = 0;
    dirQueue = [];
    score = 0;
    isGameOver = false;
    isRunning = true;
    placeFood();
    scoreEl.textContent = `Score: ${score} | High: ${highScore}`;
    draw();
    gameInterval = setInterval(tick, 110);
  }

  startBtn.addEventListener("click", startGame);

  const handleKey = (e) => {
    if (!state.windows.has("shooter") || win.classList.contains("minimized")) return;
    if (e.target && e.target.closest("input, textarea, [contenteditable]")) return;

    const key = e.key.toLowerCase();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(key)) {
      e.preventDefault();
    }
    if (key === "arrowup" || key === "w") queueDirection(0, -1);
    else if (key === "arrowdown" || key === "s") queueDirection(0, 1);
    else if (key === "arrowleft" || key === "a") queueDirection(-1, 0);
    else if (key === "arrowright" || key === "d") queueDirection(1, 0);
  };

  window.addEventListener("keydown", handleKey);

  $("#btnUp", win)?.addEventListener("click", () => queueDirection(0, -1));
  $("#btnDown", win)?.addEventListener("click", () => queueDirection(0, 1));
  $("#btnLeft", win)?.addEventListener("click", () => queueDirection(-1, 0));
  $("#btnRight", win)?.addEventListener("click", () => queueDirection(1, 0));

  const cleanup = setInterval(() => {
    if (!state.windows.has("shooter")) {
      isRunning = false;
      if (gameInterval) clearInterval(gameInterval);
      window.removeEventListener("keydown", handleKey);
      clearInterval(cleanup);
    }
  }, 500);

  scoreEl.textContent = `Score: ${score} | High: ${highScore}`;
  draw();
}

function openWindow(id) {
  startMenu.classList.remove("open");
  const map = {
    about: openAbout,
    resume: openResume,
    projects: openProjects,
    experience: openExperience,
    skills: openSkills,
    education: openEducation,
    contact: openContact,
    lessons: openLessons,
    social: openSocial,
    terminal: openTerminal,
    winver: openWinver,
    shooter: openSnakeGame,
    game: openSnakeGame
  };
  if (map[id]) map[id]();
}
window.openWindow = openWindow;

function openAbout() {
  windowTemplate("about", "About Atul.exe", `
    <div class="xp-toolbar">
      <button class="xp-button" data-open="resume">📄 View Resume</button>
      <button class="xp-button" data-open="projects">📁 Browse Projects</button>
      <button class="xp-button" data-open="contact">✉️ Contact Me</button>
    </div>
    <p class="file-path">C:\\Users\\Atul\\Profile\\Professional_Summary.txt</p>
    <article class="xp-panel">
      <h2>System Status: Atul.exe is Online 🚀</h2>
      <div class="summary-box">
        <h3>PROFESSIONAL SUMMARY</h3>
        <p>Results-driven <strong>Data Analyst &amp; Power BI Developer with 2.5+ years of experience</strong> in business intelligence, SQL-based reporting, automated ETL pipelines, and exploratory data analysis. Proven track record of building executive-level <strong>Power BI dashboards</strong>, optimizing complex relational database queries, and using <strong>Python</strong> to automate repetitive analytics workflows. Adept at translating complex datasets into actionable business strategies that drive retention and operational efficiency.</p>
      </div>
      <div class="xp-highlights-grid">
        <div class="highlight-card">🏢 <strong>Current Role:</strong> Data Analyst @ Wipro Limited (Pune, India)</div>
        <div class="highlight-card">📊 <strong>BI & Visualization:</strong> Power BI (DAX, Power Query), Tableau, Advanced Excel</div>
        <div class="highlight-card">🗄️ <strong>Databases & ETL:</strong> Python, SQL, PL/SQL, PostgreSQL, MySQL, SQLite, MongoDB</div>
        <div class="highlight-card">🎓 <strong>Education:</strong> BCS (2023) · Power BI, Python, SQL & AI Certified</div>
      </div>
    </article>
  `, { w: 740, h: 500 });
}

const EMAIL_ADDRESS = "pachnureatul0@gmail.com";

function gmailComposeUrl(subject = "", body = "") {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: EMAIL_ADDRESS
  });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function openResume() {
  windowTemplate("resume", "My Documents - Resume Summary", `
    <div class="xp-toolbar">
      <a class="xp-button" href="Pachnure_Atul.pdf" target="_blank">📄 Open PDF Resume</a>
      <a class="xp-button" href="Pachnure_Atul.pdf" download>💾 Download PDF</a>
    </div>
    <div class="resume-preview-container">
      <div class="xp-panel">
        <div class="resume-header">
          <h2>ATUL PACHNURE</h2>
          <p class="resume-contacts">
            📍 Pune, Maharashtra, India &nbsp;|&nbsp;
            📧 <a href="${gmailComposeUrl()}" target="_blank" rel="noopener noreferrer">${EMAIL_ADDRESS}</a> &nbsp;|&nbsp;
            📞 <a href="tel:+919579238960">+91 9579238960</a> &nbsp;|&nbsp;
            🔗 <a href="https://linkedin.com/in/atul-pachnure" target="_blank">LinkedIn</a> &nbsp;|&nbsp;
            💻 <a href="https://github.com/chinnu48" target="_blank">GitHub</a>
          </p>
        </div>

        <section class="resume-section">
          <h3>PROFESSIONAL SUMMARY</h3>
          <p>Results-driven Data Analyst &amp; Power BI Developer with 2.5+ years of experience in business intelligence, SQL-based reporting, automated ETL pipelines, and exploratory data analysis. Proven track record of building executive-level Power BI dashboards, optimizing complex relational database queries, and using Python to automate repetitive analytics workflows. Adept at translating complex datasets into actionable business strategies that drive retention and operational efficiency.</p>
        </section>

        <section class="resume-section">
          <h3>TECHNICAL SKILLS</h3>
          <p><strong>Languages &amp; Databases:</strong> Python (Pandas, NumPy, Scikit-learn), SQL, PL/SQL, PostgreSQL, MySQL, SQLite, MongoDB</p>
          <p><strong>Business Intelligence &amp; Analytics:</strong> Power BI (DAX, Power Query), Tableau, Advanced Excel (Pivot Tables), Data Modeling, KPI Development</p>
          <p><strong>Analytics Methodologies:</strong> Exploratory Data Analysis (EDA), Cohort Analysis, RFM Segmentation, Statistical Modeling, Data Profiling &amp; Validation</p>
          <p><strong>Tools &amp; Frameworks:</strong> Git/GitHub, Jupyter Notebook, VS Code, Streamlit, REST APIs, Linux</p>
        </section>

        <section class="resume-section">
          <h3>PROFESSIONAL EXPERIENCE</h3>
          <div class="job-item">
            <strong>Data Analyst | Wipro Limited – Pune, Maharashtra</strong> <span class="job-date">Jan 2024 – Present</span>
            <ul class="xp-list">
              <li>✓ Designed, built, and deployed 10+ interactive Power BI dashboards tracking core operational KPIs, supporting data-driven decision-making for executive leadership.</li>
              <li>✓ Engineered end-to-end automated ETL pipelines using Python and SQL, eliminating manual spreadsheet updates and reducing recurring reporting turnaround time by 35%.</li>
              <li>✓ Authored and tuned complex SQL queries (CTEs, window functions, stored procedures) across large-scale relational databases, improving query runtime by 25% for high-frequency reports.</li>
              <li>✓ Collaborated with cross-functional business stakeholders to gather technical specifications and translate raw business questions into scalable data models and analytics workflows.</li>
              <li>✓ Implemented data cleansing, profiling, and validation routines in Python, boosting reporting accuracy and data consistency across disparate enterprise sources.</li>
              <li>✓ Championed Agile practices (Sprint Planning, Stand-ups, Retrospectives) to deliver analytics solutions, ad-hoc research, and trend analyses ahead of sprint deadlines.</li>
            </ul>
          </div>
        </section>

        <section class="resume-section">
          <h3>PROJECTS</h3>
          <div class="job-item">
            <strong>Olist E-Commerce Customer &amp; Revenue Analysis</strong> <em>(Python, PostgreSQL, Power BI, DAX)</em>
            <ul class="xp-list">
              <li>✓ Analyzed a multi-table relational dataset of 96,000+ customer orders to evaluate purchasing behavior, logistics bottlenecks, and revenue growth.</li>
              <li>✓ Implemented RFM segmentation and cohort retention analysis to identify high-value customer clusters and seasonal drop-off rates.</li>
              <li>✓ Developed an end-to-end Power BI report pinpointing delivery delay patterns, with recommendations to mitigate a key driver of customer dissatisfaction.</li>
            </ul>
          </div>
          <div class="job-item">
            <strong>Banking Customer Churn &amp; BI Dashboard</strong> <em>(Python, SQL, Power BI, DAX, Scikit-learn)</em>
            <ul class="xp-list">
              <li>✓ Built an interactive churn intelligence dashboard analyzing customer transaction history, product adoption, and demographic segments.</li>
              <li>✓ Extracted and transformed 10,000+ customer records using SQL and Pandas, engineering key churn-risk behavioral metrics.</li>
              <li>✓ Designed DAX measures and cohort tracking views to help account management teams proactively target high-risk accounts and support retention strategies.</li>
            </ul>
          </div>
        </section>

        <section class="resume-section">
          <h3>EDUCATION &amp; CERTIFICATIONS</h3>
          <p><strong>Bachelor of Computer Science (BCS)</strong> — MGM's College of Computer Science &amp; IT (2023)</p>
          <p><strong>Certifications:</strong> Power BI | Python for Data Analysis | SQL for Data Analytics | Artificial Intelligence</p>
        </section>
      </div>
    </div>
  `, { w: 820, h: 640 });
}

function experienceDetails(exp) {
  return `
    <section class="xp-panel">
      <h2>${exp.role}</h2>
      <p><strong>${exp.company}</strong> · ${exp.dates} (${exp.location})</p>
      <div class="tag-row">${exp.tags.map(t => `<span>${t}</span>`).join("")}</div>
      <ul class="xp-list">${exp.bullets.map(b => `<li>✓ ${b}</li>`).join("")}</ul>
    </section>
  `;
}

function openExperience() {
  const folders = EXPERIENCES.map((exp, index) => `
    <button class="folder-item ${index === 0 ? "active" : ""}" data-exp="${exp.id}">📁 ${exp.company}</button>
  `).join("");

  const win = windowTemplate("experience", "Work History.exe", `
    <div class="xp-toolbar"><button class="xp-button">Back</button><button class="xp-button">Search</button><button class="xp-button">Folders</button></div>
    <div class="explorer">
      <aside class="explorer-left"><h3>Folders</h3>${folders}</aside>
      <main class="explorer-right" id="expDetail">${experienceDetails(EXPERIENCES[0])}</main>
    </div>
  `, { w: 880, h: 600 });

  win.querySelectorAll("[data-exp]").forEach(button => {
    button.addEventListener("click", () => {
      win.querySelectorAll("[data-exp]").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const exp = EXPERIENCES.find(item => item.id === button.dataset.exp);
      $("#expDetail", win).innerHTML = experienceDetails(exp);
    });
  });
}

function openEducation() {
  windowTemplate("education", "Education & Certifications.exe", `
    <div class="explorer">
      <aside class="explorer-left"><h3>Folders</h3><div class="folder-item active">📁 Degrees &amp; Certs</div></aside>
      <main class="explorer-right">
        <section class="xp-panel">
          <h2>Bachelor of Computer Science (BCS)</h2>
          <p>MGM's College of Computer Science &amp; IT · 2023</p>
          <h3>Certifications</h3>
          <ul class="xp-list">
            <li>✓ Power BI</li>
            <li>✓ Python for Data Analysis</li>
            <li>✓ SQL for Data Analytics</li>
            <li>✓ Artificial Intelligence</li>
          </ul>
        </section>
      </main>
    </div>
  `, { w: 720, h: 420 });
}

function openSkills() {
  const cards = Object.entries(SKILLS).map(([group, skills]) => `
    <section class="control-card">
      <div class="control-title">⚙ ${group}</div>
      ${skills.map(([name, value]) => `
        <div class="skill-row"><span>${name}</span><div class="progress"><span style="width:${value}%"></span></div></div>
      `).join("")}
    </section>
  `).join("");

  windowTemplate("skills", "Skills Manager.exe", `
    <div class="xp-toolbar"><button class="xp-button">Category View</button><button class="xp-button">Classic View</button></div>
    <div class="control-grid">${cards}</div>
  `, { w: 840, h: 560 });
}

function getProjectScreenshots(project) {
  if (project.screenshots && project.screenshots.length > 0) {
    return project.screenshots;
  }
  return [{ src: project.image, label: project.folder }];
}

function projectDetails(project) {
  const screenshots = getProjectScreenshots(project);
  const hasMultiple = screenshots.length > 1;

  const thumbsHtml = hasMultiple ? `
    <div class="screenshot-nav">
      <button class="xp-button prev-shot-btn" type="button" title="Previous Screenshot">◀</button>
      <span class="shot-counter">1 / ${screenshots.length}</span>
      <button class="xp-button next-shot-btn" type="button" title="Next Screenshot">▶</button>
    </div>
    <div class="shot-label">${screenshots[0].label}</div>
    <div class="shot-thumbs-strip">
      ${screenshots.map((s, i) => `
        <img class="shot-thumb ${i === 0 ? 'active' : ''}" src="${s.src}" data-index="${i}" title="${s.label}">
      `).join('')}
    </div>
  ` : '';

  return `
    <div class="project-view" data-project-id="${project.id}">
      <div class="project-header">
        <h2>${project.folder}</h2>
      </div>
      <div class="project-content">
        <div class="project-preview-side">
          <div class="preview-image-container">
            <img class="preview-image" id="explorerPreviewImg" src="${screenshots[0].src}" alt="${project.folder} preview">
          </div>
          ${thumbsHtml}
          <button class="xp-button full-width" data-project-open="${project.id}">Open ${project.title}</button>
        </div>
        <div class="project-info-side">
          <div class="tag-row">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
          <p class="project-body">${project.body}</p>
          <ul class="xp-list">${project.features.map(feature => `<li>✓ ${feature}</li>`).join("")}</ul>
        </div>
      </div>
    </div>
  `;
}

function bindExplorerScreenshotNav(root, project) {
  const screenshots = getProjectScreenshots(project);
  if (screenshots.length <= 1) return;

  const img = $("#explorerPreviewImg", root);
  const counter = $(".shot-counter", root);
  const label = $(".shot-label", root);
  const thumbs = root.querySelectorAll(".shot-thumbs-strip .shot-thumb");
  const prevBtn = $(".prev-shot-btn", root);
  const nextBtn = $(".next-shot-btn", root);
  let index = 0;

  const setShot = (newIndex) => {
    index = (newIndex + screenshots.length) % screenshots.length;
    if (img) img.src = screenshots[index].src;
    if (counter) counter.textContent = `${index + 1} / ${screenshots.length}`;
    if (label) label.textContent = screenshots[index].label;
    thumbs.forEach((t, i) => t.classList.toggle("active", i === index));
  };

  if (prevBtn) prevBtn.addEventListener("click", () => setShot(index - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => setShot(index + 1));
  thumbs.forEach(thumb => {
    thumb.addEventListener("click", () => setShot(parseInt(thumb.dataset.index, 10)));
  });
}

function openProjects() {
  const folders = PROJECTS.map((project, index) => `
    <button class="folder-item ${index === 0 ? "active" : ""}" data-project="${project.id}">📁 ${project.folder}</button>
  `).join("");

  const win = windowTemplate("projects", "Projects Explorer", `
    <div class="xp-toolbar"><button class="xp-button">Back</button><button class="xp-button">Search</button><button class="xp-button">Folders</button></div>
    <div class="explorer">
      <aside class="explorer-left"><h3>Folders</h3>${folders}</aside>
      <main class="explorer-right" id="projectPreview">${projectDetails(PROJECTS[0])}</main>
    </div>
  `, { w: 920, h: 630 });

  win.querySelectorAll("[data-project]").forEach(button => {
    button.addEventListener("click", () => {
      win.querySelectorAll("[data-project]").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const project = PROJECTS.find(item => item.id === button.dataset.project);
      $("#projectPreview", win).innerHTML = projectDetails(project);
      bindProjectOpen(win);
      bindExplorerScreenshotNav(win, project);
    });
  });
  bindProjectOpen(win);
  bindExplorerScreenshotNav(win, PROJECTS[0]);
}

function bindProjectOpen(root) {
  root.querySelectorAll("[data-project-open]").forEach(button => {
    button.addEventListener("click", () => {
      const project = PROJECTS.find(item => item.id === button.dataset.projectOpen);
      openProjectWindow(project);
    });
  });
}

function openProjectWindow(project) {
  const screenshots = getProjectScreenshots(project);
  const terminal = project.id === "codeprism"
    ? `<pre class="terminal">C:\\Projects\\CodePrism&gt; python analyze.py
Scanning AST nodes...
Cyclomatic complexity: detected
Recommendation engine: online
Dashboard: streamlit run app.py</pre>`
    : "";

  const thumbsStrip = screenshots.length > 1 ? `
    <div class="shot-thumbs-strip modal-thumbs">
      ${screenshots.map((s, i) => `
        <img class="shot-thumb ${i === 0 ? 'active' : ''}" src="${s.src}" data-index="${i}" title="${s.label}">
      `).join('')}
    </div>
  ` : '';

  const alreadyOpen = state.windows.has(project.id);
  const win = windowTemplate(project.id, project.title, `
    <div class="xp-toolbar">
      <button class="xp-button" data-viewer="prev" ${screenshots.length <= 1 ? 'disabled' : ''}>◀ Previous</button>
      <button class="xp-button" data-viewer="next" ${screenshots.length <= 1 ? 'disabled' : ''}>Next ▶</button>
      <button class="xp-button" data-viewer="home">Main Cover</button>
      <button class="xp-button" data-viewer="zoom" title="Toggle 100% Full Size">🔍 Full Size</button>
      <span class="shot-info-badge" data-viewer-info>[1/${screenshots.length}] ${screenshots[0].label}</span>
    </div>
    <div class="modal-image-container" data-viewer-container>
      <img class="preview-image modal-preview-img" data-viewer-image src="${screenshots[0].src}" alt="${project.folder} screenshot" title="Click to toggle Full Size">
    </div>
    ${thumbsStrip}
    <div class="tag-row">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
    <p>${project.body}</p>
    <ul class="xp-list">${project.features.map(feature => `<li>✓ ${feature}</li>`).join("")}</ul>
    ${terminal}
  `, { w: 900, h: 680 });

  if (alreadyOpen && win.dataset.viewerBound === "true") return;
  win.dataset.viewerBound = "true";

  const container = $("[data-viewer-container]", win);
  const image = $("[data-viewer-image]", win);
  const badge = $("[data-viewer-info]", win);
  const zoomBtn = $('[data-viewer="zoom"]', win);
  let index = 0;

  const toggleZoom = () => {
    if (!container) return;
    const isZoomed = container.classList.toggle("zoomed");
    if (zoomBtn) zoomBtn.textContent = isZoomed ? "🔎 Fit View" : "🔍 Full Size";
  };

  const updateShot = (newIndex) => {
    index = (newIndex + screenshots.length) % screenshots.length;
    if (image) image.src = screenshots[index].src;
    if (badge) badge.textContent = `[${index + 1}/${screenshots.length}] ${screenshots[index].label}`;
    win.querySelectorAll(".modal-thumbs .shot-thumb").forEach((t, idx) => {
      t.classList.toggle("active", idx === index);
    });
  };

  win.querySelectorAll("[data-viewer]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.viewer === "prev") updateShot(index - 1);
      if (button.dataset.viewer === "next") updateShot(index + 1);
      if (button.dataset.viewer === "home") updateShot(0);
      if (button.dataset.viewer === "zoom") toggleZoom();
    });
  });

  image?.addEventListener("click", toggleZoom);

  win.querySelectorAll(".modal-thumbs .shot-thumb").forEach(thumb => {
    thumb.addEventListener("click", () => {
      updateShot(parseInt(thumb.dataset.index, 10));
    });
  });
}

function openContact() {
  const win = windowTemplate("contact", "Contact Me.exe", `
    <div class="xp-toolbar">
      <button class="xp-button" type="button" data-contact-focus>New Contact</button>
      <a class="xp-button" href="${gmailComposeUrl()}" target="_blank" rel="noopener noreferrer">Send Mail</a>
    </div>
    <div class="address-grid">
      <div class="xp-panel"><strong>Location:</strong> Pune, Maharashtra, India</div>
      <div class="xp-panel"><strong>Email:</strong> <a href="${gmailComposeUrl()}" target="_blank" rel="noopener noreferrer">${EMAIL_ADDRESS}</a></div>
      <div class="xp-panel"><strong>Phone:</strong> <a href="tel:+919579238960">+91 9579238960</a></div>
      <div class="xp-panel"><strong>LinkedIn:</strong> <a target="_blank" href="https://linkedin.com/in/atul-pachnure">linkedin.com/in/atul-pachnure</a></div>
      <div class="xp-panel"><strong>GitHub:</strong> <a target="_blank" href="https://github.com/chinnu48">github.com/chinnu48</a></div>
      <form class="xp-panel" id="contactGmailForm">
        <label class="xp-field">Name<input id="contactName" placeholder="Recruiter Name"></label>
        <label class="xp-field">Message<textarea id="contactMessage" rows="4" placeholder="Let's talk about a Data Analyst / Power BI Developer role..."></textarea></label>
        <button class="xp-button" type="submit">Send via Gmail</button>
      </form>
    </div>
  `, { w: 650, h: 590 });

  $("[data-contact-focus]", win)?.addEventListener("click", () => {
    $("#contactName", win)?.focus();
  });

  $("#contactGmailForm", win)?.addEventListener("submit", event => {
    event.preventDefault();
    const senderName = ($("#contactName", win)?.value || "").trim();
    const message = ($("#contactMessage", win)?.value || "").trim();
    const subject = senderName ? `Portfolio Inquiry from ${senderName}` : "Portfolio Inquiry";
    window.open(gmailComposeUrl(subject, message), "_blank", "noopener,noreferrer");
  });
}

function openSocial() {
  windowTemplate("social", "Internet Explorer - Social Links", `
    <div class="xp-toolbar"><button class="xp-button">Back</button><button class="xp-button">Forward</button><button class="xp-button">Refresh</button></div>
    <p class="file-path">Address: https://atul-pachnure/social-links</p>
    <div class="xp-panel">
      <h2>Social Links</h2>
      <p><a target="_blank" href="https://github.com/chinnu48">GitHub - github.com/chinnu48</a></p>
      <p><a target="_blank" href="https://linkedin.com/in/atul-pachnure">LinkedIn - linkedin.com/in/atul-pachnure</a></p>
      <p><a target="_blank" rel="noopener noreferrer" href="${gmailComposeUrl()}">Email - ${EMAIL_ADDRESS}</a></p>
    </div>
  `, { w: 620, h: 370 });
}

function openLessons() {
  windowTemplate("lessons", "Recycle Bin - Lessons Learned", `
    <div class="xp-panel">
      <h2>Failed Experiments / Lessons Learned</h2>
      <ul class="xp-list">
        <li>Overbuilt prototypes taught me to ship smaller, tested modules.</li>
        <li>Messy datasets taught me validation before modeling.</li>
        <li>Slow APIs taught me indexing, caching, and profiling discipline.</li>
      </ul>
    </div>
  `, { w: 560, h: 330 });
}

function openWinver() {
  windowTemplate("winver", "About Windows", `
    <div class="xp-panel">
      <h2>Windows XP Professional</h2>
      <p><strong>Atul Pachnure Edition</strong></p>
      <p>Version 2026 · Data Analyst &amp; Power BI Developer build</p>
      <p>Experience: 2.5+ years | Current: Wipro Limited (Pune, India)</p>
      <p>This portfolio is licensed for recruiter exploration.</p>
    </div>
  `, { w: 450, h: 290 });
}

function openTerminal() {
  const win = windowTemplate("terminal", "Command Prompt", `
    <div class="terminal" id="terminalOutput">
      <div>Microsoft Windows XP [Atul Professional Edition]</div>
      <div>Type "help" or "winver".</div>
      <br>
      <label>C:\\Users\\Atul&gt; <input id="terminalInput" autocomplete="off" autofocus></label>
    </div>
  `, { w: 650, h: 360 });

  const input = $("#terminalInput", win);
  const output = $("#terminalOutput", win);
  input.focus();
  input.addEventListener("keydown", event => {
    if (event.key !== "Enter") return;
    const command = input.value.trim().toLowerCase();
    const line = document.createElement("div");
    line.textContent = `C:\\Users\\Atul> ${command}`;
    output.insertBefore(line, output.lastElementChild);
    input.value = "";

    if (command === "help") appendTerminal(output, "commands: help, winver, projects, skills, contact, developer");
    else if (command === "winver") openWinver();
    else if (command === "projects") openProjects();
    else if (command === "skills") openSkills();
    else if (command === "contact") openContact();
    else if (command === "developer") unlockDeveloperMode();
    else appendTerminal(output, `'${command}' is not recognized. Try help.`);
  });
}

function appendTerminal(output, text) {
  const div = document.createElement("div");
  div.textContent = text;
  output.insertBefore(div, output.lastElementChild);
}

function unlockDeveloperMode() {
  if (state.developerMode) return;
  state.developerMode = true;
  windowTemplate("devmode", "Developer Mode", `
    <pre class="terminal">Developer Mode unlocked.

Additional Stats:
- Role: Data Analyst & Power BI Developer (2.5+ years experience)
- Current Role: Data Analyst @ Wipro Limited, Pune (Jan 2024 - Present)
- BI & Analytics: Power BI (DAX, Power Query), Tableau, Advanced Excel (Pivot Tables), Data Modeling, KPI Development
- Languages & Databases: Python (Pandas, NumPy, Scikit-learn), SQL, PL/SQL, PostgreSQL, MySQL, SQLite, MongoDB
- Methodologies & Tools: EDA, Cohort Analysis, RFM Segmentation, Git/GitHub, Streamlit, REST APIs, Agile

C:\\Users\\Atul\\Metrics&gt; status --ready
Full-time readiness: TRUE</pre>
  `, { w: 680, h: 440 });
}

function setupStartMenu() {
  const startBtn = $("#startButton");
  startBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    startMenu.classList.toggle("open");
  });

  startMenu.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", (e) => {
      e.stopPropagation();
      openWindow(button.dataset.open);
    });
  });

  startMenu.querySelector("[data-command='shutdown']")?.addEventListener("click", (e) => {
    e.stopPropagation();
    alert("It is now safe to hire Atul Pachnure.");
    startMenu.classList.remove("open");
  });

  document.addEventListener("click", event => {
    if (!startMenu.contains(event.target) && !startBtn.contains(event.target)) {
      startMenu.classList.remove("open");
    }
  });
}

function setupTray() {
  document.querySelectorAll(".system-tray [data-open], .xp-command-hint").forEach(button => {
    button.addEventListener("click", () => openWindow(button.dataset.open));
  });
}

function setupClock() {
  const update = () => {
    $("#clock").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };
  update();
  setInterval(update, 1000);
}

function setupKonami() {
  const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  document.addEventListener("keydown", event => {
    state.konami.push(event.key);
    state.konami = state.konami.slice(-code.length);
    if (state.konami.join("|").toLowerCase() === code.join("|").toLowerCase()) {
      unlockDeveloperMode();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  boot();
  renderIcons();
  setupStartMenu();
  setupTray();
  setupClock();
  setupKonami();

  window.addEventListener("resize", () => {
    state.windows.forEach(win => fitWindowToBounds(win));
  });

  document.addEventListener("click", event => {
    const openBtn = event.target.closest("[data-open]");
    if (openBtn && openBtn.dataset.open) {
      openWindow(openBtn.dataset.open);
      return;
    }
    const iconBtn = event.target.closest(".desktop-icon");
    if (iconBtn && iconBtn.dataset.id) {
      document.querySelectorAll(".desktop-icon").forEach(icon => icon.classList.remove("selected"));
      iconBtn.classList.add("selected");
      if (window.innerWidth <= 820) {
        openWindow(iconBtn.dataset.id);
      }
      return;
    }
    // Deselect desktop icons when clicking empty desktop area
    document.querySelectorAll(".desktop-icon").forEach(icon => icon.classList.remove("selected"));
  });
});
