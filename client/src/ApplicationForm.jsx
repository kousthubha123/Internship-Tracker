import { useState } from 'react';

const EMPTY = { company: '', role: '', deadline: '', notes: '' };

export default function ApplicationForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const bind = (name) => ({ value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    if (await onAdd({ ...form, deadline: form.deadline || null })) setForm(EMPTY);
    setSaving(false);
  }

  return (
    <form onSubmit={submit}>
      <label>Company<input required maxLength={80} {...bind('company')} /></label>
      <label>Role<input required maxLength={80} {...bind('role')} /></label>
      <label>Deadline<input type="date" {...bind('deadline')} /></label>
      <label>Notes<textarea maxLength={500} {...bind('notes')} /></label>
      <button disabled={saving}>{saving ? 'Adding…' : 'Add application'}</button>
    </form>
  );
}