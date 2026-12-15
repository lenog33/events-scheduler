import { useParams } from 'react-router';

function EventDetails() {
  const { id } = useParams();

  return (
    <section>
      <h1 className="text-3xl font-bold">Event-Details</h1>
      <p className="mt-2 text-base-content/70">
        Platzhalter für Event mit der ID <strong>{id}</strong> (Issue #10).
      </p>
    </section>
  );
}

export default EventDetails;
