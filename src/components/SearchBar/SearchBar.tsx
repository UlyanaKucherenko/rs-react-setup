import { useState } from 'react';
import { UnitSwitcher } from '../UnitSwitcher/UnitSwitcher';
import type { Units } from '../../types/weather';
import { InputText } from '../InputText/InputText';
import searchIcon from '../../assets/icons/search.svg';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  units: Units;
  onUnitChange: (units: Units) => void;
  onSearch: (city: string) => void;
}

export function SearchBar({ units, onUnitChange, onSearch }: SearchBarProps) {
  const [city, setCity] = useState('');

  const onSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cityName = city.trim();

    if (!cityName) return;

    onSearch(cityName);
  };

  return (
    <form onSubmit={onSubmit} className={styles.searchBar}>
      <InputText
        iconSrc={searchIcon}
        label="City name"
        placeholder="City name"
        value={city}
        onChange={setCity}
      />

      <UnitSwitcher units={units} onUnitChange={onUnitChange} />

      <button type="submit" className={styles.btnSearch}>
        Search
      </button>
    </form>
  );
}
