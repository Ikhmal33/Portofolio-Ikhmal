document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide
  if (window.lucide) lucide.createIcons();

  // Initialize AOS
  if (window.AOS) {
    AOS.init({ duration: 800, once: true });
  }

  // Theme Management
  const themeToggle = document.getElementById("theme-toggle");
  const themeToggleMobile = document.getElementById("theme-toggle-mobile");
  const html = document.documentElement;

  const applyTheme = (theme) => {
    html.setAttribute("data-theme", theme);
    if (theme === "dark") html.classList.add("dark");
    else html.classList.remove("dark");
    localStorage.setItem("portfolio-theme", theme);
  };

  const toggleTheme = () => {
    const newTheme =
      html.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(newTheme);
  };

  themeToggle?.addEventListener("click", toggleTheme);
  themeToggleMobile?.addEventListener("click", toggleTheme);
  applyTheme(localStorage.getItem("portfolio-theme") || "light");

  // Typing Effect
  const typingTarget = document.getElementById("typing-target");
  const phrases = [
    "Informatics Engineering Graduate.",
    "Certified Network Administrator.",
    "IT Management Enthusiast.",
  ];
  let pIdx = 0,
    cIdx = 0,
    isDel = false;

  function type() {
    const current = phrases[pIdx];
    typingTarget.textContent = isDel
      ? current.substring(0, cIdx--)
      : current.substring(0, cIdx++);

    let speed = isDel ? 50 : 100;
    if (!isDel && cIdx === current.length + 1) {
      isDel = true;
      speed = 2000;
    } else if (isDel && cIdx === 0) {
      isDel = false;
      pIdx = (pIdx + 1) % phrases.length;
      speed = 500;
    }
    setTimeout(type, speed);
  }
  type();

  // Portfolio
  const projects = [
    {
      title: "Network Infrastructure Design",
      desc: "Enterprise network simulation and configuration.",
      cat: "Networking",
    },
    {
      title: "Web Management System",
      desc: "Admin dashboard for operational supervision.",
      cat: "Web Dev",
    },
    {
      title: "Data Analysis Project",
      desc: "Corporate equity research and performance analysis.",
      cat: "Data",
    },
  ];

  const grid = document.getElementById("portfolio-grid");
  if (grid) {
    grid.innerHTML = projects
      .map(
        (p, i) => `
      <div class="portfolio-card" data-aos="fade-up" data-aos-delay="${i * 100}">
        <div class="placeholder-image">
          <i data-lucide="layout" class="w-12 h-12 mb-2 opacity-50"></i>
          <span class="font-bold">${p.title}</span>
        </div>
        <div class="p-6">
          <span class="text-xs font-bold text-coral uppercase">${p.cat}</span>
          <h3 class="text-xl font-bold mt-2">${p.title}</h3>
          <p class="text-sm opacity-70 mt-2">${p.desc}</p>
        </div>
      </div>
    `,
      )
      .join("");
    lucide.createIcons();
  }

  // GitHub Graph
  const graph = document.getElementById("contribution-graph");
  if (graph) {
    document.getElementById("contribution-year").textContent = "2026";
    let htmlContent = "";
    for (let i = 0; i < 52; i++) {
      htmlContent += `<div class="contribution-week">`;
      for (let j = 0; j < 7; j++) {
        const level = Math.floor(Math.random() * 5);
        htmlContent += `<div class="contribution-day bg-muted-${level}"></div>`;
      }
      htmlContent += `</div>`;
    }
    graph.innerHTML = htmlContent;
  }

  // Fix API Assignment Error
  async function fetchGitHubStats() {
    try {
      // Dummy data for security/demo
      document.getElementById("total-repos").textContent = "12";
      document.getElementById("total-commits").textContent = "450";
    } catch (e) {
      console.error("Stats error");
    }
  }
  fetchGitHubStats();
});
