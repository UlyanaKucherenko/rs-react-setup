import { Outlet } from 'react-router';
import styles from './CharacterList.module.css';

export default function CharacterList() {
  return (
    <section className={styles.catalog}>
      <div>
        <h2>Characters</h2>
        <div>List empty</div>
      </div>
      <Outlet />
    </section>
  );
}
