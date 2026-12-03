import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.container}>
        <p className={styles.intro}>Software developer · Bandung, Indonesia</p>

        <h1 id="hero-title" className={styles.title}>
          Muhammad Zidan
          <span>Ramadhan</span>
        </h1>

        <div className={styles.details}>
          <p className={styles.role}>
            I build web applications and digital products, with an interest in mobile development and interactive experiences.
          </p>

          <div className={styles.actions}>
            <a className={styles.primaryAction} href="#projects">
              View selected projects
            </a>
            <a
              className={styles.secondaryAction}
              href={`${import.meta.env.BASE_URL}Muhammad_Zidan_Ramadhan_CV.pdf`}
              download
            >
              Download CV
            </a>
          </div>
        </div>

        <div className={styles.bottomLine}>
          <span>Informatics graduate</span>
          <a href="#about">More about me <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}
