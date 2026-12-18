// Hilfsfunktionen für Datumsangaben. Wird von EventCard und später von EventDetails (#10) genutzt.

/**
 * Macht aus einem ISO-Datum der API ein lesbares deutsches Datum mit Uhrzeit.
 * Die API speichert UTC, toLocaleString rechnet in die Zeitzone des Browsers um.
 * @param {string} isoString z.B. "2026-12-12T15:14:45.257Z"
 * @returns {string} z.B. "12.12.2026, 16:14"
 */
export function formatDate(isoString) {
  return new Date(isoString).toLocaleString('de-DE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}
