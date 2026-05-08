import { useState } from 'react';
import { Check } from 'lucide-react';
import clsx from 'clsx';
import styles from './Pricing.module.css';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    annualPrice: 0,
    description: 'Perfect for individuals and small teams getting started.',
    features: [
      'Up to 5 members',
      '5 active projects',
      '1GB storage',
      'Basic automations',
      'Community support',
    ],
    highlighted: false,
    cta: 'Get started free',
  },
  {
    name: 'Pro',
    monthlyPrice: 18,
    annualPrice: 14,
    description: 'For growing teams that need more power and flexibility.',
    features: [
      'Unlimited members',
      'Unlimited projects',
      '50GB storage',
      'Advanced automations',
      'AI features included',
      'Priority support',
      'Analytics dashboard',
    ],
    highlighted: true,
    cta: 'Start 14-day free trial',
  },
  {
    name: 'Enterprise',
    monthlyPrice: 49,
    annualPrice: 38,
    description: 'For large organizations with advanced security and compliance needs.',
    features: [
      'Everything in Pro',
      'Unlimited storage',
      'SSO / SAML',
      'Audit logs',
      'Custom contracts',
      'Dedicated CSM',
      'SLA guarantee',
    ],
    highlighted: false,
    cta: 'Contact sales',
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Pricing</span>
          <h2 className={styles.title}>Simple, transparent pricing</h2>
          <p className={styles.subtitle}>
            Choose the plan that fits your team. Upgrade or downgrade any time.
          </p>

          <div className={styles.toggle}>
            <span className={clsx(styles.toggleLabel, !annual && styles.active)}>Monthly</span>
            <button
              className={styles.toggleBtn}
              onClick={() => setAnnual(!annual)}
              aria-label="Toggle billing period"
            >
              <span className={clsx(styles.toggleKnob, annual && styles.knobOn)} />
            </button>
            <span className={clsx(styles.toggleLabel, annual && styles.active)}>
              Annual
              <span className={styles.saveBadge}>Save 22%</span>
            </span>
          </div>
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => (
            <div key={plan.name} className={clsx(styles.card, plan.highlighted && styles.highlighted)}>
              {plan.highlighted && <div className={styles.popularBadge}>Most popular</div>}
              <div className={styles.planName}>{plan.name}</div>
              <div className={styles.price}>
                {plan.monthlyPrice === 0 ? (
                  <span className={styles.priceValue}>Free</span>
                ) : (
                  <>
                    <span className={styles.priceValue}>${annual ? plan.annualPrice : plan.monthlyPrice}</span>
                    <span className={styles.pricePer}>/mo</span>
                  </>
                )}
              </div>
              {plan.monthlyPrice > 0 && annual && (
                <p className={styles.priceBilled}>Billed annually</p>
              )}
              <p className={styles.planDesc}>{plan.description}</p>
              <a
                href="#"
                className={clsx(styles.planCta, plan.highlighted && styles.ctaPrimary)}
              >
                {plan.cta}
              </a>
              <ul className={styles.featureList}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.featureItem}>
                    <Check size={15} className={styles.checkIcon} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
