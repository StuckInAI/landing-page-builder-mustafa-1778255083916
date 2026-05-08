import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import styles from './FAQ.module.css';

const faqs = [
  {
    question: 'How is Lumina different from Jira or Notion?',
    answer: 'Lumina is purpose-built to combine the best of project management and documentation with AI-native automation. Unlike Jira (complex, developer-only) or Notion (docs-first, weak on tasks), Lumina gives every team member an intuitive, unified experience — with automations and AI that learn your workflow.',
  },
  {
    question: 'Can I import data from my existing tools?',
    answer: 'Yes! Lumina supports one-click imports from Jira, Asana, Trello, Linear, Notion, and more. Your tasks, docs, comments, and attachments all come along for the ride. The average team is fully migrated in under 2 hours.',
  },
  {
    question: 'Is there a free plan?',
    answer: 'Absolutely. Our Starter plan is free forever for teams of up to 5 members with 5 active projects. No credit card required. When your team grows, you can upgrade to Pro at any time.',
  },
  {
    question: 'How does the 14-day free trial work?',
    answer: 'Sign up and get immediate access to all Pro features for 14 days — no credit card needed. At the end of the trial, choose a plan to keep your data, or export everything and leave (no hard feelings).',
  },
  {
    question: 'Is my data secure?',
    answer: 'Security is foundational at Lumina. We are SOC 2 Type II certified, GDPR compliant, and HIPAA-ready. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We conduct regular penetration testing and maintain a bug bounty program.',
  },
  {
    question: 'Do you offer discounts for startups or nonprofits?',
    answer: "Yes! We offer 50% off for qualifying early-stage startups (under $2M raised) and nonprofits. Contact us at hello@lumina.app with proof of eligibility and we'll get you set up.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.title}>Frequently asked questions</h2>
          <p className={styles.subtitle}>
            Still have questions? Email us at{' '}
            <a href="mailto:hello@lumina.app" className={styles.link}>hello@lumina.app</a>
          </p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <div key={i} className={clsx(styles.item, openIndex === i && styles.open)}>
              <button
                className={styles.question}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span>{faq.question}</span>
                <ChevronDown size={18} className={clsx(styles.chevron, openIndex === i && styles.rotated)} />
              </button>
              {openIndex === i && (
                <div className={styles.answer}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
