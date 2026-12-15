import { Link } from 'react-router';

function NotFound() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-4 text-lg">Diese Seite gibt es leider nicht.</p>
      <Link to="/" className="btn btn-primary mt-6">
        Zur Startseite
      </Link>
    </section>
  );
}

export default NotFound;
