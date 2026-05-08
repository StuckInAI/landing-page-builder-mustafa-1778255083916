import styles from './Logos.module.css';

const logos = [
  'Vercel', 'Stripe', 'Linear', 'Notion', 'Figma', 'GitHub', 'Slack', 'Shopify',
];

export default function Logos() {
  return (
    <section className={styles.section}>
      <p className={styles.label}>Trusted by teams at world-class companies</p>
      <div className={styles.track}>
        <div className={styles.logos}>
          {[...logos, ...logos].map((name, i) => (
            <span key={i} className={styles.logo}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
