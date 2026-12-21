import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section>
      <h2>Page not found</h2>
      <p>This page does not exist.</p>
      <Link to="/">Back to the main page</Link>
    </section>
  );
}
