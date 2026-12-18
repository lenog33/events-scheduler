import { useLocation } from 'react-router';

function SignIn() {
  // Kommt vom Redirect aus SignUp: navigate('/signin', { state: { registered: true } })
  const { state } = useLocation();

  return (
    <section>
      <h1 className="text-3xl font-bold">Anmelden</h1>

      {state?.registered && (
        <div role="status" className="alert alert-success mt-4">
          <span>Registrierung erfolgreich! Du kannst dich jetzt anmelden.</span>
        </div>
      )}

      <p className="mt-2 text-base-content/70">
        Platzhalter: Hier kommt das Login-Formular hin (Issue #17).
      </p>
    </section>
  );
}

export default SignIn;