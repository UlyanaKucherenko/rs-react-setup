import { MainSection } from './components/MainSection/MainSection';
import { SearchBar } from './components/SearchBar/SearchBar';
import { SavedLocations } from './components/SavedLocations/SavedLocations';

export function App() {
  return (
    <>
      <header>
        <h1>Weather Dashboard</h1>
        <SearchBar />
      </header>
      <main>
        <MainSection />
        <SavedLocations />
      </main>
    </>
  );
}
