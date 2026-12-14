import styles from './AddLocationBtn.module.css';

interface AddLocationBtnProps {
  onClick: () => void;
}

export function AddLocationBtn({ onClick }: AddLocationBtnProps) {
  return (
    <button className={styles.addBtn} onClick={onClick} type="button">
      <span className={styles.plus}>+</span>
      Add to Saved Locations
    </button>
  );
}
