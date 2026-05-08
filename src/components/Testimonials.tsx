import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'Vercel',
    avatar: 'SC',
    content: 'Lumina completely replaced our patchwork of Jira + Notion + Slack threads. Our eng team ships 30% faster and nobody misses the old setup.',
    stars: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Head of Product',
    company: 'Stripe',
    avatar: 'MJ',
    content: 'The AI automation features are genuinely magical. We automated our entire sprint planning workflow in an afternoon. I was skeptical — now I am a convert.',
    stars: 5,
  },
  {
    name: 'Priya Patel',
    role: 'CEO',
    company: 'Linear',
    avatar: 'PP',
    content: 'We evaluated 6 tools before choosing Lumina. Nothing else came close on UX, performance, and the depth of integrations. Our team adopted it overnight.',
    stars: 5,
  },
  {
    name: 'Tom Rivera',
    role: 'Engineering Manager',
    company: 'Shopify',
    avatar: 'TR',
    content: 'Best investment we made this year. Onboarding took 2 hours, and our team of 40 was fully migrated from Asana within a week. Support is world-class.',
    stars: 5,
  },
  {
    name: 'Aisha Williams',
    role: 'Director of Operations',
    company: 'Figma',
    avatar: 'AW',
    content: 'The analytics alone are worth the price. I can finally see team health, velocity trends, and blockers in one place without building custom dashboards.',
    stars: 5,
  },
  {
    name: 'James Park',
    role: 'CTO',
    company: 'Notion',
    avatar: 'JP',
    content: 'Lumina hits the sweet spot between power and simplicity. Engineers love the Git integrations, PMs love the roadmapping, and leadership loves the reports.',
    stars: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className={styles.stars}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className={styles.star}>&#9733;</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.title}>Loved by 50,000+ teams</h2>
          <p className={styles.subtitle}>
            Don&#39;t take our word for it. Here&#39;s what teams shipping with Lumina have to say.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.name} className={styles.card}>
              <StarRating count={t.stars} />
              <p className={styles.quote}>{t.content}</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.avatar}</div>
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>{t.name}</span>
                  <span className={styles.authorRole}>{t.role} at {t.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
