import { useEffect, useState } from 'react';
import { api, STATUSES } from './api.js';
import ApplicationForm from './ApplicationForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('All');
  const [companySearch, setCompanySearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ company: '', role: '', deadline: '', notes: '' });
  const [savingEdit, setSavingEdit] = useState(false);

  // Runs an API call and shows any error; returns true on success
  async function run(action) {
    try { setError(''); await action(); return true; }
    catch (err) { setError(err.message); return false; }
  }

  useEffect(() => {
    run(async () => setItems(await api())).finally(() => setLoading(false));
  }, []);

  const add = (data) => run(async () => {
    const created = await api('', 'POST', data);
    setItems((list) => [created, ...list]);
  });
  const update = (id, status) => run(async () => {
    const saved = await api(`/${id}`, 'PATCH', { status });
    setItems((list) => list.map((i) => (i._id === id ? saved : i)));
  });
  const startEdit = (application) => {
    setEditingId(application._id);
    setEditForm({
      company: application.company,
      role: application.role,
      deadline: application.deadline ? application.deadline.slice(0, 10) : '',
      notes: application.notes || '',
    });
  };
  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ company: '', role: '', deadline: '', notes: '' });
    setSavingEdit(false);
  };
  const saveEdit = async (event) => {
    event.preventDefault();
    setSavingEdit(true);
    const saved = await run(async () => {
      const updated = await api(`/${editingId}`, 'PATCH', {
        ...editForm,
        deadline: editForm.deadline || null,
      });
      setItems((list) => list.map((i) => (i._id === editingId ? updated : i)));
      cancelEdit();
    });
    if (!saved) setSavingEdit(false);
  };
  const bindEdit = (name) => ({
    value: editForm[name],
    onChange: (event) => setEditForm((form) => ({ ...form, [name]: event.target.value })),
  });
  const remove = (id) => window.confirm('Delete this application?') && run(async () => {
    await api(`/${id}`, 'DELETE');
    setItems((list) => list.filter((i) => i._id !== id));
  });

  const normalizedSearch = companySearch.trim().toLowerCase();
  const shown = items.filter((i) =>
    (filter === 'All' || i.status === filter)
    && (!normalizedSearch || i.company?.toLowerCase().includes(normalizedSearch))
  );

  return (
    <main>
      <h1>Internship Tracker</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <ApplicationForm onAdd={add} />
      <label>
        Search by company
        <input
          type="search"
          aria-label="Search by company"
          placeholder="Search company"
          value={companySearch}
          onChange={(event) => setCompanySearch(event.target.value)}
        />
      </label>
      <nav>
        {['All', ...STATUSES].map((s) => (
          <button key={s} aria-pressed={filter === s} onClick={() => setFilter(s)}>
            {s} ({s === 'All' ? items.length : items.filter((i) => i.status === s).length})
          </button>
        ))}
      </nav>
      {loading ? <p>Loading…</p> : !shown.length && <p>No applications here. Add one above.</p>}
      <ul>
        {shown.map((i) => (
          <li key={i._id}>
            {editingId === i._id ? (
              <form className="edit-form" onSubmit={saveEdit}>
                <label>Company<input required maxLength={80} {...bindEdit('company')} /></label>
                <label>Role<input required maxLength={80} {...bindEdit('role')} /></label>
                <label>Deadline<input type="date" {...bindEdit('deadline')} /></label>
                <label>Notes<textarea maxLength={500} {...bindEdit('notes')} /></label>
                <div className="edit-actions">
                  <button type="submit" disabled={savingEdit}>{savingEdit ? 'Saving…' : 'Save'}</button>
                  <button type="button" onClick={cancelEdit} disabled={savingEdit}>Cancel</button>
                </div>
              </form>
            ) : (
              <>
                <div>
                  <strong>{i.role}</strong> at {i.company}
                  {i.deadline && <small>Deadline: {new Date(i.deadline).toLocaleDateString('en-IN', { timeZone: 'UTC' })}</small>}
                  {i.notes && <small>{i.notes}</small>}
                </div>
                <select aria-label={`Status for ${i.company}`} value={i.status} onChange={(e) => update(i._id, e.target.value)}>
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
                <button onClick={() => startEdit(i)}>Edit</button>
                <button onClick={() => remove(i._id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}