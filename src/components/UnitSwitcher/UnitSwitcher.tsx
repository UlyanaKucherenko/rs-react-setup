import styles from './UnitSwitcher.module.css';
import type { Units } from '../../types/weather';

interface UnitSwitcherProps {
  units: Units;
  onUnitChange: (unit: Units) => void;
}

export function UnitSwitcher({ units, onUnitChange }: UnitSwitcherProps) {
  return (
    <fieldset className={styles.unitsSwitcher}>
      <legend className="visuallyHidden">Temperature units</legend>
      <button
        type="button"
        className={units === 'metric' ? styles.active : ''}
        onClick={() => onUnitChange('metric')}
        aria-pressed={units === 'metric'}
      >
        °C
      </button>

      <button
        type="button"
        className={units === 'imperial' ? styles.active : ''}
        onClick={() => onUnitChange('imperial')}
        aria-pressed={units === 'imperial'}
      >
        °F
      </button>
    </fieldset>
  );
}
