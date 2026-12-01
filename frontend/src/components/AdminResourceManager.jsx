import { useState } from 'react';
import { Plus, Pencil, Trash2, Save, X } from 'lucide-react';
import { api } from '../api/client.js';

/**
 * Reusable CRUD panel for portfolio resources (projects, skills, certifications, achievements, education).
 */
export default function AdminResourceManager({
  resource,
  title,
  items,
  fields,
  emptyValues,
  renderMeta,
  onRefresh,
  onNotify,
}) {
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(emptyValues);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyValues);
    setFormOpen(true);
  };

  const openEdit = (item) => {
    const next = { ...emptyValues };
    fields.forEach((f) => {
      if (f.type === 'tags') {
        next[f.name] = Array.isArray(item[f.name]) ? item[f.name].join(', ') : '';
      } else if (f.type === 'checkbox') {
        next[f.name] = Boolean(item[f.name]);
      } else {
        next[f.name] = item[f.name] ?? emptyValues[f.name] ?? '';
      }
    });
    setEditingId(item.id);
    setForm(next);
    setFormOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {};
      fields.forEach((f) => {
        if (f.type === 'tags') {
          payload[f.name] = String(form[f.name] || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
        } else if (f.type === 'number') {
          payload[f.name] = Number(form[f.name] || 0);
        } else if (f.type === 'checkbox') {
          payload[f.name] = Boolean(form[f.name]);
        } else {
          payload[f.name] = form[f.name];
        }
      });

      if (editingId) {
        await api.updateResource(resource, editingId, payload);
        onNotify('success', `${title} updated successfully.`);
      } else {
        await api.createResource(resource, payload);
        onNotify('success', `${title} created successfully.`);
      }
      setFormOpen(false);
      await onRefresh();
    } catch (err) {
      onNotify('error', err.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await api.deleteResource(resource, id);
      onNotify('success', `${title} deleted.`);
      await onRefresh();
    } catch (err) {
      onNotify('error', err.message || 'Delete failed.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-xl font-bold text-white">Manage {title}</h2>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
        >
          <Plus className="h-4 w-4" />
          Add New
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="glass-card space-y-4 rounded-2xl border border-blue-500/30 p-6"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-semibold text-white">
              {editingId ? `Edit ${title}` : `New ${title}`}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name} className={field.fullWidth ? 'sm:col-span-2' : ''}>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  {field.label}
                </label>

                {field.type === 'textarea' ? (
                  <textarea
                    rows={3}
                    required={field.required}
                    value={form[field.name] ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, [field.name]: e.target.value }))}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                ) : field.type === 'select' ? (
                  <select
                    value={form[field.name] ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, [field.name]: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  >
                    {field.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'checkbox' ? (
                  <label className="inline-flex items-center gap-2 text-sm text-slate-300">
                    <input
                      type="checkbox"
                      checked={Boolean(form[field.name])}
                      onChange={(e) => setForm((p) => ({ ...p, [field.name]: e.target.checked }))}
                      className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-blue-600"
                    />
                    {field.checkboxLabel || 'Enabled'}
                  </label>
                ) : (
                  <input
                    type={field.type === 'number' ? 'number' : 'text'}
                    min={field.min}
                    max={field.max}
                    required={field.required}
                    value={form[field.name] ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, [field.name]: e.target.value }))}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 text-center text-sm text-slate-500">
            No items found. Click &quot;Add New&quot; to create one.
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-xl p-4"
            >
              <div className="min-w-0 flex-1">{renderMeta(item)}</div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="rounded-lg border border-slate-700 bg-slate-900/80 p-2 text-slate-300 transition hover:border-blue-500/50 hover:text-white"
                  aria-label="Edit"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="rounded-lg border border-slate-700 bg-slate-900/80 p-2 text-slate-300 transition hover:border-rose-500/50 hover:text-rose-400"
                  aria-label="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
