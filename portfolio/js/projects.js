// ============================================
// PROJECTS DATA — Shivraj Gupta Portfolio
// ============================================

const projects = [
  {
    id: 1,
    name: "BacktestIQ",
    type: "Full Stack",
    typeClass: "type-fullstack",
    emoji: "📈",
    bgColor: "rgba(124,58,237,0.2)",
    featured: true,
    desc: "End-to-end equity backtesting platform for Indian markets. Loads 148K+ historical NSE price records, computes CAGR, Sharpe Ratio & Max Drawdown with Nifty 50 benchmark comparison. Strategies outperformed Nifty by 8%+ CAGR.",
    tags: ["React.js", "FastAPI", "PostgreSQL", "Python", "Pandas", "SQLAlchemy", "Recharts"],
    github: "https://github.com/ShivrajGupta-2004/backtestiq",
    live: null
  },
  {
    id: 2,
    name: "EventOpportunity",
    type: "Full Stack",
    typeClass: "type-fullstack",
    emoji: "🎯",
    bgColor: "rgba(3,181,211,0.2)",
    featured: true,
    desc: "Production-grade event discovery platform. Built REST APIs with CRUD operations reducing server response time by 35%. JWT auth, role-based access for 2 user roles. Led a team of 4 to live deployment on Render.",
    tags: ["Node.js", "Express.js", "MongoDB Atlas", "JWT", "JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/ShivrajGupta-2004/EventOpportunity",
    live: "https://eventopportunity-private.onrender.com/userLogin.html"
  },
  {
    id: 3,
    name: "AI Network Intrusion Detection",
    type: "AI / ML",
    typeClass: "type-ai",
    emoji: "🛡️",
    bgColor: "rgba(6,182,212,0.15)",
    featured: false,
    desc: "Random Forest classifier on CICIDS 2017 dataset (2.8M+ records) achieving 95%+ accuracy classifying network traffic as benign or malicious. Groq AI integration for real-time threat explanation. AICTE Certified.",
    tags: ["Python", "Scikit-learn", "Streamlit", "Pandas", "Groq API", "Random Forest"],
    github: "https://github.com/ShivrajGupta-2004/VOIS-AI-Network-Intrusion-Detection-System",
    live: null
  },
  {
    id: 4,
    name: "Java Banking System",
    type: "Backend",
    typeClass: "type-backend",
    emoji: "🏦",
    bgColor: "rgba(251,191,36,0.12)",
    featured: false,
    desc: "Aadhaar-based banking system with deposit, withdrawal, and balance inquiry via JDBC. Improved DB query performance by 40% through SQL indexing. Multi-user Event Management with role-based secure login & real-time DB sync.",
    tags: ["Java", "MySQL", "JDBC", "OOP", "SQL Indexing"],
    github: "https://github.com/ShivrajGupta-2004/BankingAccount",
    live: null
  },
  {
    id: 5,
    name: "OLA Booking Analytics",
    type: "Data Analyst",
    typeClass: "type-data",
    emoji: "🚗",
    bgColor: "rgba(76,215,246,0.12)",
    featured: false,
    desc: "Comprehensive ride-booking analytics dashboard built on 103K+ records. Uncovers booking trends, revenue patterns, cancellation analysis, and driver performance metrics using MySQL and Power BI.",
    tags: ["MySQL", "Power BI", "DAX", "SQL", "Data Visualization"],
    github: "https://github.com/ShivrajGupta-2004/ola-booking-analytics",
    live: null
  },
  {
    id: 6,
    name: "Finsite Bank Finance Analytics",
    type: "Data Analyst",
    typeClass: "type-data",
    emoji: "💹",
    bgColor: "rgba(110,231,183,0.10)",
    featured: false,
    desc: "Power BI dashboard with Star Schema data model and advanced DAX measures. Delivers financial KPIs, loan performance, and customer segmentation insights for banking decision-makers.",
    tags: ["Power BI", "DAX", "Star Schema", "SQL", "Data Modeling"],
    github: "https://github.com/ShivrajGupta-2004/finsite-bank-finance-analytics",
    live: null
  },
  {
    id: 7,
    name: "Customer Shopping Behavior",
    type: "Data Analyst",
    typeClass: "type-data",
    emoji: "🛒",
    bgColor: "rgba(249,168,212,0.10)",
    featured: false,
    desc: "Analysis of 3,900 retail transactions uncovering customer spending patterns, segments, and product insights. Built ETL pipeline in Python, stored in MySQL, visualized via Power BI interactive dashboards.",
    tags: ["Python", "MySQL", "Power BI", "Pandas", "NumPy", "EDA"],
    github: "https://github.com/ShivrajGupta-2004/customer-shopping-behavior-analysis",
    live: null
  }
];

// ── Render Projects ──
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = projects.map(p => `
    <div class="project-card glass reveal delay-${Math.min(p.id, 5)}">
      <div class="project-thumb" style="background:${p.bgColor}">
        <div class="project-thumb-bg" style="background: radial-gradient(circle, ${p.bgColor} 0%, transparent 70%)"></div>
        <span style="position:relative;font-size:52px">${p.emoji}</span>
        ${p.featured ? '<span class="project-featured">Featured</span>' : ''}
      </div>
      <div class="project-body">
        <div class="project-type mono ${p.typeClass}">${p.type}</div>
        <h3 class="project-name">${p.name}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-tags">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="${p.github}" target="_blank" rel="noopener" class="link-gh">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
            GitHub
          </a>
          ${p.live
            ? `<a href="${p.live}" target="_blank" rel="noopener" class="link-live">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                Live Demo
               </a>`
            : ''}
        </div>
      </div>
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', renderProjects);