import { useNavigate } from 'react-router-dom'
import { clearAuth, getUsername } from '../auth/authStorage'
import './home.css'

const LEARNING_PATHS = [
  {
    icon: '🧠',
    title: 'Agent Foundations',
    description:
      'Understand what makes an AI system agentic: goals, planning, memory, and the observe–think–act loop.',
    meta: '6 modules · Beginner',
  },
  {
    icon: '🔧',
    title: 'Tools & Function Calling',
    description:
      'Connect agents to APIs, databases, and code execution. Design reliable tool schemas and error handling.',
    meta: '8 modules · Intermediate',
  },
  {
    icon: '🤝',
    title: 'Multi-Agent Systems',
    description:
      'Orchestrate specialist agents, delegate tasks, and manage handoffs between planner, coder, and reviewer roles.',
    meta: '7 modules · Advanced',
  },
  {
    icon: '📊',
    title: 'Evaluation & Safety',
    description:
      'Measure agent quality with benchmarks, guardrails, human-in-the-loop review, and production monitoring.',
    meta: '5 modules · Advanced',
  },
] as const

const FEATURES = [
  {
    title: 'Hands-on labs',
    description:
      'Build real agents in guided sandboxes—from single-tool assistants to autonomous workflows you can demo.',
  },
  {
    title: 'Industry patterns',
    description:
      'Learn ReAct, plan-and-execute, reflection, and retrieval patterns used in modern agentic products.',
  },
  {
    title: 'Live cohort support',
    description:
      'Join workshops, code reviews, and office hours with instructors who ship agent systems in production.',
  },
] as const

export function Home() {
  const navigate = useNavigate()
  const username = getUsername() ?? 'Learner'

  function handleSignOut() {
    clearAuth()
    navigate('/login', { replace: true })
  }

  function scrollToPaths() {
    document.getElementById('learning-paths')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="home">
      <header className="home-nav">
        <a href="/home" className="home-brand" aria-label="Agentic AI Academy home">
          <span className="home-brand-icon" aria-hidden>
            ◆
          </span>
          <span className="home-brand-text">
            <span className="home-brand-name">Agentic AI Academy</span>
            <span className="home-brand-tag">Teaching Platform</span>
          </span>
        </a>
        <div className="home-nav-actions">
          <span className="home-user">
            Welcome, <strong>{username}</strong>
          </span>
          <button type="button" className="home-btn-signout" onClick={handleSignOut}>
            Sign out
          </button>
        </div>
      </header>

      <main className="home-main">
        <section className="home-hero">
          <span className="home-hero-badge">Agentic AI · 2026 Curriculum</span>
          <h1>Master autonomous AI agents—from theory to production</h1>
          <p className="home-hero-lead">
            Agentic AI Academy is a dedicated teaching platform for developers who want to
            design, build, and deploy AI agents that plan, use tools, collaborate, and improve
            over time—not just chatbots that reply once.
          </p>
          <div className="home-hero-actions">
            <button type="button" className="home-btn-primary" onClick={scrollToPaths}>
              Explore learning paths
            </button>
            <button type="button" className="home-btn-ghost" onClick={scrollToPaths}>
              View syllabus
            </button>
          </div>
        </section>

        <section className="home-stats" aria-label="Platform highlights">
          <div className="home-stat">
            <span className="home-stat-value">26+</span>
            <span className="home-stat-label">Structured modules</span>
          </div>
          <div className="home-stat">
            <span className="home-stat-value">12</span>
            <span className="home-stat-label">Interactive agent labs</span>
          </div>
          <div className="home-stat">
            <span className="home-stat-value">4</span>
            <span className="home-stat-label">Core learning tracks</span>
          </div>
        </section>

        <section className="home-section" id="learning-paths">
          <div className="home-section-header">
            <h2>Learning paths</h2>
            <p>
              Progress from agent fundamentals to multi-agent orchestration and safe deployment.
            </p>
          </div>
          <div className="home-paths">
            {LEARNING_PATHS.map((path) => (
              <article key={path.title} className="home-path-card">
                <div className="home-path-icon" aria-hidden>
                  {path.icon}
                </div>
                <h3>{path.title}</h3>
                <p>{path.description}</p>
                <span className="home-path-meta">{path.meta}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="home-section">
          <div className="home-section-header">
            <h2>Why learn here</h2>
            <p>
              Built for engineers moving from prompt engineering to real agentic systems.
            </p>
          </div>
          <div className="home-features">
            {FEATURES.map((feature, index) => (
              <article key={feature.title} className="home-feature">
                <span className="home-feature-num" aria-hidden>
                  {index + 1}
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="home-cta">
          <h2>Ready to build your first agent?</h2>
          <p>
            Your account is active. Pick a learning path above and start with Agent
            Foundations—no extra setup required for Module 1.
          </p>
          <button type="button" className="home-btn-primary" onClick={scrollToPaths}>
            Start learning
          </button>
        </section>
      </main>

      <footer className="home-footer">
        <p>
          © {new Date().getFullYear()} Agentic AI Academy · Teaching platform for autonomous
          AI systems
        </p>
      </footer>
    </div>
  )
}
