import { motion, useReducedMotion } from 'framer-motion';
import styles from './Projects.module.css';

import usedImage from '../assets/project1.png';
import kostImage from '../assets/project2.png';
import fjbImage from '../assets/project3.png';
import ictImage from '../assets/project4.png';

const featuredProjects = [
  {
    number: '01',
    title: 'ICT Taruna Bakti',
    type: 'School website · Internship',
    image: ictImage,
    imageAlt: 'Screenshot of the ICT Taruna Bakti school website',
    summary:
      'A school website developed during my internship at Yayasan Taruna Bakti, combining public information with digital service support.',
    contribution:
      'Contributed to the React frontend and Laravel backend, including API integration and website deployment. The work also involved server configuration and infrastructure support.',
    details: ['React', 'Laravel', 'Tailwind CSS', 'REST API', 'Filament'],
    links: [
      { label: 'Visit website', href: 'https://ict.tarunabakti.or.id/', external: true },
    ],
  },
  {
    number: '02',
    title: 'FJB Tel-U',
    type: 'Community marketplace · Team project',
    image: fjbImage,
    imageAlt: 'Screenshot of the FJB Tel-U marketplace website',
    summary:
      'A marketplace application for the Telkom University community, supporting product listings and communication between users.',
    contribution:
      'Worked across the web and mobile application using React and Flutter, with Firebase Authentication and Firestore for user data and real-time chat.',
    details: ['React', 'Flutter', 'Firebase Auth', 'Firestore', 'Tailwind CSS'],
    links: [
      { label: 'Visit website', href: 'https://fjbtelu.vercel.app/', external: true },
    ],
  },
];

const otherProjects = [
  {
    number: '03',
    title: 'KOST IN',
    type: 'Boarding-house management · Academic team project',
    image: kostImage,
    imageAlt: 'Screenshot of the KOST IN application',
    summary:
      'A Java web application for finding and managing boarding-house listings, with role-based access for tenants, owners, and administrators.',
    details: ['Java 17', 'Spring Boot', 'JSP', 'MySQL'],
    links: [
      { label: 'View source code', href: 'https://github.com/rama1581/IF-46-03-G7', external: true },
    ],
  },
  {
    number: '04',
    title: 'USED',
    type: '3D narrative game · Unity',
    image: usedImage,
    imageAlt: 'Screenshot from the USED first-person narrative game',
    summary:
      'A first-person narrative game about difficult friendships and feeling taken for granted, told through everyday spaces and interactions.',
    details: ['Unity', 'C#', '3D environment', 'Environmental storytelling'],
    links: [
      { label: 'Play on itch.io', href: 'https://rama1581.itch.io/used', external: true },
    ],
  },
];

function ProjectLinks({ links, title }) {
  return (
    <div className={styles.links}>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target={link.external ? '_blank' : undefined}
          rel={link.external ? 'noopener noreferrer' : undefined}
          aria-label={`${link.label}: ${title}${link.external ? ' (opens in a new tab)' : ''}`}
        >
          {link.label}
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

function FeaturedProject({ project, index, reduceMotion }) {
  return (
    <motion.article
      className={`${styles.featuredItem} ${index % 2 ? styles.reverse : ''}`}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.4, ease: 'easeOut' }}
    >
      <div className={styles.featuredMedia}>
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
        <span className={styles.imageNumber}>{project.number}</span>
      </div>

      <div className={styles.featuredContent}>
        <p className={styles.projectType}>{project.type}</p>
        <h3>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>

        <div className={styles.contribution}>
          <span className={styles.detailLabel}>My contribution</span>
          <p>{project.contribution}</p>
        </div>

        <ul className={styles.technologyList} aria-label={`${project.title} technologies`}>
          {project.details.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        <ProjectLinks links={project.links} title={project.title} />
      </div>
    </motion.article>
  );
}

function SupportingProject({ project, reduceMotion }) {
  return (
    <motion.article
      className={styles.supportingItem}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' }}
    >
      <div className={styles.supportingMedia}>
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
        <span className={styles.imageNumber}>{project.number}</span>
      </div>

      <div className={styles.supportingContent}>
        <p className={styles.projectType}>{project.type}</p>
        <h3>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>
        <ul className={styles.technologyList} aria-label={`${project.title} technologies`}>
          {project.details.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <ProjectLinks links={project.links} title={project.title} />
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <div className={styles.container}>
        <header className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>03 / SELECTED WORK</p>
            <h2 id="projects-title" className={styles.title}>
              Projects built
              <span> through practice</span>
            </h2>
          </div>
          <p className={styles.description}>
            A closer look at selected work across web applications,
            infrastructure, and interactive experiences.
          </p>
        </header>

        <div className={styles.featuredList}>
          {featuredProjects.map((project, index) => (
            <FeaturedProject
              key={project.number}
              project={project}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        <div className={styles.otherHeading}>
          <h3>Other projects</h3>
          <p>Different formats, different things learned.</p>
        </div>

        <div className={styles.supportingGrid}>
          {otherProjects.map((project) => (
            <SupportingProject
              key={project.number}
              project={project}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
