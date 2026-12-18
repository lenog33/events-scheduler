import { useEffect, useState } from 'react';
import { getEvents } from '../api/events.js';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Spinner from '../components/Spinner.jsx';

// Sortiert Events nach Datum, das früheste zuerst (FR011).
// sort() verändert das Array, auf dem es aufgerufen wird. Deshalb erst kopieren.
function sortByDate(events) {
  return [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
}

// Datum lesbar machen, z.B. "17.03.2027, 15:04"
function formatDate(isoString) {
  return new Date(isoString).toLocaleString('de-DE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Wird bei "Erneut versuchen" hochgezählt und löst so den useEffect erneut aus.
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    // Wird die Seite verlassen, bevor die Antwort da ist, ignorieren wir sie.
    let ignore = false;

    async function loadEvents() {
      try {
        const data = await getEvents();
        if (!ignore) setEvents(sortByDate(data));
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadEvents();

    // Aufräumfunktion: läuft, wenn die Komponente verschwindet
    // oder bevor der Effect erneut ausgeführt wird.
    return () => {
      ignore = true;
    };
  }, [reloadCount]);

  function handleRetry() {
    setError(null);
    setLoading(true);
    setReloadCount((count) => count + 1);
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">Events</h1>

      <div className="mt-6">
        {loading ? (
          <Spinner label="Events werden geladen …" />
        ) : error ? (
          <ErrorMessage message={error} onRetry={handleRetry} />
        ) : events.length === 0 ? (
          <p className="text-base-content/70">Noch keine Events vorhanden.</p>
        ) : (
          // Einfache Liste. In #9 wird jeder Eintrag zur EventCard, in #11 zum Grid.
          <ul className="space-y-3">
            {events.map((event) => (
              <li key={event.id} className="rounded-box bg-base-200 p-4">
                <h2 className="text-lg font-semibold">{event.title}</h2>
                <p className="text-sm text-base-content/70">
                  <time dateTime={event.date}>{formatDate(event.date)}</time> · {event.location}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Home;
