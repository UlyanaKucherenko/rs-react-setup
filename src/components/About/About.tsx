import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.card}>
      <h2 className={styles.title}>About</h2>

      <p className={styles.label}>Author</p>
      <p className={styles.author}>Uliana Kucherenko</p>

      <p className={styles.label}>Links</p>
      <ul className={styles.links}>
        <li>
          <a
            className={styles.link}
            href="https://github.com/UlyanaKucherenko"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </li>
        <li>
          <a
            className={styles.link}
            href="https://rs.school/courses/reactjs"
            target="_blank"
            rel="noreferrer"
          >
            RS School React course
          </a>
        </li>
      </ul>
    </section>
  );
}
