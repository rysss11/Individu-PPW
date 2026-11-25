export default function DestinationCard({ place, onEdit, onDelete }) {
  return (
    <article className="card">
      <img src={place.image} alt={place.name} loading="lazy" />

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
