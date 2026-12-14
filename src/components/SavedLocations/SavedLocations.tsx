import type { SavedLocation } from '../../types/savedLocation';
import { SavedLocationItem } from '../SavedLocationItem/SavedLocationItem';
import styles from './SavedLocations.module.css';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefresh: (id: string) => void;
}

export function SavedLocations({ locations, onRemove, onRefresh }: SavedLocationsProps) {
  return (
    <section className={styles.savedLocations}>
      <div className={styles.header}>
        <h2 className={styles.title}>Saved Locations</h2>
        <span className={styles.count}>{locations.length}</span>
      </div>

      {locations.length === 0 ? (
        <p className={styles.empty}>Your saved cities will appear here.</p>
      ) : (
        <div className={styles.list}>
          {locations.map((location) => (
            <SavedLocationItem
              key={location.id}
              location={location}
              onRemove={onRemove}
              onRefresh={onRefresh}
            />
          ))}
        </div>
      )}
    </section>
  );
}
