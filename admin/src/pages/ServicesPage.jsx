import { useEffect, useRef, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout.jsx';
import { apiRequest, apiUpload } from '../api.js';

const emptyForm = { title: '', description: '' };

// Load and manage the service cards shown on the public website.
export default function ServicesPage({ onLogout }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const formRef = useRef(null);
  const titleInputRef = useRef(null);

  async function loadServices() {
    const result = await apiRequest('/api/services');
    setServices(result.services || []);
  }

  useEffect(() => {
    loadServices()
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  // Release temporary preview URLs when a new image is chosen or the form closes.
  useEffect(() => {
    if (!file) return undefined;
    const imagePreview = URL.createObjectURL(file);
    setPreview(imagePreview);
    return () => URL.revokeObjectURL(imagePreview);
  }, [file]);

  // Bring the editor into view when Add or Edit opens it.
  useEffect(() => {
    if (!formOpen) return;
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    titleInputRef.current?.focus({ preventScroll: true });
  }, [formOpen, editing]);

  function openAddForm() {
    setEditing(null);
    setForm(emptyForm);
    setFile(null);
    setPreview('');
    setFormOpen(true);
    setMessage('');
    setError('');
  }

  function openEditForm(service) {
    setEditing(service);
    setForm({ title: service.title, description: service.description });
    setFile(null);
    setPreview(service.imageUrl);
    setFormOpen(true);
    setMessage('');
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    try {
      let imageUrl = editing?.imageUrl || '';
      if (file) {
        const imageData = new FormData();
        imageData.append('image', file);
        const uploaded = await apiUpload('/api/admin/upload', imageData);
        imageUrl = uploaded.url;
      }
      if (!imageUrl) throw new Error('Choose an image to upload.');

      const payload = {
        title: form.title,
        description: form.description,
        imageUrl,
        order: editing?.order ?? (services.length ? Math.max(...services.map((service) => service.order || 0)) + 1 : 0),
      };
      if (editing) {
        await apiRequest(`/api/admin/services/${encodeURIComponent(editing._id)}`, { method: 'PUT', body: JSON.stringify(payload) });
        setMessage('Service updated successfully.');
      } else {
        await apiRequest('/api/admin/services', { method: 'POST', body: JSON.stringify(payload) });
        setMessage('Service added successfully.');
      }
      setFormOpen(false);
      setFile(null);
      await loadServices();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(service) {
    if (!window.confirm(`Delete “${service.title}”? This cannot be undone.`)) return;
    setDeletingId(service._id);
    setError('');
    setMessage('');
    try {
      await apiRequest(`/api/admin/services/${encodeURIComponent(service._id)}`, { method: 'DELETE' });
      setMessage('Service deleted successfully.');
      await loadServices();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setDeletingId('');
    }
  }

  return (
    <DashboardLayout onLogout={onLogout}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-green">Website content</p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Services</h1>
          <p className="mt-2 text-sm text-muted">Add and update the services visitors can explore.</p>
        </div>
        <button type="button" onClick={openAddForm} className="rounded-full bg-green px-5 py-3 text-sm font-bold text-white transition hover:bg-green-dark">Add service</button>
      </div>

      {message && <p role="status" className="mb-5 rounded-xl bg-lime/40 px-4 py-3 text-sm font-semibold text-green">{message}</p>}
      {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {formOpen && (
        <form ref={formRef} onSubmit={handleSubmit} className="mb-8 scroll-mt-24 rounded-2xl border border-line bg-white p-5 shadow-[0_12px_40px_rgba(32,41,35,0.04)] sm:p-7">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-ink">{editing ? 'Edit service' : 'Add service'}</h2>
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:bg-paper">Cancel</button>
          </div>
          <div className="grid gap-5 md:grid-cols-[1fr_0.8fr]">
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-ink">Title
                <input ref={titleInputRef} required minLength="2" maxLength="120" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className="mt-2 w-full rounded-xl border border-line px-4 py-3 font-normal outline-none focus:border-green" />
              </label>
              <label className="block text-sm font-semibold text-ink">Description
                <textarea required minLength="10" maxLength="2000" rows="5" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="mt-2 w-full resize-y rounded-xl border border-line px-4 py-3 font-normal outline-none focus:border-green" />
              </label>
              <label className="block text-sm font-semibold text-ink">Image
                <input required={!editing} type="file" accept="image/*" onChange={(event) => setFile(event.target.files?.[0] || null)} className="mt-2 block w-full rounded-xl border border-line px-3 py-3 text-sm font-normal file:mr-3 file:rounded-lg file:border-0 file:bg-lime/50 file:px-3 file:py-2 file:font-semibold file:text-green" />
                <span className="mt-1 block text-xs font-normal text-muted">Choose an image file up to 10 MB. {editing && 'Leave empty to keep the current image.'}</span>
              </label>
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-ink">Image preview</p>
              {preview ? <img src={preview} alt="Service preview" className="aspect-[4/3] w-full rounded-xl border border-line object-cover" /> : <div className="grid aspect-[4/3] place-items-center rounded-xl border border-dashed border-line bg-paper text-sm text-muted">Choose an image to preview it</div>}
            </div>
          </div>
          <button disabled={saving} type="submit" className="mt-6 w-full rounded-full bg-green px-5 py-3 text-sm font-bold text-white transition hover:bg-green-dark disabled:cursor-wait disabled:opacity-60 sm:w-auto">{saving ? 'Saving…' : editing ? 'Save changes' : 'Create service'}</button>
        </form>
      )}

      {loading && <p className="py-12 text-center text-sm text-muted">Loading services…</p>}
      {!loading && !error && services.length === 0 && <div className="rounded-2xl border border-line bg-white px-5 py-12 text-center text-sm text-muted">No services yet. Add one to get started.</div>}
      {!loading && services.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article key={service._id} className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_40px_rgba(32,41,35,0.04)]">
              <img src={service.imageUrl} alt={service.title} className="aspect-[4/3] w-full bg-paper object-cover" />
              <div className="p-5">
                <h2 className="font-display text-lg font-bold text-ink">{service.title}</h2>
                <p className="mt-2 line-clamp-4 whitespace-pre-wrap text-sm leading-6 text-muted">{service.description}</p>
                <div className="mt-5 flex gap-3">
                  <button type="button" onClick={() => openEditForm(service)} className="flex-1 rounded-full border border-line px-4 py-2.5 text-sm font-bold text-green transition hover:border-green hover:bg-paper">Edit</button>
                  <button type="button" disabled={deletingId === service._id} onClick={() => handleDelete(service)} className="flex-1 rounded-full border border-red-200 px-4 py-2.5 text-sm font-bold text-red-700 transition hover:bg-red-50 disabled:opacity-60">{deletingId === service._id ? 'Deleting…' : 'Delete'}</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
