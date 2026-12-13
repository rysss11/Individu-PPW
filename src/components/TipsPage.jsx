import { useEffect, useState } from 'react';

const TIPS_ENDPOINT = 'http://localhost:3001/ai/tips';
const APP_API_TOKEN =
  import.meta.env.VITE_APP_API_TOKEN || 'jelajah-local-token';

export default function TipsPage({ destinations }) {
  const [topic, setTopic] = useState(destinations[0]?.name || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (destinations.length > 0 && !destinations.some((d) => d.name === topic)) {
      setTopic(destinations[0].name);
    }
  }, [destinations, topic]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (topic.trim().length < 2) {
      setError('Masukkan destinasi atau topik minimal 2 karakter.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch(TIPS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-token': APP_API_TOKEN,
        },
        body: JSON.stringify({ topic: topic.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        const msg = Array.isArray(data?.message)
          ? data.message.join(', ')
          : data?.message || `HTTP ${res.status}`;
        throw new Error(msg);
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Gagal menyusun tips dengan AI.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="ai-page">
      <div className="intro">
        <div>
          <h1>
            Tips perjalanan <span>cerdas.</span>
          </h1>
          <p>Dapatkan panduan praktis seputar cuaca, transportasi, dan keamanan dari AI.</p>
        </div>
      </div>

      <form className="dest-form" onSubmit={handleGenerate}>
        <div className="ai-helper-row">
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={destinations.length === 0}
            required
          >
            {destinations.length === 0 ? (
              <option value="">Belum ada destinasi terdaftar</option>
            ) : (
              destinations.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name} — {d.location}
                </option>
              ))
            )}
          </select>
          <button
            type="submit"
            className="button"
            disabled={loading || destinations.length === 0}
          >
            {loading ? 'Menyusun...' : 'Buat Tips AI'}
          </button>
        </div>
        {error && <p className="ai-error">{error}</p>}
      </form>

      {result ? (
        <div className="ai-result-panel">
          <div className="ai-result-header">
            <div>
              <h2>Tips untuk {result.topic}</h2>
              <p>Rangkuman praktis yang dihasilkan AI (periksa kembali sesuai kondisi terbaru).</p>
            </div>
            {result.normalizedFallbackUsed && (
              <span className="ai-badge-fallback">Fallback aman</span>
            )}
          </div>

          <div className="tips-grid">
            {result.tips.map((tip, idx) => (
              <article key={idx} className="tip-card">
                <span className="tip-category">{tip.category}</span>
                <h3>{tip.title}</h3>
                <p>{tip.detail}</p>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <p>Masukkan destinasi atau topik perjalanan lalu klik Buat Tips AI.</p>
        </div>
      )}
    </section>
  );
}
