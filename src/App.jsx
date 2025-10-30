import { useState } from 'react';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';
import ErrorMessage from './components/ErrorMessage';
import DarkModeToggle from './components/DarkModeToggle';
import BookModal from './components/BookModal';
import BackToTop from './components/BackToTop';
import FavoritesView from './components/FavoritesView';
import useBooks from './hooks/useBooks';
import useFavorites from './hooks/useFavorites';

function App() {
  const { books, isLoading, error, hasSearched, searchBooks } = useBooks();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const [selectedBook, setSelectedBook] = useState(null);
  const [activeView, setActiveView] = useState('search');

  const handleCardClick = (book) => {
    setSelectedBook(book);
  };

  const closeModal = () => {
    setSelectedBook(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex-1"></div>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-indigo-600 dark:text-indigo-400">
                 Book Buddy
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Discover your next favorite book
              </p>
            </div>
            <div className="flex-1 flex justify-end gap-3">
              {favorites.length > 0 && (
                <button
                  onClick={() => setActiveView(activeView === 'search' ? 'favorites' : 'search')}
                  className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 
                           dark:hover:bg-gray-600 transition-colors duration-200 relative"
                  aria-label="View favorites"
                  title={activeView === 'search' ? 'View favorites' : 'Back to search'}
                >
                  {activeView === 'search' ? (
                    <>
                      <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {favorites.length}
                      </span>
                    </>
                  ) : (
                    <svg className="w-6 h-6 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  )}
                </button>
              )}
              <DarkModeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {activeView === 'search' ? (
          <>
            <SearchBar onSearch={searchBooks} isLoading={isLoading} />

            {!isLoading && error && (
              <ErrorMessage message={error} type={books.length === 0 ? 'empty' : 'error'} />
            )}

            {!isLoading && !hasSearched && (
              <ErrorMessage
                message="Start by searching for your favorite books!"
                type="empty"
              />
            )}

            {(isLoading || books.length > 0) && (
              <BookList
                books={books}
                isLoading={isLoading}
                onCardClick={handleCardClick}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            )}
          </>
        ) : (
          <FavoritesView
            favorites={favorites}
            onCardClick={handleCardClick}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />
        )}
      </main>

      <footer className="mt-12 py-6 text-center text-gray-600 dark:text-gray-400 border-t dark:border-gray-700">
        <p className="mb-2">Powered by Open Library API</p>
      </footer>

      {selectedBook && <BookModal book={selectedBook} onClose={closeModal} />}

      <BackToTop />
    </div>
  );
}

export default App;
