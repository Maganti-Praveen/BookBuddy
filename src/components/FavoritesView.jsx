import BookCard from './BookCard';
function FavoritesView({ favorites, onCardClick, isFavorite, onToggleFavorite }) {
  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
        <div className="text-7xl mb-4"></div>
        <p className="text-xl font-semibold text-gray-600 dark:text-gray-300 text-center">
          No favorites yet!
        </p>
        <p className="mt-2 text-gray-500 dark:text-gray-400 text-center">
          Search for books and click the heart icon to save them here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
           Your Favorites ({favorites.length})
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {favorites.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onCardClick={onCardClick}
            isFavorite={isFavorite(book.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

export default FavoritesView;
