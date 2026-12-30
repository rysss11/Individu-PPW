import { memo } from 'react';

function buildUnsplashSrcSet(url) {
  if (!url || !url.includes('images.unsplash.com')) return undefined;
  const makeUrl = (w, q) => {
    const u = new URL(url);
    u.searchParams.set('w', String(w));
    u.searchParams.set('q', String(q));
    u.searchParams.set('auto', 'format');
    return u.toString();
  };
  return `${makeUrl(480, 70)} 480w, ${makeUrl(800, 75)} 800w`;
}

function DestinationCard({ place, onEdit, onDelete, isPriority = false }) {
  const srcSet = buildUnsplashSrcSet(place.image);

  return (
    <article className="card">
      <img
        src={place.image}
        srcSet={srcSet}
        sizes="(max-width: 860px) 92vw, 45vw"
        alt={place.name}
        loading={isPriority ? 'eager' : 'lazy'}
        fetchPriority={isPriority ? 'high' : 'auto'}
        decoding="async"
      />

      <div className="card-top">
        <span className="card-tag">{place.tag}</span>
        <div className="card-actions">
          {onEdit && (
            <button
              type="button"
              className="card-action-btn"
              onClick={() => onEdit(place)}
              title={`Edit ${place.name}`}
              aria-label={`Edit ${place.name}`}
            >
              ✎
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              className="card-action-btn card-action-delete"
              onClick={() => onDelete(place)}
              title={`Hapus ${place.name}`}
              aria-label={`Hapus ${place.name}`}
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="card-body">
        <span className="card-location">{place.location}</span>
        <h2>{place.name}</h2>
        <p>{place.description}</p>
      </div>
    </article>
  );
}

export default memo(DestinationCard);
