import styles from './AddLocationBtn.module.css';

interface AddLocationBtnProps {
  onClick: () => void;
  isSaved: boolean;
}

export function AddLocationBtn({ onClick, isSaved }: AddLocationBtnProps) {
  return (
    <button className={styles.addBtn} onClick={onClick} type="button" disabled={isSaved}>
      {!isSaved && <span className={styles.plus}>+</span>}
      {isSaved ? 'Saved ✓' : 'Add to Saved Locations'}
    </button>
  );
}
