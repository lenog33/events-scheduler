// Zentrale Stelle für alle Anfragen an die Events-API.
// Alle anderen API-Dateien (events.js, auth.js) benutzen apiFetch.

// Adresse der API aus .env, sonst der lokale Standard.
// "||" statt "??", damit auch ein leerer Eintrag (VITE_API_URL=) auf den Standard fällt.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Unter diesem Schlüssel liegt der Login-Token in localStorage.
// Der AuthContext (Issue #14) speichert den Token unter demselben Schlüssel.
export const TOKEN_KEY = 'token';

/**
 * Schickt eine Anfrage an die Events-API und gibt die Antwort als JS-Objekt zurück.
 *
 * @param {string} path    Pfad ab /api, z.B. '/events' oder '/events/42'
 * @param {object} options wie bei fetch (method, headers, ...);
 *                         body als normales Objekt, wird automatisch zu JSON
 * @returns {Promise<any>} die Daten der Antwort (null, wenn die Antwort leer ist)
 * @throws  {Error}        mit .status (HTTP-Status, 0 = Server nicht erreichbar)
 */
export async function apiFetch(path, options = {}) {
  const { body, headers, ...rest } = options;

  const requestHeaders = {
    'Content-Type': 'application/json',
    ...headers,
  };

  // Token mitschicken, wenn jemand eingeloggt ist (FR018).
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    requestHeaders.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...rest,
      headers: requestHeaders,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    // fetch wirft nur, wenn gar keine Antwort ankommt: Server aus, kein Netz, CORS-Fehler.
    const error = new Error('Server nicht erreichbar. Läuft die Events-API?');
    error.status = 0;
    throw error;
  }

  // 204 No Content (z.B. nach DELETE) hat keinen Body.
  // .catch(() => null) fängt Antworten ab, die kein gültiges JSON sind.
  const data = res.status === 204 ? null : await res.json().catch(() => null);

  // fetch wirft bei 4xx/5xx KEINEN Fehler. Das müssen wir selbst prüfen (FR019).
  if (!res.ok) {
    const error = new Error(data?.error || `Anfrage fehlgeschlagen (Status ${res.status})`);
    error.status = res.status;
    throw error;
  }

  return data;
}
