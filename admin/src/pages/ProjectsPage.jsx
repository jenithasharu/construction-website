import { useEffect, useRef, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout.jsx';
import { apiRequest, apiUpload } from '../api.js';

const emptyForm = { title: '', category: 'Residential', location: '', description: '' };

// Load and manage the projects shown on the public website.
export default function ProjectsPage({ onLogout }) {
  const [projects, setProjects] = useState([]);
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

  async function loadProjects() {
    const result = await apiRequest('/api/projects');
    setProjects(result.projects || []);
  }

  useEffect(() => {
    loadProjects()
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  // Show a preview for the selected image and release it when replaced.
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

  function openEditForm(project) {
    setEditing(project);
    setForm({
      title: project.title,
      category: project.category,
      location: project.location,
      description: project.description,
    });
    setFile(null);
    setPreview(project.imageUrl);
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
        ...form,
        imageUrl,
        order: editing?.order ?? (projects.length ? Math.max(...projects.map((project) => project.order || 0)) + 1 : 0),
      };
      if (editing) {
        await apiRequest(`/api/admin/projects/${encodeURIComponent(editing._id)}`, { method: 'PUT', body: JSON.stringify(payload) });
        setMessage('Project updated successfully.');
      } else {
        await apiRequest('/api/admin/projects', { method: 'POST', body: JSON.stringify(payload) });
        setMessage('Project added successfully.');
      }
      setFormOpen(false);
      setFile(null);
      await loadProjects();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(project) {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
    setDeletingId(project._id);
    setError('');
    setMessage('');
    try {
      await apiRequest(`/api/admin/projects/${encodeURIComponent(project._id)}`, { method: 'DELETE' });
      setMessage('Project deleted successfully.');
      await loadProjects();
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
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Projects</h1>
          <p className="mt-2 text-sm text-muted">Add and update the work visitors can explore.</p>
        </div>
        <button type="button" onClick={openAddForm} className="rounded-full bg-green px-5 py-3 text-sm font-bold text-white transition hover:bg-green-dark">Add project</button>
      </div>

      {message && <p role="status" className="mb-5 rounded-xl bg-lime/40 px-4 py-3 text-sm font-semibold text-green">{message}</p>}
      {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {formOpen && (
        <form ref={formRef} onSubmit={handleSubmit} className="mb-8 scroll-mt-24 rounded-2xl border border-line bg-white p-5 shadow-[0_12px_40px_rgba(32,41,35,0.04)] sm:p-7">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-ink">{editing ? 'Edit project' : 'Add project'}</h2>
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:bg-paper">Cancel</button>
          </div>
          <div className="grid gap-5 md:grid-cols-[1fr_0.8fr]">
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-ink">Title
                <input ref={titleInputRef} required minLength="2" maxLength="120" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className="mt-2 w-full rounded-xl border border-line px-4 py-3 font-normal outline-none focus:border-green" />
              </label>
              <label className="block text-sm font-semibold text-ink">Category
                <select required value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 font-normal outline-none focus:border-green">
                  <option value="Residential">Residential</option>
                  <option value="Luxury Villa">Luxury Villa</option>
                </select>
              </label>
              <label className="block text-sm font-semibold text-ink">Location
                <input required minLength="2" maxLength="160" value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} className="mt-2 w-full rounded-xl border border-line px-4 py-3 font-normal outline-none focus:border-green" />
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
              {preview ? <img src={preview} alt="Project preview" className="aspect-[4/3] w-full rounded-xl border border-line object-cover" /> : <div className="grid aspect-[4/3] place-items-center rounded-xl border border-dashed border-line bg-paper text-sm text-muted">Choose an image to preview it</div>}
            </div>
          </div>
          <button disabled={saving} type="submit" className="mt-6 w-full rounded-full bg-green px-5 py-3 text-sm font-bold text-white transition hover:bg-green-dark disabled:cursor-wait disabled:opacity-60 sm:w-auto">{saving ? 'Saving...' : editing ? 'Save changes' : 'Create project'}</button>
        </form>
      )}

      {loading && <p className="py-12 text-center text-sm text-muted">Loading projects...</p>}
      {!loading && !error && projects.length === 0 && <div className="rounded-2xl border border-line bg-white px-5 py-12 text-center text-sm text-muted">No projects yet. Add one to get started.</div>}
      {!loading && projects.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article key={project._id} className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_40px_rgba(32,41,35,0.04)]">
              <img src={project.imageUrl} alt={project.title} className="aspect-[4/3] w-full bg-paper object-cover" />
              <div className="p-5">
                <span className="inline-block rounded-full bg-lime/50 px-3 py-1 text-xs font-bold text-green">{project.category}</span>
                <h2 className="mt-3 font-display text-lg font-bold text-ink">{project.title}</h2>
                <p className="mt-1 text-sm text-muted">{project.location}</p>
                <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm leading-6 text-muted">{project.description}</p>
                <div className="mt-5 flex gap-3">
                  <button type="button" onClick={() => openEditForm(project)} className="flex-1 rounded-full border border-line px-4 py-2.5 text-sm font-bold text-green transition hover:border-green hover:bg-paper">Edit</button>
                  <button type="button" disabled={deletingId === project._id} onClick={() => handleDelete(project)} className="flex-1 rounded-full border border-red-200 px-4 py-2.5 text-sm font-bold text-red-700 transition hover:bg-red-50 disabled:opacity-60">{deletingId === project._id ? 'Deleting...' : 'Delete'}</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
