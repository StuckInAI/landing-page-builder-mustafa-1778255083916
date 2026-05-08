import { ArrowRight, Play, Sparkles } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} />
      <div className={styles.gridBg} />

      <div className={styles.container}>
        <div className={styles.badge}>
          <Sparkles size={14} className={styles.badgeIcon} />
          <span>Introducing Lumina 2.0 — AI-Powered Workflows</span>
        </div>

        <h1 className={styles.headline}>
          Work smarter.<br />
          Ship <span className={styles.gradientText}>10× faster</span>.<br />
          Together.
        </h1>

        <p className={styles.subheadline}>
          Lumina unifies your team's tasks, docs, and automations into one
          intelligent workspace. Stop context-switching — start creating.
        </p>

        <div className={styles.actions}>
          <a href="#pricing" className={styles.btnPrimary}>
            Start for free
            <ArrowRight size={18} />
          </a>
          <button className={styles.btnVideo}>
            <span className={styles.playBtn}>
              <Play size={14} fill="currentColor" />
            </span>
            Watch demo
          </button>
        </div>

        <p className={styles.disclaimer}>
          No credit card required &nbsp;·&nbsp; 14-day free trial &nbsp;·&nbsp; Cancel anytime
        </p>

        <div className={styles.heroDashboard}>
          <div className={styles.dashboardInner}>
            <div className={styles.dashboardHeader}>
              <div className={styles.dots}>
                <span /><span /><span />
              </div>
              <span className={styles.dashboardTitle}>Lumina Workspace</span>
            </div>
            <div className={styles.dashboardBody}>
              <div className={styles.sidebar}>
                {['Overview', 'Projects', 'Tasks', 'Docs', 'Automations', 'Analytics'].map((item, i) => (
                  <div key={item} className={`${styles.sidebarItem} ${i === 0 ? styles.active : ''}`}>
                    {item}
                  </div>
                ))}
              </div>
              <div className={styles.mainArea}>
                <div className={styles.statRow}>
                  {[
                    { label: 'Tasks done', value: '248', color: 'var(--color-green)' },
                    { label: 'In progress', value: '36', color: 'var(--color-primary-light)' },
                    { label: 'Team velocity', value: '↑18%', color: 'var(--color-accent)' },
                  ].map((s) => (
                    <div key={s.label} className={styles.statCard}>
                      <span className={styles.statValue} style={{ color: s.color }}>{s.value}</span>
                      <span className={styles.statLabel}>{s.label}</span>
                    </div>
                  ))}
                </div>
                <div className={styles.taskList}>
                  {[
                    { title: 'Design system update', tag: 'Design', done: true },
                    { title: 'API integration tests', tag: 'Eng', done: true },
                    { title: 'Q4 roadmap planning', tag: 'Strategy', done: false },
                    { title: 'User research synthesis', tag: 'Research', done: false },
                  ].map((task) => (
                    <div key={task.title} className={styles.taskItem}>
                      <span className={`${styles.taskCheck} ${task.done ? styles.checked : ''}`} />
                      <span className={`${styles.taskTitle} ${task.done ? styles.done : ''}`}>{task.title}</span>
                      <span className={styles.taskTag}>{task.tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
