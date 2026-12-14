import { useState } from 'react';
import styles from './ErrorBoundary.module.css';

export const ErrorTestButton = () => {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Test error from ErrorTestButton');
  }

  return (
    <button type="button" onClick={() => setShouldThrow(true)} className={styles.buttonTest}>
      Test Error Boundary
    </button>
  );
};
