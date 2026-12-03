import { motion, useReducedMotion } from 'framer-motion';
import { MdOutlineEmail } from 'react-icons/md';
import { RiLinkedinBoxLine, RiInstagramLine } from 'react-icons/ri';
import styles from './Contact.module.css';

const contactOptions = [
  {
    icon: MdOutlineEmail,
    platform: 'Email',
    handle: 'muhammadzidanramadhan31@gmail.com',
    link: 'mailto:muhammadzidanramadhan31@gmail.com',
    action: 'Send an email',
  },
  {
    icon: RiLinkedinBoxLine,
    platform: 'LinkedIn',
    handle: 'Muhammad Zidan Ramadhan',
    link: 'https://www.linkedin.com/in/muhammad-zidan-ramadhan-47b9892a8/',
    action: 'View profile',
  },
  {
    icon: RiInstagramLine,
    platform: 'Instagram',
    handle: '@rama.mzr',
    link: 'https://instagram.com/rama.mzr',
    action: 'View profile',
  },
];

export default function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={styles.container}>
        <div className={styles.heading}>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.35 }}
          >
            <p className={styles.eyebrow}>04 / CONTACT</p>
            <h2 id="contact-title" className={styles.title}>
              Have something
              <span> to discuss?</span>
            </h2>
          </motion.div>

          <motion.p
            className={styles.description}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.35 }}
          >
            For professional opportunities, project conversations, or simply
            getting in touch, you can reach me through these channels.
          </motion.p>
        </div>

        <div className={styles.contactList}>
          {contactOptions.map(({ icon: Icon, platform, handle, link, action }, index) => (
            <motion.a
              key={platform}
              className={styles.contactItem}
              href={link}
              target={platform === 'Email' ? undefined : '_blank'}
              rel={platform === 'Email' ? undefined : 'noopener noreferrer'}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                delay: reduceMotion ? 0 : index * 0.04,
              }}
            >
              <span className={styles.platform}>{platform}</span>
              <span className={styles.handle}>{handle}</span>
              <span className={styles.action}>
                {action}
                <span aria-hidden="true">↗</span>
              </span>
              <Icon className={styles.icon} aria-hidden="true" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
