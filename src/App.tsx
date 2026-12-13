import { useState } from 'react';
import { MainSection } from './components/MainSection/MainSection';
import { SearchBar } from './components/SearchBar/SearchBar';
import { SavedLocations } from './components/SavedLocations/SavedLocations';
import type { Units } from './types/weather';
import './App.css';

export function App() {
  const [units, setUnits] = useState<Units>('metric');

  return (
    <>
      <header>
        <h1>Weather Dashboard</h1>
        <SearchBar units={units} onUnitChange={setUnits} onSearch={(city) => console.log(city)} />
      </header>
      <main>
        <MainSection />
        <SavedLocations />
      </main>
    </>
  );
}
