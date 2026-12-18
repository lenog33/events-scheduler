// Alle Anfragen rund um Registrierung und Login. Die Seiten (SignUp, SignIn)
// und der AuthContext rufen nur diese Funktionen auf und kennen keine URLs.
import { apiFetch } from './client.js';

/**
 * Registriert einen neuen User.
 * Die API speichert nur email und password (mind. 8 Zeichen), name wird ignoriert.
 * Deshalb schicken wir auch nur diese beiden Felder.
 * @param {{email: string, password: string}} credentials
 * @returns {Promise<object>} der angelegte User
 * @throws {Error} mit status 409, wenn die E-Mail schon existiert
 */
export function signUp({ email, password }) {
  return apiFetch('/users', { method: 'POST', body: { email, password } });
}

/**
 * Meldet einen User an.
 * @param {{email: string, password: string}} credentials
 * @returns {Promise<{user: object, token: string}>}
 * @throws {Error} mit status 403 bei falschen Login-Daten
 */
export async function signIn({ email, password }) {
  const data = await apiFetch('/auth/login', {
    method: 'POST',
    body: { email, password },
  });

  // Wir geben bewusst nur user und token zurück, wie im Issue verlangt.
  return { user: data.user, token: data.token };
}

/**
 * Lädt das Profil des eingeloggten Users.
 * Braucht keinen extra Parameter: apiFetch hängt den Token aus localStorage an (FR018).
 * @returns {Promise<object>} das Profil
 * @throws {Error} mit status 401 oder 403, wenn der Token fehlt oder ungültig ist
 */
export function getProfile() {
  return apiFetch('/auth/profile');
}