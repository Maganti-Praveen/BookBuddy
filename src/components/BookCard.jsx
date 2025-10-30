function BookCard({ book, onCardClick, isFavorite, onToggleFavorite }) {
  const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="180" height="270" viewBox="0 0 180 270"%3E%3Crect fill="%234F46E5" width="180" height="270"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="18" fill="%23FFFFFF"%3ENo Cover%3C/text%3E%3C/svg%3E';

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(book);
  };

  return (
    <article
      onClick={() => onCardClick(book)}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden 
                 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl 
                 cursor-pointer relative group"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onCardClick(book);
        }
      }}
      aria-label={`View details for ${book.title} by ${book.author}`}
    >
      <button
        onClick={handleFavoriteClick}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white dark:bg-gray-800 
                 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200
                 hover:scale-110 transform"
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {isFavorite ? (
          <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-gray-400 hover:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        )}
      </button>

      <div className="h-64 bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
        <img
          src={book.cover || placeholderImage}
          alt={`${book.title} cover`}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = placeholderImage;
          }}
        />
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white line-clamp-2">
          {book.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">
          <span className="font-semibold">Author:</span> {book.author}
        </p>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          <span className="font-semibold">First Published:</span> {book.year}
        </p>
      </div>

      <div className="absolute inset-0 bg-indigo-600 bg-opacity-0 group-hover:bg-opacity-5 
                    transition-all duration-300 pointer-events-none flex items-center justify-center">
        <span className="text-indigo-600 dark:text-indigo-400 font-semibold opacity-0 
                       group-hover:opacity-100 transition-opacity duration-300">
          Click for details
        </span>
      </div>
    </article>
  );
}

export default BookCard;

