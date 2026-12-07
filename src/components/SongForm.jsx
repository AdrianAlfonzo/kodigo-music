import { useState } from "react";

export default function SongForm({ onAddSong }) {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [genre, setGenre] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanTitle = title.trim();
    const cleanArtist = artist.trim();
    const cleanGenre = genre.trim();

    if (!cleanTitle || !cleanArtist || !cleanGenre) {
      setError("Completa el título, el artista y el género antes de agregar.");
      return;
    }

    onAddSong({
      id: crypto.randomUUID(),
      title: cleanTitle,
      artist: cleanArtist,
      genre: cleanGenre,
    });

    setTitle("");
    setArtist("");
    setGenre("");
    setError("");
  };

  return (
    <form className="song-form" onSubmit={handleSubmit} noValidate>
      <h2>Agregar canción a tu biblioteca</h2>

      <div className="form-grid">
        <label>
          Título
          <input
            type="text"
            placeholder="Ej. Polaroid"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label>
          Artista
          <input
            type="text"
            placeholder="Ej. Eladio Carrión"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
          />
        </label>

        <label>
          Género
          <input
            type="text"
            placeholder="Ej. Latin Trap"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          />
        </label>
      </div>

      {error && <p className="error-msg">{error}</p>}

      <button type="submit">Guardar canción</button>
    </form>
  );
}