import { Zap, Brain, GitBranch, BarChart3, Shield, Puzzle } from 'lucide-react';
import styles from './Features.module.css';

const features = [
  {
    Icon: Brain,
    title: 'AI-Powered Assistance',
    description: 'Smart suggestions, auto-summaries, and intelligent task routing powered by the latest LLMs—right inside your workflow.',
    color: 'var(--color-accent)',
    bg: 'rgba(232,121,249,0.1)',
  },
  {
    Icon: Zap,
    title: 'Instant Automations',
    description: 'Build no-code workflows in minutes. Automate repetitive tasks across 200+ integrations so your team can focus on what matters.',
    color: 'var(--color-primary-light)',
    bg: 'rgba(124,110,240,0.1)',
  },
  {
    Icon: GitBranch,
    title: 'Version-Controlled Docs',
    description: 'Every edit tracked, every version recoverable. Collaborate on docs with the same confidence you have in code.',
    color: 'var(--color-blue)',
    bg: 'rgba(96,165,250,0.1)',
  },
  {
    Icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Velocity charts, burn-down graphs, and team health scores — all in one dashboard that updates as work happens.',
    color: 'var(--color-green)',
    bg: 'rgba(74,222,128,0.1)',
  },
  {
    Icon: Shield,
    title: 'Enterprise-Grade Security',
    description: 'SOC 2 Type II certified, GDPR compliant, with SSO, audit logs, and granular permission controls built in.',
    color: 'var(--color-orange)',
    bg: 'rgba(251,146,60,0.1)',
  },
  {
    Icon: Puzzle,
    title: '200+ Integrations',
    description: 'Slack, GitHub, Jira, Figma, Notion, Google Workspace — connect all your tools and watch data flow automatically.',
    color: 'var(--color-accent)',
    bg: 'rgba(232,121,249,0.1)',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Features</span>
          <h2 className={styles.title}>Everything your team needs</h2>
          <p className={styles.subtitle}>
            Lumina combines the best parts of project management, documentation,
            and automation into one beautifully simple workspace.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((f) => (
            <div key={f.title} className={styles.card}>
              <div className={styles.iconWrap} style={{ background: f.bg }}>
                <f.Icon size={22} style={{ color: f.color }} />
              </div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
