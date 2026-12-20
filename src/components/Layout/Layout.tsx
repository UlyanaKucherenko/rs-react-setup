import { NavLink, Outlet } from 'react-router';
import styles from './Layout.module.css';

export default function Layout() {
  return (
    <>
      <header>
        <h1>RICK & MORTY</h1>
        <nav>
          <NavLink to="/" className={styles.navLink}>
            List
          </NavLink>
          <NavLink to="/about" className={styles.navLink}>
            About
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
