import { useState } from "react";
import SongForm from "../components/SongForm";
import SongCard from "../components/SongCard";

export default function LibraryPage({
  songs,
  activeSong,
  onAddSong,
  onSelectSong,
  onDeleteSong,
}) {
  const [query, setQuery] = useState("");

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(query.toLowerCase().trim()) ||
      song.artist.toLowerCase().includes(query.toLowerCase().trim()) ||
      song.genre.toLowerCase().includes(query.toLowerCase().trim())
  );

  return (
    <section className="page">
      <SongForm onAddSong={onAddSong} />

      <div className="library-header">
        <h2>Tu biblioteca ({filteredSongs.length})</h2>
        <input
          type="search"
          placeholder="Buscar por título, artista o género..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="songs-grid">
        {filteredSongs.length > 0 ? (
          filteredSongs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              isActive={activeSong?.id === song.id}
              onSelect={onSelectSong}
              onDelete={onDeleteSong}
            />
          ))
        ) : (
          <p className="muted">No hay canciones que coincidan con tu búsqueda.</p>
        )}
      </div>
    </section>
  );
}