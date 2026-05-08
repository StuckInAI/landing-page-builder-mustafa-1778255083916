import { Zap } from 'lucide-react';
import styles from './Footer.module.css';

const footerLinks = [
  {
    heading: 'Product',
    links: ['Features', 'How it works', 'Pricing', 'Changelog', 'Roadmap'],
  },
  {
    heading: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  },
  {
    heading: 'Resources',
    links: ['Documentation', 'API Reference', 'Community', 'Status', 'Templates'],
  },
  {
    heading: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <Zap size={20} className={styles.logoIcon} />
              <span>Lumina</span>
            </a>
            <p className={styles.tagline}>
              The intelligent workspace for modern teams.
              Ship faster, collaborate smarter.
            </p>
          </div>

          <div className={styles.links}>
            {footerLinks.map((group) => (
              <div key={group.heading} className={styles.linkGroup}>
                <h4 className={styles.linkHeading}>{group.heading}</h4>
                <ul className={styles.linkList}>
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className={styles.link}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Lumina, Inc. All rights reserved.
          </p>
          <div className={styles.socials}>
            {['Twitter', 'GitHub', 'LinkedIn', 'Discord'].map((s) => (
              <a key={s} href="#" className={styles.social}>{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
