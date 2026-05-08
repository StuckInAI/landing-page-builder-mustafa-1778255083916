import styles from './HowItWorks.module.css';

const steps = [
  {
    number: '01',
    title: 'Connect your tools',
    description: 'Link Lumina to your existing stack in minutes. No complex setup — just authorize and go.',
    detail: 'Slack, GitHub, Jira, Figma, Google Workspace, and 200+ more.',
  },
  {
    number: '02',
    title: 'Invite your team',
    description: 'Bring your whole organization onboard. Roles, permissions, and teams are set up automatically.',
    detail: 'SSO, SAML, and granular permissions included on all plans.',
  },
  {
    number: '03',
    title: 'Build your workspace',
    description: 'Use templates or start fresh. Customize boards, docs, and automations to match your workflow.',
    detail: '100+ battle-tested templates to get you started instantly.',
  },
  {
    number: '04',
    title: 'Ship faster, together',
    description: 'Watch your team velocity climb with AI-guided prioritization and friction-free collaboration.',
    detail: 'Teams report 40% faster delivery within the first month.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>How it works</span>
          <h2 className={styles.title}>Up and running in minutes</h2>
          <p className={styles.subtitle}>
            Getting started with Lumina is effortless. Four simple steps and your
            team is collaborating like never before.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div key={step.number} className={styles.step}>
              <div className={styles.stepLeft}>
                <div className={styles.stepNumber}>{step.number}</div>
                {i < steps.length - 1 && <div className={styles.connector} />}
              </div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
                <p className={styles.stepDetail}>{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
