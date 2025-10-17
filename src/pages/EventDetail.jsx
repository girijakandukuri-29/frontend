import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMsg, setActionMsg] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const data = await api.getEvent(id);
        setEvent(data);
      } catch (err) {
        setError(err.message || 'Failed to load event');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  async function handleRegister() {
    setActionMsg('');
    try {
      await api.register(id);
      setActionMsg('Registered! Ticket will be emailed.');
    } catch (err) {
      setActionMsg(err.message || 'Registration failed');
    }
  }

  if (loading) return <div className="page"><p>Loading…</p></div>;
  if (error) return <div className="page"><p className="error">{error}</p></div>;
  if (!event) return <div className="page"><p>Not found.</p></div>;

  return (
    <div className="page">
      <button onClick={() => navigate(-1)}>&larr; Back</button>
      <h2>{event.title}</h2>
      <p><strong>When:</strong> {new Date(event.startAt).toLocaleString()} - {new Date(event.endAt).toLocaleString()}</p>
      <p><strong>Where:</strong> {event.location || 'TBA'}</p>
      <p>{event.description}</p>
      <p><strong>Organizer:</strong> {event.organizer}</p>
      <p><strong>Capacity:</strong> {event.capacity} | <strong>Booked:</strong> {event.seatsBooked}</p>

      {user ? (
        <button onClick={handleRegister}>Register</button>
      ) : (
        <p className="muted">Login to register.</p>
      )}
      {actionMsg && <p className="info">{actionMsg}</p>}
    </div>
  );
}


