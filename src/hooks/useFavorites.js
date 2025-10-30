import { useState, useEffect } from 'react';
function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('bookBuddyFavorites');
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch (error) {
        console.error('Error loading favorites:', error);
      }
    }
  }, []);

  const addFavorite = (book) => {
    const newFavorites = [...favorites, book];
    setFavorites(newFavorites);
    localStorage.setItem('bookBuddyFavorites', JSON.stringify(newFavorites));
  };

  const removeFavorite = (bookId) => {
    const newFavorites = favorites.filter((book) => book.id !== bookId);
    setFavorites(newFavorites);
    localStorage.setItem('bookBuddyFavorites', JSON.stringify(newFavorites));
  };

  const isFavorite = (bookId) => {
    return favorites.some((book) => book.id === bookId);
  };

  const toggleFavorite = (book) => {
    if (isFavorite(book.id)) {
      removeFavorite(book.id);
    } else {
      addFavorite(book);
    }
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    toggleFavorite,
  };
}

export default useFavorites;
