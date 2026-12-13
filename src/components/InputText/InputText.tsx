import styles from './InputText.module.css';
import { useId } from 'react';

interface InputTextProps {
  iconSrc?: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (text: string) => void;
}

export function InputText({ iconSrc, label, placeholder, value, onChange }: InputTextProps) {
  const inputId = useId();
  return (
    <div className={styles.wrapper}>
      <label htmlFor={inputId} className="visuallyHidden">
        {label}
      </label>

      {iconSrc && <img src={iconSrc} alt="" width={20} height={20} />}

      <input
        id={inputId}
        className={styles.input}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />

      {value && (
        <button
          className={styles.clearButton}
          type="button"
          onClick={() => onChange('')}
          aria-label="clear text"
        >
          ×
        </button>
      )}
    </div>
  );
}
