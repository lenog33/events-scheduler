import { useState } from 'react';
import { Link, useNavigate } from 'react-router';

import { signUp } from '../api/auth.js';

const MIN_PASSWORD_LENGTH = 8;
// Bewusst einfach gehalten: etwas@etwas.etwas ohne Leerzeichen
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Prüft die Formularwerte und gibt ein Objekt mit Fehlermeldungen zurück.
 * Ein leeres Objekt bedeutet: alles gültig.
 */
function validate({ email, password, passwordRepeat }) {
  const errors = {};

  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Bitte eine gültige E-Mail-Adresse eingeben.';
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Das Passwort muss mindestens ${MIN_PASSWORD_LENGTH} Zeichen lang sein.`;
  }

  if (passwordRepeat !== password) {
    errors.passwordRepeat = 'Die Passwörter stimmen nicht überein.';
  }

  return errors;
}

function SignUp() {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    email: '',
    password: '',
    passwordRepeat: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    // Fehler des Feldes ausblenden, sobald der User weitertippt
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return; // Doppelklick-Schutz

    setSubmitError('');

    const errors = validate(values);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return; // kein Request bei ungültigen Daten

    setLoading(true);
    try {
      await signUp({ email: values.email.trim(), password: values.password });
      navigate('/signin', { state: { registered: true } });
} catch (err) {
      if (err.status === 409) {
        setSubmitError('E-Mail existiert bereits.');
      } else if (err.status === 0) {
        // Server nicht erreichbar: apiFetch liefert dafür schon einen Text
        setSubmitError(err.message);
      } else {
        setSubmitError(
          'Registrierung fehlgeschlagen. Bitte versuche es später erneut.',
        );
      }
      setLoading(false);
    }
    // Bei Erfolg setzen wir loading nicht zurück: Die Seite wird ohnehin verlassen.
  }

  return (
    <section className="mx-auto w-full max-w-md">
      <h1 className="text-3xl font-bold">Registrieren</h1>

      {submitError && (
        <div role="alert" className="alert alert-error mt-4">
          <span>{submitError}</span>
        </div>
      )}

      {/* noValidate: Wir nutzen unsere eigene Validierung statt der Browser-Bubbles */}
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1 block font-medium">
            E-Mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            disabled={loading}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'email-error' : undefined}
            className={`input w-full ${fieldErrors.email ? 'input-error' : ''}`}
          />
          {fieldErrors.email && (
            <p id="email-error" className="mt-1 text-sm text-error">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block font-medium">
            Passwort
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={values.password}
            onChange={handleChange}
            disabled={loading}
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby={
              fieldErrors.password ? 'password-error' : undefined
            }
            className={`input w-full ${fieldErrors.password ? 'input-error' : ''}`}
          />
          {fieldErrors.password && (
            <p id="password-error" className="mt-1 text-sm text-error">
              {fieldErrors.password}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="passwordRepeat" className="mb-1 block font-medium">
            Passwort wiederholen
          </label>
          <input
            id="passwordRepeat"
            name="passwordRepeat"
            type="password"
            autoComplete="new-password"
            value={values.passwordRepeat}
            onChange={handleChange}
            disabled={loading}
            aria-invalid={Boolean(fieldErrors.passwordRepeat)}
            aria-describedby={
              fieldErrors.passwordRepeat ? 'passwordRepeat-error' : undefined
            }
            className={`input w-full ${fieldErrors.passwordRepeat ? 'input-error' : ''}`}
          />
          {fieldErrors.passwordRepeat && (
            <p id="passwordRepeat-error" className="mt-1 text-sm text-error">
              {fieldErrors.passwordRepeat}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={loading}
        >
          {loading && <span className="loading loading-spinner loading-sm" />}
          {loading ? 'Wird registriert …' : 'Registrieren'}
        </button>
      </form>

      <p className="mt-4 text-center text-sm">
        Schon registriert?{' '}
        <Link to="/signin" className="link link-primary">
          Zur Anmeldung
        </Link>
      </p>
    </section>
  );
}

export default SignUp;