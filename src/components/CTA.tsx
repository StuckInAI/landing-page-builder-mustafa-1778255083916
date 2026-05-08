import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section}>
      <div className={styles.glow} />
      <div className={styles.container}>
        <div className={styles.inner}>
          <div className={styles.badge}>
            <Sparkles size={14} />
            <span>Start in 60 seconds</span>
          </div>
          <h2 className={styles.title}>
            Ready to transform<br />how your team works?
          </h2>
          <p className={styles.subtitle}>
            Join 50,000+ teams already using Lumina to collaborate smarter.
            No credit card required.
          </p>
          <div className={styles.actions}>
            <a href="#pricing" className={styles.btnPrimary}>
              Start for free
              <ArrowRight size={18} />
            </a>
            <a href="#" className={styles.btnSecondary}>
              Talk to sales
            </a>
          </div>
          <div className={styles.stats}>
            {[
              { value: '50k+', label: 'Teams' },
              { value: '4.9/5', label: 'Avg rating' },
              { value: '99.9%', label: 'Uptime SLA' },
              { value: '40%', label: 'Faster delivery' },
            ].map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
