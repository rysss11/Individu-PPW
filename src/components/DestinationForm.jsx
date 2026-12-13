import { useEffect, useState } from 'react';

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1000&q=80';
const AI_ENDPOINT = 'http://localhost:3001/ai/draft-destination';
const APP_API_TOKEN =
  import.meta.env.VITE_APP_API_TOKEN || 'jelajah-local-token';

export default function DestinationForm({
  onAddDestination,
  editingDestination,
  onUpdateDestination,
  onCancelEdit,
}) {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [tag, setTag] = useState('Alam');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiDraftNotice, setAiDraftNotice] = useState('');

  useEffect(() => {
    if (editingDestination) {
      setName(editingDestination.name ?? '');
      setLocation(editingDestination.location ?? '');
      setTag(editingDestination.tag ?? 'Alam');
      setImage(editingDestination.image ?? '');
      setDescription(editingDestination.description ?? '');
    } else {
      setName('');
      setLocation('');
      setTag('Alam');
      setImage('');
      setDescription('');
    }
  }, [editingDestination]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !location.trim() || !description.trim()) return;

    const payload = {
      name: name.trim(),
      location: location.trim(),
      tag,
      image: image.trim() || DEFAULT_IMAGE,
      description: description.trim(),
    };

    if (editingDestination && onUpdateDestination) {
      onUpdateDestination(editingDestination.id, payload);
      return;
    }

    onAddDestination({
      id: Date.now(),
      ...payload,
    });

    setName('');
    setLocation('');
    setTag('Alam');
    setImage('');
    setDescription('');
    setAiPrompt('');
    setAiDraftNotice('');
    setAiError('');
  };

  const handleGenerateDraft = async () => {
    const trimmed = aiPrompt.trim();
    if (trimmed.length < 5) {
      setAiError('Tuliskan minimal 5 karakter ide destinasi untuk AI.');
      return;
    }

    setAiLoading(true);
    setAiError('');
    setAiDraftNotice('');

    try {
      const res = await fetch(AI_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-token': APP_API_TOKEN,
        },
        body: JSON.stringify({ prompt: trimmed }),
      });

      const data = await res.json();
      if (!res.ok) {
        const msg = Array.isArray(data?.message)
          ? data.message.join(', ')
          : data?.message || `HTTP ${res.status}`;
        throw new Error(msg);
      }

      setName(data.name ?? '');
      setLocation(data.location ?? '');
      setTag(data.tag ?? 'Alam');
      setImage(data.image ?? '');
      setDescription(data.description ?? '');
      setAiDraftNotice(
        data.normalizedFallbackUsed
          ? 'Draf AI diisi dengan nilai fallback aman. Silakan periksa & sunting sebelum menekan Tambah.'
          : 'Draf AI berhasil diisi ke form. Periksa kembali lalu tekan Tambah untuk menyimpan ke database.',
      );
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'Gagal menghubungi layanan AI di backend.',
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <form className="dest-form" onSubmit={handleSubmit}>
      {!editingDestination && (
        <div className="ai-helper">
          <div className="ai-helper-row">
            <input
              type="text"
              placeholder="Ide destinasi untuk AI (mis. pantai pasir pink di pulau komodo)"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
            />
            <button
              type="button"
              className="btn-ai"
              onClick={handleGenerateDraft}
              disabled={aiLoading}
            >
              {aiLoading ? 'Menyusun draf...' : 'Generate Draf AI'}
            </button>
          </div>
          {aiError && <p className="ai-error">{aiError}</p>}
          {aiDraftNotice && <p className="ai-notice">{aiDraftNotice}</p>}
        </div>
      )}

      <div className="form-row">
        <input
          type="text"
          placeholder="Nama destinasi (mis. Labuan Bajo)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Lokasi (mis. Nusa Tenggara Timur)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
        <select value={tag} onChange={(e) => setTag(e.target.value)}>
          <option value="Laut">Laut</option>
          <option value="Gunung">Gunung</option>
          <option value="Budaya">Budaya</option>
          <option value="Alam">Alam</option>
        </select>
        <input
          type="url"
          placeholder="URL foto (opsional)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
      </div>

      <div className="form-row-bottom">
        <input
          type="text"
          placeholder="Deskripsi singkat destinasi wisata..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit" className="button">
          {editingDestination ? 'Simpan Perubahan' : 'Tambah'}
        </button>
        {editingDestination && (
          <button
            type="button"
            className="btn-ghost"
            onClick={onCancelEdit}
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
