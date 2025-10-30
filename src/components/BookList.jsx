import BookCard from './BookCard';
import SkeletonCard from './SkeletonCard';

function BookList({ books, isLoading, onCardClick, isFavorite, onToggleFavorite }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-7xl mx-auto">
        {[...Array(8)].map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-7xl mx-auto">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onCardClick={onCardClick}
          isFavorite={isFavorite(book.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default BookList;

