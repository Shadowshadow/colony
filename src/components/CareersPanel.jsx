import React, { useState } from 'react';
import './CareersPanel.css';

const SERVICES = [
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'electric', label: 'Electric' },
  { value: 'cleaning', label: 'Cleaning' },
];

export default function CareersPanel() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'plumbing',
    message: '',
  });
  const [status, setStatus] = useState({ loading: false, success: null, error: null });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ loading: true, success: null, error: null });

    try {
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload?.error || 'Submission failed');
      setStatus({ loading: false, success: 'Application submitted. We will contact you shortly.', error: null });
      setForm({ name: '', email: '', phone: '', service: 'plumbing', message: '' });
    } catch (err) {
      setStatus({ loading: false, success: null, error: err.message || 'Something went wrong' });
    }
  }

  return (
    <section className="careers-panel" aria-labelledby="careers-heading">
      <h2 id="careers-heading">Careers & Service Applications</h2>
      <p className="careers-sub">Apply to provide plumbing, electric or cleaning services.</p>

      <form className="careers-form" onSubmit={handleSubmit}>
        <label>
          Full name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>

        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>

        <label>
          Phone
          <input name="phone" value={form.phone} onChange={handleChange} />
        </label>

        <label>
          Service
          <select name="service" value={form.service} onChange={handleChange}>
            {SERVICES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>

        <label>
          Message / Experience
          <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Tell us about your experience and availability" />
        </label>

        <div className="careers-actions">
          <button type="submit" disabled={status.loading}>
            {status.loading ? 'Submitting…' : 'Apply'}
          </button>
        </div>

        {status.success && <p className="careers-success" role="status">{status.success}</p>}
        {status.error && <p className="careers-error" role="alert">{status.error}</p>}
      </form>
    </section>
  );
}