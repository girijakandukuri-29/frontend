import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';

export default function EventsList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const data = await api.listEvents();
        setEvents(data);
      } catch (err) {
        setError(err.message || 'Failed to load events');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="page"><p>Loading events…</p></div>;
  if (error) return <div className="page"><p className="error">{error}</p></div>;

  return (
    <div className="page">
      <h2>Upcoming Events</h2>
      <div className="cards">
        {events.map(ev => (
          <Link to={`/events/${ev._id}`} key={ev._id} className="card">
            <h3>{ev.title}</h3>
            <p>{ev.location || 'TBA'}</p>
            <p>{new Date(ev.startAt).toLocaleString()}</p>
          </Link>
        ))}
        {events.length === 0 && <p>No events yet.</p>}
      </div>
    </div>
  );
}


