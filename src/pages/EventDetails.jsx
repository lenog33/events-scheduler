import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { getEventById } from '../api/events.js';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Spinner from '../components/Spinner.jsx';
import { formatDate } from '../utils/date.js';

// Link zu OpenStreetMap mit Markierung an den Koordinaten des Events
function mapUrl(lat, lon) {
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`;
}

// Zurück zur Event-Liste. Ein fester Link auf "/" funktioniert auch,
// wenn jemand die Detailseite direkt über die URL geöffnet hat.
function BackLink() {
  return (
    <Link to="/" className="btn btn-ghost btn-sm">
      ← Zurück zur Übersicht
    </Link>
  );
}

function EventDetails() {
  // Aus der URL /events/24 wird { id: "24" } (immer ein String)
  const { id } = useParams();

  // key={id}: Ändert sich die id, baut React den Inhalt komplett neu auf.
  // Alle States starten dann wieder bei ihren Startwerten (loading = true, kein altes Event).
  return <EventDetailsContent key={id} id={id} />;
}

function EventDetailsContent({ id }) {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  // Hier das ganze Error-Objekt speichern, nicht nur die Meldung: Wir brauchen error.status.
  const [error, setError] = useState(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadEvent() {
      try {
        const data = await getEventById(id);
        if (!ignore) setEvent(data);
      } catch (err) {
        if (!ignore) setError(err);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadEvent();

    return () => {
      ignore = true;
    };
  }, [id, reloadCount]);

  function handleRetry() {
    setError(null);
    setLoading(true);
    setReloadCount((count) => count + 1);
  }

  if (loading) {
    return <Spinner label="Event wird geladen …" />;
  }

  // Unbekannte ID: getEventById wirft dann einen Error mit status 404 (siehe #7).
  // Neu laden hilft hier nicht, deshalb nur der Weg zurück.
  if (error?.status === 404) {
    return (
      <section className="space-y-4">
        <h1 className="text-3xl font-bold">Event nicht gefunden</h1>
        <p className="text-base-content/70">
          Ein Event mit der ID <strong>{id}</strong> gibt es nicht (mehr).
        </p>
        <Link to="/" className="btn btn-primary">
          Zur Startseite
        </Link>
      </section>
    );
  }

  // Alle anderen Fehler (Server nicht erreichbar, 503, …): Meldung + erneut versuchen
  if (error) {
    return (
      <section className="space-y-4">
        <BackLink />
        <ErrorMessage message={error.message} onRetry={handleRetry} />
      </section>
    );
  }

  const hasCoordinates = event.latitude != null && event.longitude != null;

  return (
    <section className="space-y-4">
      <BackLink />

      <article className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body gap-4">
          <h1 className="text-3xl font-bold">{event.title}</h1>

          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
            <dt className="font-semibold">Datum</dt>
            <dd>
              <time dateTime={event.date}>{formatDate(event.date)} Uhr</time>
            </dd>

            <dt className="font-semibold">Ort</dt>
            <dd>{event.location}</dd>

            {hasCoordinates && (
              <>
                <dt className="font-semibold">Koordinaten</dt>
                <dd>
                  {event.latitude}, {event.longitude}{' '}
                  <a
                    href={mapUrl(event.latitude, event.longitude)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link link-primary"
                  >
                    Auf Karte ansehen
                  </a>
                </dd>
              </>
            )}
          </dl>

          {event.description ? (
            <p className="whitespace-pre-line">{event.description}</p>
          ) : (
            <p className="text-base-content/70">Keine Beschreibung vorhanden.</p>
          )}
        </div>
      </article>
    </section>
  );
}

export default EventDetails;
