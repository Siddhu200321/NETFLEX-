import axios from 'axios';

const OMDB_API_KEY = '481b0277';
const BASE_URL = 'https://www.omdbapi.com';

const api = axios.create({
  baseURL: BASE_URL,
  params: { apikey: OMDB_API_KEY },
  timeout: 10000,
});

/**
 * Search movies by keyword (used for categories and search bar)
 */
export async function searchMovies(keyword, page = 1) {
  const { data } = await api.get('/', {
    params: { s: keyword, page, type: 'movie' },
  });
  if (data.Response === 'False') {
    return { results: [], total: 0, error: data.Error };
  }
  return {
    results: data.Search || [],
    total: parseInt(data.totalResults, 10) || 0,
  };
}

/**
 * Get full movie details by IMDB ID
 */
export async function getMovieById(imdbID) {
  const { data } = await api.get('/', { params: { i: imdbID, plot: 'full' } });
  if (data.Response === 'False') {
    throw new Error(data.Error || 'Movie not found');
  }
  return data;
}

/**
 * Category keywords for home page rows
 */
export const MOVIE_CATEGORIES = [
  { title: 'Marvel', keyword: 'Marvel' },
  { title: 'Batman', keyword: 'Batman' },
  { title: 'Action', keyword: 'Action' },
  { title: 'Comedy', keyword: 'Comedy' },
];

export default api;
