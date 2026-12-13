import { useEffect, useState } from 'react';

const ITINERARY_ENDPOINT = 'http://localhost:3001/ai/itinerary';
const APP_API_TOKEN =
  import.meta.env.VITE_APP_API_TOKEN || 'jelajah-local-token';

export default function ItineraryPage({ destinations }) {
  const [destination, setDestination] = useState(destinations[0]?.name || '');
  const [days, setDays] = useState(3);
  const [style, setStyle] = useState('Santai');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [itinerary, setItinerary] = useState(null);

  useEffect(() => {
    if (
      destinations.length > 0 &&
      !destinations.some((d) => d.name === destination)
    ) {
      setDestination(destinations[0].name);
    }
  }, [destinations, destination]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (destination.trim().length < 2) {
      setError('Masukkan nama destinasi minimal 2 karakter.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch(ITINERARY_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-token': APP_API_TOKEN,
        },
        body: JSON.stringify({
          destination: destination.trim(),
          days: Number(days),
          style,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const msg = Array.isArray(data?.message)
          ? data.message.join(', ')
          : data?.message || `HTTP ${res.status}`;
        throw new Error(msg);
      }

      setItinerary(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Gagal menyusun itinerary dengan AI.',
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
            Rencana trip <span>otomatis.</span>
          </h1>
          <p>Pilih destinasi atau tulis tujuanmu, biar AI susun draf itinerary harian.</p>
        </div>
      </div>

      <form className="dest-form" onSubmit={handleGenerate}>
        <div className="ai-itinerary-row">
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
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

          <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <option key={n} value={n}>
                {n} Hari
              </option>
            ))}
          </select>

          <select value={style} onChange={(e) => setStyle(e.target.value)}>
            <option value="Santai">Santai</option>
            <option value="Petualangan">Petualangan</option>
            <option value="Budaya & Kuliner">Budaya &amp; Kuliner</option>
            <option value="Hemat / Backpacker">Hemat / Backpacker</option>
          </select>

          <button type="submit" className="button" disabled={loading}>
            {loading ? 'Menyusun...' : 'Buat Itinerary AI'}
          </button>
        </div>
        {error && <p className="ai-error">{error}</p>}
      </form>

      {itinerary ? (
        <div className="ai-result-panel">
          <div className="ai-result-header">
            <div>
              <h2>{itinerary.title}</h2>
              <p>{itinerary.summary}</p>
            </div>
            {itinerary.normalizedFallbackUsed && (
              <span className="ai-badge-fallback">Fallback aman</span>
            )}
          </div>

          <div className="itinerary-days">
            {itinerary.days.map((item) => (
              <article key={item.day} className="itinerary-day-card">
                <span className="day-pill">Hari {item.day}</span>
                <h3>{item.title}</h3>
                <ul>
                  {item.activities.map((act, idx) => (
                    <li key={idx}>{act}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <p>Pilih destinasi dan durasi hari lalu klik Buat Itinerary AI.</p>
        </div>
      )}
    </section>
  );
}
