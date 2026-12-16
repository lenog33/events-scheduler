// Alle Anfragen rund um Events. Die Seiten (Home, EventDetails, CreateEvent)
// rufen nur diese Funktionen auf und kennen keine URLs.
import { apiFetch } from './client.js';

// Die API liefert Events seitenweise (Standard: 10 pro Seite).
// Mit einem hohen Limit kommen alle Events in einer Antwort (FR011).
const ALL_EVENTS_LIMIT = 1000;

/**
 * Lädt alle Events (unsortiert, die API sortiert nach createdAt).
 * @returns {Promise<object[]>} Liste der Events
 */
export async function getEvents() {
  const data = await apiFetch(`/events?limit=${ALL_EVENTS_LIMIT}`);
  return data.results;
}

/**
 * Lädt ein einzelnes Event.
 * @param {string|number} id ID aus der URL, z.B. useParams().id
 * @returns {Promise<object>} das Event
 * @throws {Error} mit status 404, wenn es das Event nicht gibt
 */
export async function getEventById(id) {
  const event = await apiFetch(`/events/${encodeURIComponent(id)}`);

  // Die API antwortet bei unbekannter ID mit 200 und null statt mit 404.
  // Wir machen daraus einen echten Fehler, damit die Seite ihn wie jeden anderen behandelt.
  if (!event) {
    const error = new Error('Event nicht gefunden.');
    error.status = 404;
    throw error;
  }

  return event;
}

/**
 * Legt ein neues Event an. Braucht einen Login-Token (apiFetch hängt ihn an).
 * organizerId muss nicht mitgeschickt werden: Die API setzt sie selbst aus dem Token.
 * @param {{title: string, date: string, location: string, description?: string,
 *          latitude?: number, longitude?: number}} event
 * @returns {Promise<object>} das gespeicherte Event inklusive id
 */
export function createEvent(event) {
  return apiFetch('/events', { method: 'POST', body: event });
}
