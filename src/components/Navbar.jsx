import { useState, useCallback, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { searchMovies } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import MovieModal from './MovieModal';
import { getMovieById } from '../services/api';

/**
 * Sticky navbar: Netflix-style logo, search (OMDb), logout.
 * Search results dropdown; clicking a result can open modal (optional) or navigate.
 */
export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [modalDetails, setModalDetails] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = useCallback(async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    setSearchLoading(true);
    try {
      const { results } = await searchMovies(query, 1);
      setSearchResults(results || []);
      setSearchOpen(true);
    } catch {
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value.trim().length >= 2) {
      const t = setTimeout(() => handleSearch(value), 300);
      return () => clearTimeout(t);
    }
    setSearchResults([]);
    setSearchOpen(false);
  };

  const openMovieModal = async (movie) => {
    setSelectedMovie(movie);
    setModalDetails(null);
    setModalLoading(true);
    setSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
    try {
      const details = await getMovieById(movie.imdbID);
      setModalDetails(details);
    } catch {
      setModalDetails(null);
    } finally {
      setModalLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <nav className="sticky top-0 z-40 flex items-center justify-between gap-4 px-4 sm:px-6 py-3 bg-netflix-black/95 backdrop-blur-sm border-b border-white/5">
        {/* Logo */}
        <button
          type="button"
          onClick={() => navigate('/home')}
          className="flex-shrink-0 text-netflix-red font-bold text-2xl sm:text-3xl tracking-tight focus:outline-none focus:ring-2 focus:ring-netflix-red rounded"
        >
          NETFLEX
        </button>

        {/* Search - visible on larger screens */}
        <div ref={searchRef} className="flex-1 max-w-xl mx-4 relative hidden sm:block">
          <div className="relative">
            <input
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => searchResults.length > 0 && setSearchOpen(true)}
              placeholder="Search movies..."
              className="w-full py-2 pl-4 pr-10 rounded bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-netflix-red focus:ring-1 focus:ring-netflix-red transition-colors"
            />
            {searchLoading && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <LoadingSpinner size="sm" />
              </div>
            )}
          </div>
          {searchOpen && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 py-2 bg-gray-900/98 border border-gray-700 rounded-lg shadow-xl max-h-80 overflow-y-auto">
              {searchResults.map((m) => (
                <button
                  key={m.imdbID}
                  type="button"
                  onClick={() => openMovieModal(m)}
                  className="w-full flex items-center gap-3 px-4 py-2 hover:bg-white/10 text-left"
                >
                  <img
                    src={m.Poster !== 'N/A' ? m.Poster : 'https://via.placeholder.com/40x60/333/999?text=No+Image'}
                    alt=""
                    className="w-10 h-14 object-cover rounded flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-medium text-white truncate">{m.Title}</p>
                    <p className="text-gray-400 text-sm">{m.Year}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* User & Logout */}
        <div className="flex items-center gap-3">
          <span className="text-gray-400 text-sm truncate max-w-[120px] sm:max-w-[180px]" title={user?.email}>
            {user?.name || user?.email}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 rounded bg-netflix-red hover:bg-netflix-redhover text-white font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-netflix-red focus:ring-offset-2 focus:ring-offset-netflix-black"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Mobile search toggle - optional: show search icon that expands */}
      <div className="sm:hidden px-4 py-2 bg-netflix-black/80">
        <input
          type="search"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search movies..."
          className="w-full py-2 px-4 rounded bg-white/10 border border-white/20 text-white placeholder-gray-400 text-sm"
        />
        {searchOpen && searchResults.length > 0 && (
          <div className="mt-2 py-2 bg-gray-900/98 border border-gray-700 rounded-lg max-h-60 overflow-y-auto">
            {searchResults.map((m) => (
              <button
                key={m.imdbID}
                type="button"
                onClick={() => openMovieModal(m)}
                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-white/10 text-left"
              >
                <img
                  src={m.Poster !== 'N/A' ? m.Poster : 'https://via.placeholder.com/40x60/333/999?text=No+Image'}
                  alt=""
                  className="w-10 h-14 object-cover rounded flex-shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-medium text-white truncate text-sm">{m.Title}</p>
                  <p className="text-gray-400 text-xs">{m.Year}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          details={modalDetails}
          loading={modalLoading}
          onClose={() => { setSelectedMovie(null); setModalDetails(null); }}
        />
      )}
    </>
  );
}
