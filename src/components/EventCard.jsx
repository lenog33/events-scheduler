import { Link } from 'react-router';
import { formatDate } from '../utils/date.js';

// Zeigt ein Event als klickbare Karte. Ein Klick öffnet die Detailseite /events/:id (FR012).
// h-full: Im Grid füllt die Karte die ganze Höhe ihrer Zelle, so sind alle Karten einer Reihe gleich hoch.
function EventCard({ event }) {
  return (
    <Link
      to={`/events/${event.id}`}
      className="card h-full bg-base-100 border border-base-300 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {/* DaisyUI gibt jedem <p> in .card-body flex-grow: 1. Ist die Karte durch h-full gestreckt,
          würden die Absätze den freien Platz aufteilen und line-clamp eine angeschnittene 4. Zeile zeigen.
          grow-0 verhindert das, der freie Platz bleibt unten in der Karte. */}
      <article className="card-body">
        <h2 className="card-title">{event.title}</h2>

        <p className="grow-0 text-sm text-base-content/70">
          <time dateTime={event.date}>{formatDate(event.date)}</time> · {event.location}
        </p>

        {/* Beschreibung ist bei der API optional. line-clamp-3 kürzt nach 3 Zeilen mit "…" */}
        {event.description && <p className="grow-0 line-clamp-3">{event.description}</p>}
      </article>
    </Link>
  );
}

export default EventCard;
