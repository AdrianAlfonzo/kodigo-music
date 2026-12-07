export default function SongCard({ song, isActive, onSelect, onDelete }) {
  return (
    <article className={`song-card ${isActive ? "active" : ""}`}>
      <div>
        <h3>{song.title}</h3>
        <p className="muted">
          {song.artist} · {song.genre}
        </p>
      </div>

      <div className="card-actions">
        <button type="button" onClick={() => onSelect(song.id)}>
          {isActive ? "Reproduciendo" : "Reproducir"}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => onDelete(song.id)}
        >
          Quitar
        </button>
      </div>
    </article>
  );
}