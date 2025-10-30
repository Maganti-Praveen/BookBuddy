import { useState } from 'react';
function useBooks() {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [lastQuery, setLastQuery] = useState('');

  const searchBooks = async (query, searchType = 'title') => {
    if (query === lastQuery) {
      return;
    }

    setIsLoading(true);
    setError(null);
    setBooks([]);
    setHasSearched(true);
    setLastQuery(query);

    try {
      const searchParam = searchType === 'author' ? 'author' : 'title';
      const response = await fetch(
        `https://openlibrary.org/search.json?${searchParam}=${encodeURIComponent(query)}&limit=40`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      const mappedBooks = data.docs.map((book) => ({
        id: book.key || `${book.title}-${Math.random()}`,
        title: book.title,
        author: book.author_name?.join(', ') || 'Unknown',
        year: book.first_publish_year || 'N/A',
        cover: book.cover_i
          ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
          : null,
        subjects: book.subject?.slice(0, 5) || [],
        publisher: book.publisher?.[0] || 'Unknown',
        isbn: book.isbn?.[0] || null,
      }));

      setBooks(mappedBooks);

      if (mappedBooks.length === 0) {
        setError(`No books found for "${query}".`);
      }
    } catch (err) {
      console.error('Error fetching books:', err);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const clearSearch = () => {
    setBooks([]);
    setError(null);
    setHasSearched(false);
    setLastQuery('');
  };

  return {
    books,
    isLoading,
    error,
    hasSearched,
    searchBooks,
    clearSearch,
  };
}

export default useBooks;
