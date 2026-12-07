import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import LibraryPage from "./pages/LibraryPage";

const INITIAL_SONGS = [
  {
    id: "1",
    title: "Coco Chanel",
    artist: "Eladio Carrión & Bad Bunny",
    genre: "Latin Trap",
  },
  {
    id: "2",
    title: "Without You",
    artist: "Mariah Carey",
    genre: "R&B / Pop",
  },
  {
    id: "3",
    title: "El Pasado",
    artist: "Álvaro Díaz",
    genre: "Alternativo / Urbano",
  },
];

export default function App() {
  const [songs, setSongs] = useState(() => {
    const saved = localStorage.getItem("kodigo_music_songs");
    return saved ? JSON.parse(saved) : INITIAL_SONGS;
  });

  const [activeSongId, setActiveSongId] = useState(() => {
    const savedId = localStorage.getItem("kodigo_music_active_id");
    return savedId || INITIAL_SONGS[0].id;
  });

  useEffect(() => {
    localStorage.setItem("kodigo_music_songs", JSON.stringify(songs));
  }, [songs]);

  useEffect(() => {
    localStorage.setItem("kodigo_music_active_id", activeSongId || "");
    const current = songs.find((s) => s.id === activeSongId);
    document.title = current
      ? `${current.title} · Kodigo Music`
      : "Kodigo Music";
  }, [activeSongId, songs]);

  const handleAddSong = (newSong) => {
    setSongs((prev) => [newSong, ...prev]);
    setActiveSongId(newSong.id);
  };

  const handleDeleteSong = (id) => {
    setSongs((prev) => {
      const updated = prev.filter((song) => song.id !== id);
      if (activeSongId === id) {
        setActiveSongId(updated[0]?.id || "");
      }
      return updated;
    });
  };

  const activeSong = songs.find((song) => song.id === activeSongId) || null;

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar totalSongs={songs.length} />
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  songs={songs}
                  activeSong={activeSong}
                  onSelectSong={setActiveSongId}
                  onDeleteSong={handleDeleteSong}
                />
              }
            />
            <Route
              path="/biblioteca"
              element={
                <LibraryPage
                  songs={songs}
                  activeSong={activeSong}
                  onAddSong={handleAddSong}
                  onSelectSong={setActiveSongId}
                  onDeleteSong={handleDeleteSong}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}