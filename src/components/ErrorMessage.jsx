// Zeigt eine Fehlermeldung an. Ohne message wird nichts angezeigt.
// Optional: onRetry zeigt einen Button "Erneut versuchen".
function ErrorMessage({ message, onRetry }) {
  if (!message) return null;

  return (
    <div role="alert" className="alert alert-error">
      <span>{message}</span>
      {onRetry && (
        <button type="button" className="btn btn-sm" onClick={onRetry}>
          Erneut versuchen
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
