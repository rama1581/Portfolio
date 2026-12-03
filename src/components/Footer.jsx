import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import styles from './Footer.module.css';

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { label: 'GitHub', href: 'https://github.com/rama1581', icon: FaGithub },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/muhammad-zidan-ramadhan-47b9892a8/',
    icon: FaLinkedin,
  },
  { label: 'Instagram', href: 'https://instagram.com/rama.mzr', icon: FaInstagram },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <a href="#home" className={styles.name}>
            Muhammad Zidan Ramadhan<span></span>
          </a>
          <p className={styles.note}>Software development · Bandung, Indonesia</p>
        </div>

        <div className={styles.middle}>
          <nav className={styles.navigation} aria-label="Footer navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>

          <div className={styles.socials} aria-label="Social profiles">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <small>© {currentYear} Muhammad Zidan Ramadhan</small>
          <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
