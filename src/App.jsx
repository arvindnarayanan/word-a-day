import React, { useState, useEffect } from 'react';
import WordCard from './components/WordCard';
import FavoritesList from './components/FavoritesList';
import { getWordOfTheDay, getRandomWord } from './utils/wordUtils';
import { useFavorites } from './hooks/useFavorites';

function App() {
  const [wordData, setWordData] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    const data = getWordOfTheDay();
    setWordData(data);
  }, []);

  const handleRandomWord = () => {
    const randomWord = getRandomWord();
    setWordData(randomWord);
  };

  const toggleFavorite = (word) => {
    if (isFavorite(word.word)) {
      removeFavorite(word.word);
    } else {
      addFavorite(word);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Word a Day</h1>
        <p className="date">{new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <div className="header-actions">
          <button onClick={handleRandomWord} className="random-btn">
            🎲 Random Word
          </button>
          <button onClick={() => setShowFavorites(true)} className="favorites-btn-header">
            ❤️ Favorites ({favorites.length})
          </button>
        </div>
      </header>

      <main className="main-content">
        {wordData && (
          <WordCard
            wordData={wordData}
            isFavorite={isFavorite(wordData.word)}
            onToggleFavorite={toggleFavorite}
          />
        )}
      </main>

      {showFavorites && (
        <FavoritesList
          favorites={favorites}
          onSelectWord={(word) => {
            setWordData(word);
            setShowFavorites(false);
          }}
          onClose={() => setShowFavorites(false)}
        />
      )}


      <footer className="app-footer">
        <p>© {new Date().getFullYear()} Word a Day. Expand your vocabulary.</p>
      </footer>
    </div>
  );
}

export default App;
