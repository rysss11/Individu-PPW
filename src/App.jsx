import { useState, useEffect, useCallback, useMemo } from 'react';
import Navbar from './components/Navbar';
import DestinationStats from './components/DestinationStats';
import DestinationForm from './components/DestinationForm';
import DestinationCard from './components/DestinationCard';
import LoadingSkeleton from './components/LoadingSkeleton';
import ErrorMessage from './components/ErrorMessage';
import Footer from './components/Footer';
import ItineraryPage from './components/ItineraryPage';
import TipsPage from './components/TipsPage';
import { paginateDestinations } from './utils/destinationUtils';
import { API_BASE_URL } from './config/api';

const API_ENDPOINT = `${API_BASE_URL}/destinations`;
const TAG_OPTIONS = ['Semua', 'Laut', 'Gunung', 'Budaya', 'Alam'];

export default function App() {
  const [activeTab, setActiveTab] = useState('destinasi');
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingDestination, setEditingDestination] = useState(null);
  const [selectedTag, setSelectedTag] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchDestinations = useCallback(
    async (tag = selectedTag, search = debouncedSearch) => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();
        if (tag && tag !== 'Semua') params.set('tag', tag);
        if (search.trim()) params.set('search', search.trim());
        const query = params.toString();
        const url = query ? `${API_ENDPOINT}?${query}` : API_ENDPOINT;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status} — ${url}`);
        }

        const data = await response.json();
        setDestinations(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [selectedTag, debouncedSearch],
  );

  useEffect(() => {
    fetchDestinations(selectedTag, debouncedSearch);
  }, [selectedTag, debouncedSearch, fetchDestinations]);

  const handleAddDestination = async (newPlace) => {
    if (API_ENDPOINT.startsWith('http')) {
      try {
        const res = await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: newPlace.name,
            location: newPlace.location,
            tag: newPlace.tag,
            image: newPlace.image,
            description: newPlace.description,
          }),
        });
        if (res.ok) {
          await fetchDestinations();
          setShowForm(false);
          return;
        }
      } catch (err) {
        console.error(err);
      }
    }
    setDestinations((prev) => [...prev, newPlace]);
    setShowForm(false);
  };

  const handleUpdateDestination = async (id, updatedPlace) => {
    try {
      const res = await fetch(`${API_ENDPOINT}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPlace),
      });
      if (!res.ok) {
        throw new Error(`Gagal mengubah data (HTTP ${res.status})`);
      }
      const updated = await res.json();
      setDestinations((prev) =>
        prev.map((item) => (item.id === id ? updated : item)),
      );
      setEditingDestination(null);
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteDestination = useCallback(
    async (place) => {
      try {
        const res = await fetch(`${API_ENDPOINT}/${place.id}`, {
          method: 'DELETE',
        });
        if (!res.ok) {
          throw new Error(`Gagal menghapus data (HTTP ${res.status})`);
        }
        setDestinations((prev) => prev.filter((item) => item.id !== place.id));
        if (editingDestination?.id === place.id) {
          setEditingDestination(null);
          setShowForm(false);
        }
      } catch (err) {
        setError(err.message);
      }
    },
    [editingDestination],
  );

  const handleStartEdit = useCallback((place) => {
    setEditingDestination(place);
    setShowForm(true);
  }, []);

  const handleToggleForm = useCallback(() => {
    setShowForm((prev) => {
      if (prev) setEditingDestination(null);
      return !prev;
    });
  }, []);

  const paginated = useMemo(
    () => paginateDestinations(destinations, page, 6),
    [destinations, page],
  );

  const gridClassName = useMemo(
    () => (paginated.items.length <= 3 ? 'bento' : 'cards-grid'),
    [paginated.items.length],
  );

  return (
    <>
      <Navbar activeTab={activeTab} onChangeTab={setActiveTab} />

      <main className="container">
        <div className="mobile-tabs">
          <button
            type="button"
            className={`filter-chip ${activeTab === 'destinasi' ? 'active' : ''}`}
            onClick={() => setActiveTab('destinasi')}
          >
            Destinasi
          </button>
          <button
            type="button"
            className={`filter-chip ${activeTab === 'itinerary' ? 'active' : ''}`}
            onClick={() => setActiveTab('itinerary')}
          >
            Itinerary
          </button>
          <button
            type="button"
            className={`filter-chip ${activeTab === 'tips' ? 'active' : ''}`}
            onClick={() => setActiveTab('tips')}
          >
            Tips
          </button>
        </div>

        {activeTab === 'itinerary' && (
          <ItineraryPage destinations={destinations} />
        )}

        {activeTab === 'tips' && <TipsPage destinations={destinations} />}

        {activeTab === 'destinasi' && (
          <>
            <section className="intro">
              <div>
                <h1>
                  Indonesia lagi <span>cantik-cantiknya.</span>
                </h1>
                <p>Jelajahi sekarang!</p>
              </div>

              <DestinationStats
                total={destinations.length}
                showForm={showForm}
                onToggleForm={handleToggleForm}
                onClearAll={() => setDestinations([])}
                onReset={() => {
                  setSelectedTag('Semua');
                  setSearchQuery('');
                  fetchDestinations('Semua', '');
                }}
              />
            </section>

            <div className="filter-bar">
              <div className="filter-tags">
                {TAG_OPTIONS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={`filter-chip ${selectedTag === tag ? 'active' : ''}`}
                    onClick={() => {
                    setSelectedTag(tag);
                    setPage(1);
                  }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="filter-search"
                placeholder="Cari destinasi atau lokasi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {showForm && (
              <DestinationForm
                onAddDestination={handleAddDestination}
                editingDestination={editingDestination}
                onUpdateDestination={handleUpdateDestination}
                onCancelEdit={() => {
                  setEditingDestination(null);
                  setShowForm(false);
                }}
              />
            )}

            {loading && <LoadingSkeleton />}

            {!loading && error && (
              <ErrorMessage error={error} onRetry={() => fetchDestinations()} />
            )}

            {!loading && !error && (
              destinations.length === 0 ? (
                <div className="empty-state">
                  <p>Belum ada data destinasi wisata</p>
                </div>
              ) : (
                <>
                  <div className={gridClassName}>
                    {paginated.items.map((place, index) => (
                      <DestinationCard
                        key={place.id}
                        place={place}
                        isPriority={index === 0}
                        onEdit={handleStartEdit}
                        onDelete={handleDeleteDestination}
                      />
                    ))}
                  </div>
                  {paginated.hasMore && (
                    <div className="load-more-wrap">
                      <button
                        type="button"
                        className="btn-ghost"
                        onClick={() => setPage((prev) => prev + 1)}
                      >
                        Muat lebih banyak ({paginated.remaining} tersisa)
                      </button>
                    </div>
                  )}
                </>
              )
            )}
          </>
        )}
      </main>

      <Footer />
    </>
  );
}
