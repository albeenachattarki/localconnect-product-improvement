import React, { useEffect, useState } from 'react';
import { createRecommendation, getRecommendations } from '../services/api';

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [form, setForm] = useState({ name: '', category: '', description: '' });
  const [message, setMessage] = useState('');

  const loadRecommendations = async () => {
    try { const { data } = await getRecommendations(); setRecommendations(data); } catch { setMessage('Could not load recommendations right now.'); }
  };
  useEffect(() => { loadRecommendations(); }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await createRecommendation(form);
      setForm({ name: '', category: '', description: '' });
      setMessage('Recommendation added for your neighbors.');
      loadRecommendations();
    } catch (error) { setMessage(error.response?.data?.error || 'Could not add recommendation.'); }
  };

  return <div>
    <h1 className="page-title">Local Recommendations</h1>
    <p className="page-intro">Share the people and places you trust so neighbors can spend less time searching.</p>
    <div className="card">
      <h2 className="card-title">Recommend a local service</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row"><input className="input-field" placeholder="Name or business" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /><input className="input-field" placeholder="Category (e.g. plumber)" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></div>
        <div className="form-group"><textarea className="input-field" rows="2" placeholder="Why do you recommend them?" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        <button className="btn-primary">Share Recommendation</button>
      </form>
      {message && <p className="form-message">{message}</p>}
    </div>
    <div className="grid">{recommendations.map((recommendation) => <article className="card community-card" key={recommendation.id}><span className="eyebrow">{recommendation.category}</span><h2 className="card-title">{recommendation.name}</h2><p>{recommendation.description}</p></article>)}</div>
  </div>;
};
export default Recommendations;
