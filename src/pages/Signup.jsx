import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Netflix-style signup: same layout as login, with name field and validation.
 */
export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [touched, setTouched] = useState({ name: false, email: false, password: false });

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordValid = password.length >= 6;
  const nameValid = name.trim().length >= 2;
  const canSubmit = nameValid && emailValid && passwordValid;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!canSubmit) return;
    const result = signup(email, password, name.trim());
    if (result.success) {
      navigate('/home', { replace: true });
    } else {
      setError(result.error || 'Sign up failed');
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-netflix-black via-gray-900 to-netflix-black">
        <img
          src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920"
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative z-10 w-full max-w-md px-8 py-10 sm:py-12 bg-black/80 rounded-lg shadow-2xl border border-white/10 mx-4 animate-scale-in">
        <h1 className="text-3xl font-bold text-white mb-2">Sign Up</h1>
        <p className="text-gray-400 text-sm mb-8">Create an account to start watching.</p>

        {error && (
          <div className="mb-4 p-3 rounded bg-netflix-red/20 border border-netflix-red/50 text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <input
              id="signup-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
              placeholder=" "
              autoComplete="name"
              className="peer w-full pt-4 pb-3 px-4 rounded bg-white/10 border border-white/20 text-white placeholder-transparent focus:outline-none focus:border-netflix-red transition-colors"
            />
            <label
              htmlFor="signup-name"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none transition-all duration-200 peer-focus:top-3 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-netflix-red peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs"
            >
              Full name
            </label>
            {touched.name && !nameValid && name && (
              <p className="mt-1 text-xs text-red-400">At least 2 characters</p>
            )}
          </div>

          <div className="relative">
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              placeholder=" "
              autoComplete="email"
              className="peer w-full pt-4 pb-3 px-4 rounded bg-white/10 border border-white/20 text-white placeholder-transparent focus:outline-none focus:border-netflix-red transition-colors"
            />
            <label
              htmlFor="signup-email"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none transition-all duration-200 peer-focus:top-3 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-netflix-red peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs"
            >
              Email address
            </label>
            {touched.email && !emailValid && email && (
              <p className="mt-1 text-xs text-red-400">Enter a valid email</p>
            )}
          </div>

          <div className="relative">
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              placeholder=" "
              autoComplete="new-password"
              className="peer w-full pt-4 pb-3 px-4 pr-12 rounded bg-white/10 border border-white/20 text-white placeholder-transparent focus:outline-none focus:border-netflix-red transition-colors"
            />
            <label
              htmlFor="signup-password"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none transition-all duration-200 peer-focus:top-3 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-netflix-red peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs"
            >
              Password (min 6 characters)
            </label>
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white focus:outline-none"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              )}
            </button>
            {touched.password && !passwordValid && password && (
              <p className="mt-1 text-xs text-red-400">Password must be at least 6 characters</p>
            )}
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full py-3 rounded bg-netflix-red hover:bg-netflix-redhover text-white font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-netflix-red focus:ring-offset-2 focus:ring-offset-black"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-gray-400 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-white hover:text-netflix-red font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
