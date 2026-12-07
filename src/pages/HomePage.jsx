import SongCard from "../components/SongCard";

export default function HomePage({
  songs,
  activeSong,
  onSelectSong,
  onDeleteSong,
}) {
  return (
    <section className="page">
      <div className="now-playing">
        <span className="badge">Reproductor activo</span>
        <h1>{activeSong ? activeSong.title : "Sin canción seleccionada"}</h1>
        <p className="muted">
          {activeSong
            ? `${activeSong.artist} — ${activeSong.genre}`
            : "Elige una canción de la lista para comenzar."}
        </p>
      </div>

      <h2>Canciones destacadas</h2>
      <div className="songs-grid">
        {songs.map((song) => (
          <SongCard
            key={song.id}
            song={song}
            isActive={activeSong?.id === song.id}
            onSelect={onSelectSong}
            onDelete={onDeleteSong}
          />
        ))}
      </div>
    </section>
  );
}