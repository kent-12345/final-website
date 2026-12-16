import React, { useState, useEffect } from 'react';
import './App.css';
// import heroImg from './assets/hero.png'; // Uncomment if hero.png is in src/assets/

const INITIAL_ACHIEVEMENTS = [
  {
    id: 'ach-1',
    title: 'Cisco Networking Academy (CCNA & ENSA)',
    category: 'Networking',
    date: '2025 – 2026',
    badge: 'NetAcad Certified Track',
    description:
      'Mastered IP subnetting, VLANs, trunking, PVST, Port-channel, DHCP pools, OSPF routing with wildcard masks, and Standard ACLs through Packet Tracer Skills Assessments.',
    tags: ['Cisco IOS', 'OSPF', 'VLANs', 'ACLs', 'Subnetting'],
  },
  {
    id: 'ach-2',
    title: 'REST API & Web Development Integration',
    category: 'Development',
    date: 'Late 2026',
    badge: 'Full-Stack Foundations',
    description:
      'Built responsive interfaces in HTML/CSS using VS Code and explored REST API architectures with Jupyter Notebooks, Logo.dev, and custom themed API exercises.',
    tags: ['HTML5/CSS3', 'REST APIs', 'Jupyter', 'GitHub'],
  },
  {
    id: 'ach-3',
    title: 'IT Month 3-Day Basketball Tournament Organizer',
    category: 'Leadership',
    date: 'November 2026',
    badge: 'Committee Member',
    description:
      'Drafted official tournament guidelines, game mechanics, and multi-day schedules for the EVSU Carigara Campus IT Month sports event alongside BSIT 3A peers.',
    tags: ['Event Management', 'Leadership', 'EVSU Carigara'],
  },
  {
    id: 'ach-4',
    title: 'Enterprise Systems Architecture Analysis',
    category: 'Academics',
    date: 'September 2026',
    badge: 'Group 5 Lead Presenter',
    description:
      'Analyzed technical scaling and business architecture alignment in a comprehensive System Integration and Architecture case study presentation.',
    tags: ['System Architecture', 'Integration', 'BSIT 3A'],
  },
];

const INITIAL_GOALS = [
  {
    id: 'goal-1',
    title: 'Earn Industry CCNA Certification',
    timeframe: 'Short-Term • 2027',
    progress: 75,
    completed: false,
    description:
      'Complete final Enterprise Networking, Security, and Automation labs and pass the official Cisco Certified Network Associate exam.',
  },
  {
    id: 'goal-2',
    title: 'Build Full-Stack React & API Portfolio Projects',
    timeframe: 'Short-Term • 2027',
    progress: 60,
    completed: false,
    description:
      'Transition from static HTML/CSS layouts to dynamic React applications connected to live RESTful backends and GitHub CI workflows.',
  },
  {
    id: 'goal-3',
    title: 'Complete BSIT Capstone & Graduate from EVSU',
    timeframe: 'Mid-Term • 2027 – 2028',
    progress: 65,
    completed: false,
    description:
      'Design, develop, and defend an impactful BSIT capstone project at Eastern Visayas State University – Carigara Campus.',
  },
  {
    id: 'goal-4',
    title: 'Launch Career as a Network & Cloud Engineer',
    timeframe: 'Long-Term • 2028+',
    progress: 30,
    completed: false,
    description:
      'Combine Cisco infrastructure expertise with modern software automation to architect secure, scalable enterprise networks.',
  },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [goals, setGoals] = useState(() => {
    try {
      const saved = localStorage.getItem('kent_portfolio_goals');
      return saved ? JSON.parse(saved) : INITIAL_GOALS;
    } catch {
      return INITIAL_GOALS;
    }
  });

  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalTimeframe, setNewGoalTimeframe] = useState('Short-Term • 2027');
  const [newGoalDesc, setNewGoalDesc] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    localStorage.setItem('kent_portfolio_goals', JSON.stringify(goals));
  }, [goals]);

  const categories = ['All', 'Networking', 'Development', 'Leadership', 'Academics'];

  const filteredAchievements =
    selectedCategory === 'All'
      ? INITIAL_ACHIEVEMENTS
      : INITIAL_ACHIEVEMENTS.filter((item) => item.category === selectedCategory);

  const toggleGoalComplete = (id) => {
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              completed: !goal.completed,
              progress: !goal.completed ? 100 : goal.progress === 100 ? 80 : goal.progress,
            }
          : goal
      )
    );
  };

  const updateGoalProgress = (id, value) => {
    const numValue = Number(value);
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              progress: numValue,
              completed: numValue === 100,
            }
          : goal
      )
    );
  };

  const handleAddGoal = (e) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;

    const createdGoal = {
      id: `goal-${Date.now()}`,
      title: newGoalTitle.trim(),
      timeframe: newGoalTimeframe.trim() || '2027',
      progress: 10,
      completed: false,
      description:
        newGoalDesc.trim() || 'Personal milestone added to my BSIT and career roadmap.',
    };

    setGoals([createdGoal, ...goals]);
    setNewGoalTitle('');
    setNewGoalDesc('');
    setShowAddForm(false);
  };

  const deleteGoal = (id) => {
    setGoals((prev) => prev.filter((goal) => goal.id !== id));
  };

  const averageProgress =
    goals.length > 0
      ? Math.round(goals.reduce((acc, item) => acc + item.progress, 0) / goals.length)
      : 0;

  return (
    <div className={`app-container ${darkMode ? 'theme-dark' : 'theme-light'}`}>
      <div className="bg-grid" aria-hidden="true"></div>

      <header className="navbar">
        <div className="nav-inner">
          <a href="#top" className="brand">
            <span className="brand-dot"></span>
            KENT<span className="brand-accent">.DEV</span>
          </a>

          <nav className="nav-links">
            <a href="#achievements">Achievements</a>
            <a href="#goals">Goals &amp; Roadmap</a>
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle color theme"
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </header>

      <main id="top" className="main-content">
        <section className="hero">
          {/* Uncomment below once heroImg is imported at the top */}
          {/* <img src={heroImg} alt="Kent Roland Parena Cañega" className="hero-avatar" /> */}

          <div className="hero-badge">BSIT 3A • EVSU Carigara Campus</div>
          <h1 className="hero-title">
            Kent Roland Parena <span className="gradient-text">Cañega</span>
          </h1>
          <p className="hero-subtitle">
            Aspiring Network Engineer &amp; Full-Stack Web Developer building resilient Cisco network
            infrastructures and modern web applications.
          </p>

          <div className="hero-actions">
            <a href="#achievements" className="btn btn-primary">
              Explore Achievements
            </a>
            <a href="#goals" className="btn btn-secondary">
              View My Roadmap
            </a>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-value">3rd Year</span>
              <span className="stat-label">BSIT Standing (EVSU)</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{INITIAL_ACHIEVEMENTS.length}+</span>
              <span className="stat-label">Key Milestones</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{averageProgress}%</span>
              <span className="stat-label">Overall Goal Progress</span>
            </div>
          </div>
        </section>

        <section id="achievements" className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Achievements &amp; Milestones</h2>
              <p className="section-desc">
                Academic highlights, Cisco networking labs, web projects, and campus leadership.
              </p>
            </div>

            <div className="filter-bar">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="cards-grid">
            {filteredAchievements.map((item) => (
              <article key={item.id} className="card achievement-card">
                <div className="card-top">
                  <span className="category-badge">{item.category}</span>
                  <span className="date-text">{item.date}</span>
                </div>
                <h3 className="card-title">{item.title}</h3>
                <div className="highlight-tag">{item.badge}</div>
                <p className="card-body">{item.description}</p>
                <div className="tag-list">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="goals" className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Future Goals &amp; Roadmap</h2>
              <p className="section-desc">
                Interactive tracker for my technical certifications, degree milestones, and career targets.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setShowAddForm(!showAddForm)}
            >
              {showAddForm ? 'Cancel' : '+ Add New Goal'}
            </button>
          </div>

          {showAddForm && (
            <form className="goal-form card" onSubmit={handleAddGoal}>
              <h3>Add a Personal or Technical Goal</h3>
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Goal title (e.g., Deploy Full-Stack App)"
                  value={newGoalTitle}
                  onChange={(e) => setNewGoalTitle(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Timeframe (e.g., Mid-Term • 2027)"
                  value={newGoalTimeframe}
                  onChange={(e) => setNewGoalTimeframe(e.target.value)}
                />
              </div>
              <textarea
                rows="2"
                placeholder="Brief description of what success looks like..."
                value={newGoalDesc}
                onChange={(e) => setNewGoalDesc(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                Save Goal
              </button>
            </form>
          )}

          <div className="goals-list">
            {goals.map((goal) => (
              <div
                key={goal.id}
                className={`card goal-card ${goal.completed ? 'goal-completed' : ''}`}
              >
                <div className="goal-header">
                  <label className="checkbox-wrapper">
                    <input
                      type="checkbox"
                      checked={goal.completed}
                      onChange={() => toggleGoalComplete(goal.id)}
                    />
                    <span className="goal-title">{goal.title}</span>
                  </label>

                  <div className="goal-meta">
                    <span className="timeframe-badge">{goal.timeframe}</span>
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => deleteGoal(goal.id)}
                      title="Remove goal"
                      aria-label="Remove goal"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                <p className="card-body">{goal.description}</p>

                <div className="progress-section">
                  <div className="progress-labels">
                    <span>Completion Progress</span>
                    <span className="progress-percent">{goal.progress}%</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={goal.progress}
                    onChange={(e) => updateGoalProgress(goal.id, e.target.value)}
                    className="progress-slider"
                    aria-label={`Adjust progress for ${goal.title}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Kent Roland Parena Cañega • BSIT 3A, EVSU Carigara Campus
        </p>
      </footer>
    </div>
  );
}