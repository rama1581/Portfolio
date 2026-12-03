
import { motion, useReducedMotion } from 'framer-motion';
import styles from './About.module.css';
import aboutImage from '../assets/about-me-image.jpg';

const experience = [
  {
    title: 'Web Development',
    role: 'Yayasan Taruna Bakti · Internship',
    highlights: [
      'School website development',
      'React & Laravel',
      'Website deployment',
      'Backend integration',
    ],
  },
  {
    title: 'Network & IT Support',
    role: 'Yayasan Taruna Bakti · Internship',
    highlights: [
      'Network administration',
      'Router & access point configuration',
      'Server configuration',
      'Firewall monitoring',
      'Windows installation & troubleshooting',
    ],
  },
  {
    title: 'Teaching & Recognition',
    role: 'Telkom University',
    highlights: [
      'Operating Systems practicum assistant',
      'Object-Oriented Programming practicum assistant',
      'Best Presenter · IC2IE 2026',
    ],
  },
];

export default function About() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: reduceMotion ? 0 : 0.45,
      ease: 'easeOut',
    },
  };

  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="about-title"
    >
      <div className={styles.container}>
        <header className={styles.heading}>
          <motion.div {...reveal}>
            <p className={styles.eyebrow}>01 / ABOUT</p>
            <h2 id="about-title" className={styles.title}>
              A little about
              <span> my work</span>
            </h2>
          </motion.div>

          <motion.p className={styles.headingNote} {...reveal}>
            Software, systems, and the practical work behind them.
          </motion.p>
        </header>

        <div className={styles.layout}>
          <motion.figure className={styles.portrait} {...reveal}>
            <img
              src={aboutImage}
              alt="Portrait of Muhammad Zidan Ramadhan"
              loading="lazy"
            />

            <figcaption>
              <span>Muhammad Zidan Ramadhan</span>
              <span>Bandung, Indonesia</span>
            </figcaption>
          </motion.figure>

          <div className={styles.body}>
            <motion.div className={styles.introduction} {...reveal}>
              <p className={styles.lead}>
                I’m an Informatics graduate from Telkom University interested
                in building useful software and understanding the systems
                that support it.
              </p>

              <p>
                My experience includes web and mobile application development,
                network administration, and interactive projects with Unity.
                During my internship at Yayasan Taruna Bakti, I contributed
                to a school website while also working on deployment,
                infrastructure, and IT support.
              </p>

              <p>
                I also served as a practicum assistant for Operating Systems
                and Object-Oriented Programming. These experiences have
                helped me approach technology from both a development and
                operational perspective.
              </p>
            </motion.div>

            <motion.div className={styles.experience} {...reveal}>
              <div className={styles.sectionLabel}>
                Experience & recognition
              </div>

              <div className={styles.experienceList}>
                {experience.map((item, index) => (
                  <article
                    className={styles.experienceItem}
                    key={item.title}
                  >
                    <div className={styles.experienceHeader}>
                      <span className={styles.experienceNumber}>
                        0{index + 1}
                      </span>

                      <div>
                        <h3>{item.title}</h3>
                        <span className={styles.experienceRole}>
                          {item.role}
                        </span>
                      </div>
                    </div>

                    <ul className={styles.highlightList}>
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </motion.div>

            <motion.a
              className={styles.projectsLink}
              href="#projects"
              {...reveal}
            >
              Explore selected projects
              <span aria-hidden="true">↗</span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
