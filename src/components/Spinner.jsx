// Ladeanzeige, solange Daten von der API kommen.
// label wird nur für Screenreader vorgelesen.
function Spinner({ label = 'Lädt …' }) {
  return (
    <div role="status" className="flex justify-center py-8">
      <span className="loading loading-spinner loading-lg text-primary" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </div>
  );
}

export default Spinner;
