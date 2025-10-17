import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function AdminCreateEvent() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    startAt: '',
    endAt: '',
    capacity: '',
    organizer: 'College Club'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function updateField(key, value) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        ...form,
        capacity: Number(form.capacity),
        // Convert local datetime-local input to ISO
        startAt: form.startAt ? new Date(form.startAt).toISOString() : '',
        endAt: form.endAt ? new Date(form.endAt).toISOString() : ''
      };
      const created = await api.createEvent(payload);
      navigate(`/events/${created._id}`);
    } catch (err) {
      setError(err.message || 'Create failed');
    } finally {
      setLoading(false);
    }
  }

  if (!user || user.role !== 'admin') {
    return <div className="page"><p className="error">Forbidden. Admins only.</p></div>;
  }

  return (
    <div className="page">
      <h2>Create Event</h2>
      <form onSubmit={onSubmit} className="form grid">
        <label>Title<input value={form.title} onChange={e => updateField('title', e.target.value)} required /></label>
        <label>Description<textarea value={form.description} onChange={e => updateField('description', e.target.value)} /></label>
        <label>Location<input value={form.location} onChange={e => updateField('location', e.target.value)} /></label>
        <label>Start<input type="datetime-local" value={form.startAt} onChange={e => updateField('startAt', e.target.value)} required /></label>
        <label>End<input type="datetime-local" value={form.endAt} onChange={e => updateField('endAt', e.target.value)} required /></label>
        <label>Capacity<input type="number" min="1" value={form.capacity} onChange={e => updateField('capacity', e.target.value)} required /></label>
        <label>Organizer<input value={form.organizer} onChange={e => updateField('organizer', e.target.value)} /></label>
        {error && <div className="error" style={{ gridColumn: '1 / -1' }}>{error}</div>}
        <div style={{ gridColumn: '1 / -1' }}>
          <button disabled={loading}>{loading ? 'Creating…' : 'Create Event'}</button>
        </div>
      </form>
    </div>
  );
}


