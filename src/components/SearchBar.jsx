import { useState } from 'react';
function SearchBar({ onSearch, isLoading }) {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState('title');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedQuery = query.trim();
    if (trimmedQuery && trimmedQuery.length >= 2) {
      onSearch(trimmedQuery, searchType);
    }
  };

  const handleClear = () => {
    setQuery('');
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto mb-8">
      <div className="flex flex-col gap-3">
        <div className="flex justify-center gap-2">
          <button
            type="button"
            onClick={() => setSearchType('title')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              searchType === 'title'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
            aria-pressed={searchType === 'title'}
          >
             Search by Title
          </button>
          <button
            type="button"
            onClick={() => setSearchType('author')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              searchType === 'author'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
            aria-pressed={searchType === 'author'}
          >
             Search by Author
          </button>
        </div>

        <div className="flex gap-2 shadow-lg rounded-2xl overflow-hidden bg-white dark:bg-gray-800">
          <div className="relative flex-1">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search books by ${searchType}...`}
              className="w-full px-6 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 
                       dark:bg-gray-800 dark:text-white"
              disabled={isLoading}
              aria-label={`Search books by ${searchType}`}
              minLength={2}
              required
            />
            {query && !isLoading && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full 
                         hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Clear search"
              >
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <button
            type="submit"
            disabled={isLoading || !query.trim() || query.trim().length < 2}
            className="px-8 py-4 bg-indigo-600 text-white font-semibold hover:bg-indigo-700 
                     disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200
                     flex items-center gap-2"
            aria-label="Search for books"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Searching...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Search</span>
              </>
            )}
          </button>
        </div>
        
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
          Enter at least 2 characters to search
        </p>
      </div>
    </form>
  );
}

export default SearchBar;

