import { NavLink, Outlet } from 'react-router';
import styles from './Layout.module.css';
import SearchForm from '../SearchForm/SearchForm';

export default function Layout() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.top}>
          <h1 className={styles.logo}>RICK & MORTY</h1>
          <nav className={styles.nav}>
            <NavLink to="/" className={styles.navLink}>
              Characters
            </NavLink>
            <NavLink to="/about" className={styles.navLink}>
              About
            </NavLink>
          </nav>
        </div>
        <SearchForm />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
