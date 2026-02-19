export default function LoadingSpinner({ size = 'md' }) {
  const sizeClasses = {
    sm: 'w-8 h-8 border-2',
    md: 'w-12 h-12 border-2',
    lg: 'w-16 h-16 border-2',
  };

  return (
    <div
      className={`${sizeClasses[size]} border-netflix-red border-t-transparent rounded-full animate-spin`}
      role="status"
      aria-label="Loading"
    />
  );
}
