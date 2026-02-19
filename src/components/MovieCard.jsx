/**
 * Single movie card for row display. Shows poster, title, year, type.
 * Hover scale effect; click opens modal via onSelect.
 */
export default function MovieCard({ movie, onSelect }) {
  const { Poster, Title, Year, Type } = movie;
  const posterUrl = Poster && Poster !== 'N/A' ? Poster : '/placeholder-poster.png';

  return (
    <button
      type="button"
      onClick={() => onSelect(movie)}
      className="flex-shrink-0 w-[180px] sm:w-[200px] group focus:outline-none focus:ring-2 focus:ring-netflix-red focus:ring-offset-2 focus:ring-offset-netflix-black rounded overflow-hidden transition-transform duration-300 hover:scale-110 hover:z-10"
    >
      <div className="relative aspect-[2/3] bg-gray-800 rounded overflow-hidden">
        <img
          src={posterUrl}
          alt={Title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/200x300/333/999?text=No+Image';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="mt-2 text-left px-1">
        <p className="font-medium text-white truncate text-sm" title={Title}>{Title}</p>
        <p className="text-gray-400 text-xs">
          {Year} · {(Type || 'movie').charAt(0).toUpperCase() + (Type || 'movie').slice(1)}
        </p>
      </div>
    </button>
  );
}
