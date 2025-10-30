function ErrorMessage({ message, type = 'error' }) {
  const isError = type === 'error';
  const emoji = isError ? '⚠️' : '📚';
  
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="text-7xl mb-4 animate-bounce">
        {emoji}
      </div>
      <p className={`text-xl font-semibold text-center ${
        isError 
          ? 'text-red-600 dark:text-red-400' 
          : 'text-gray-600 dark:text-gray-300'
      }`}>
        {message}
      </p>
      {isError && (
        <p className="mt-2 text-gray-500 dark:text-gray-400 text-center">
          Please check your connection and try again.
        </p>
      )}
    </div>
  );
}

export default ErrorMessage;

