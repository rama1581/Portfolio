import { motion, useReducedMotion } from 'framer-motion';
import styles from './Skills.module.css';

const skillGroups = [
  {
    number: '01',
    title: 'Programming Languages',
    description: 'Languages used across application and software projects.',
    skills: ['JavaScript', 'PHP', 'Java', 'Python', 'Go', 'C++'],
  },
  {
    number: '02',
    title: 'Web & Application Development',
    description: 'Frameworks and technologies for building interfaces and applications.',
    skills: ['React', 'Next.js', 'Laravel', 'Spring Boot', 'Node.js', 'Flutter', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    number: '03',
    title: 'Data & Backend Services',
    description: 'Databases and managed services used in project development.',
    skills: ['MySQL', 'Firebase', 'Supabase'],
  },
  {
    number: '04',
    title: 'Tools & Infrastructure',
    description: 'Development workflow, creative software, and infrastructure experience.',
    skills: [
      'Git',
      'GitHub',
      'Linux',
      'Cloudflare',
      'Networking',
      'Firewall',
      'DNS',
      'HTTPS',
      'Android Studio',
      'Unity',
      'Blender',
      'Figma',
    ],
  },
];

export default function Skills() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' },
  };

  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <div className={styles.container}>
        <motion.header className={styles.heading} {...reveal}>
          <div>
            <p className={styles.eyebrow}>02 / TOOLKIT</p>
            <h2 id="skills-title" className={styles.title}>
              Technologies I
              <span> work with</span>
            </h2>
          </div>

          <p className={styles.description}>
            A selection of languages, frameworks, and tools I have used
            across development projects, coursework, and technical work.
          </p>
        </motion.header>

        <div className={styles.groups}>
          {skillGroups.map((group, index) => (
            <motion.article
              className={styles.group}
              key={group.number}
              {...reveal}
              transition={{
                ...reveal.transition,
                delay: reduceMotion ? 0 : index * 0.04,
              }}
            >
              <div className={styles.groupHeading}>
                <span className={styles.number}>{group.number}</span>
                <div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
              </div>

              <ul className={styles.skillList} aria-label={group.title}>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
