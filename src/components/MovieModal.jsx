import { useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';

/**
 * Modal showing full movie details: poster, plot, ratings, runtime.
 */
export default function MovieModal({ movie, details, loading, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const posterUrl = details?.Poster && details.Poster !== 'N/A'
    ? details.Poster
    : movie?.Poster && movie.Poster !== 'N/A'
      ? movie.Poster
      : 'https://via.placeholder.com/300x450/333/999?text=No+Image';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-netflix-black rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-800 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <LoadingSpinner size="lg" />
          </div>
        ) : details ? (
          <>
            <div className="relative">
              <div className="absolute top-4 right-4 z-10">
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-full bg-black/60 hover:bg-black/80 transition-colors"
                  aria-label="Close"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                </button>
              </div>
              <div className="flex flex-col sm:flex-row gap-6 p-6">
                <img
                  src={posterUrl}
                  alt={details.Title}
                  className="w-full sm:w-48 flex-shrink-0 rounded-lg object-cover aspect-[2/3]"
                />
                <div className="flex-1 min-w-0">
                  <h2 id="modal-title" className="text-2xl font-bold text-white mb-2">
                    {details.Title}
                  </h2>
                  <p className="text-gray-400 text-sm mb-4">
                    {details.Year} · {details.Runtime || 'N/A'} · {details.Genre || 'N/A'}
                  </p>
                  {details.Ratings?.length > 0 && (
                    <div className="flex flex-wrap gap-3 mb-4">
                      {details.Ratings.map((r) => (
                        <span
                          key={r.Source}
                          className="px-2 py-1 rounded bg-white/10 text-sm text-gray-300"
                        >
                          {r.Source}: {r.Value}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-gray-300 text-sm leading-relaxed">{details.Plot || 'No plot available.'}</p>
                  {details.Actors && (
                    <p className="text-gray-400 text-xs mt-4">
                      <span className="text-gray-500">Cast: </span>{details.Actors}
                    </p>
                  )}
                  {details.Director && details.Director !== 'N/A' && (
                    <p className="text-gray-400 text-xs">
                      <span className="text-gray-500">Director: </span>{details.Director}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="p-8 text-center text-gray-400">
            Could not load movie details.
          </div>
        )}
      </div>
    </div>
  );
}
