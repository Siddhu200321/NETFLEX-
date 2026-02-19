import { useRef } from 'react';
import MovieCard from './MovieCard';
import LoadingSpinner from './LoadingSpinner';
import EmptyState from './EmptyState';

/**
 * Horizontal scroll row of movies with a category title.
 */
export default function MovieRow({ title, movies, loading, onSelectMovie }) {
  const rowRef = useRef(null);

  const scroll = (dir) => {
    if (!rowRef.current) return;
    const amount = 400;
    rowRef.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section className="mb-8 animate-fade-in">
        <h2 className="text-xl font-bold mb-4 px-4 sm:px-6">{title}</h2>
        <div className="flex items-center justify-center h-[320px]">
          <LoadingSpinner size="lg" />
        </div>
      </section>
    );
  }

  if (!movies?.length) {
    return (
      <section className="mb-8 animate-fade-in">
        <h2 className="text-xl font-bold mb-4 px-4 sm:px-6">{title}</h2>
        <EmptyState title="No movies" message={`No results for "${title}".`} />
      </section>
    );
  }

  return (
    <section className="mb-8 animate-fade-in group/row">
      <div className="flex items-center justify-between px-4 sm:px-6 mb-4">
        <h2 className="text-xl font-bold">{title}</h2>
        <div className="flex gap-2 opacity-0 group-hover/row:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={() => scroll('left')}
            className="p-2 rounded-full bg-black/60 hover:bg-black/80 transition-colors"
            aria-label="Scroll left"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            className="p-2 rounded-full bg-black/60 hover:bg-black/80 transition-colors"
            aria-label="Scroll right"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
          </button>
        </div>
      </div>
      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide movie-row px-4 sm:px-6 pb-2"
      >
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} onSelect={onSelectMovie} />
        ))}
      </div>
    </section>
  );
}
