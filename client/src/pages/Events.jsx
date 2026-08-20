import React, { useEffect, useState } from 'react';
import { createEvent, getEvents } from '../services/api';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', date: '', location: '' });
  const [message, setMessage] = useState('');

  const loadEvents = async () => {
    try { const { data } = await getEvents(); setEvents(data); } catch { setMessage('Could not load events right now.'); }
  };
  useEffect(() => { loadEvents(); }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await createEvent(form);
      setForm({ title: '', description: '', date: '', location: '' });
      setMessage('Event shared with your neighbors.');
      loadEvents();
    } catch (error) { setMessage(error.response?.data?.error || 'Could not create event.'); }
  };

  return <div>
    <h1 className="page-title">Community Events</h1>
    <p className="page-intro">Make it easy for neighbors to show up, help out, and spend time together.</p>
    <div className="card">
      <h2 className="card-title">Share an upcoming activity</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group"><input className="input-field" placeholder="Event title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
        <div className="form-row"><input className="input-field" type="datetime-local" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /><input className="input-field" placeholder="Where is it?" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
        <div className="form-group"><textarea className="input-field" rows="2" placeholder="What should neighbors know?" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        <button className="btn-primary">Share Event</button>
      </form>
      {message && <p className="form-message">{message}</p>}
    </div>
    <div className="grid">{events.map((event) => <article className="card community-card" key={event.id}><span className="eyebrow">{new Date(event.date).toLocaleString()}</span><h2 className="card-title">{event.title}</h2><p>{event.description}</p><strong>📍 {event.location}</strong></article>)}</div>
  </div>;
};
export default Events;
