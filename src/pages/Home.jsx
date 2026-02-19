import { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import MovieModal from '../components/MovieModal';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { MOVIE_CATEGORIES, searchMovies, getMovieById } from '../services/api';

/**
 * Home: fetch multiple categories from OMDb, display in horizontal rows.
 * Click movie → fetch full details and open modal.
 */
export default function Home() {
  const [categoriesData, setCategoriesData] = useState(
    MOVIE_CATEGORIES.map((cat) => ({ ...cat, movies: [], loading: true }))
  );
  const [pageError, setPageError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [modalDetails, setModalDetails] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const fetchCategory = useCallback(async (keyword) => {
    try {
      const { results, error } = await searchMovies(keyword, 1);
      return { results: results || [], error };
    } catch (err) {
      return { results: [], error: err.message };
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setPageError(null);
      const next = await Promise.all(
        MOVIE_CATEGORIES.map(async (cat) => {
          const { results, error } = await fetchCategory(cat.keyword);
          if (cancelled) return { ...cat, movies: [], loading: false };
          return { ...cat, movies: results, loading: false };
        })
      );
      if (!cancelled) {
        setCategoriesData(next);
        const anyError = next.some((c) => c.movies.length === 0 && c.loading === false);
        if (anyError) setPageError('Some categories could not be loaded.');
      }
    }

    load();
    return () => { cancelled = true; };
  }, [fetchCategory]);

  const openMovieModal = useCallback(async (movie) => {
    setSelectedMovie(movie);
    setModalDetails(null);
    setModalLoading(true);
    try {
      const details = await getMovieById(movie.imdbID);
      setModalDetails(details);
    } catch {
      setModalDetails(null);
    } finally {
      setModalLoading(false);
    }
  }, []);

  const isLoading = categoriesData.every((c) => c.loading);

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />

      <main className="pt-4 pb-16">
        {pageError && (
          <div className="mx-4 sm:mx-6 mb-4 p-3 rounded bg-amber-900/30 border border-amber-600/50 text-amber-200 text-sm">
            {pageError}
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center py-24">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <div className="animate-fade-in">
            {categoriesData.map((cat) => (
              <MovieRow
                key={cat.keyword}
                title={cat.title}
                movies={cat.movies}
                loading={cat.loading}
                onSelectMovie={openMovieModal}
              />
            ))}
          </div>
        )}

        {!isLoading && categoriesData.every((c) => !c.movies.length) && (
          <EmptyState
            title="No movies to show"
            message="Check your connection or try again later."
          />
        )}
      </main>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          details={modalDetails}
          loading={modalLoading}
          onClose={() => { setSelectedMovie(null); setModalDetails(null); }}
        />
      )}
    </div>
  );
}
