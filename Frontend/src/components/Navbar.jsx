import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartIcon, GlobeIcon, SearchIcon } from './Icons';

export default function Navbar({ data }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/courses?q=${encodeURIComponent(trimmed)}` : '/courses');
  };

  return (
    <header className="sticky top-0 z-40 bg-white">
      {/* Primary Navigation Bar */}
      <div className="border-b border-[#ECECF2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Left: Brand & Explore */}
          <div className="flex items-center gap-5 shrink-0">
            <Link to="/" className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-md bg-[#5B3DF5] text-white font-bold text-sm flex items-center justify-center">
                L
              </span>
              <span className="text-[17px] font-bold tracking-tight text-[#14141B]">
                {data.brand}
              </span>
            </Link>
            <Link
              to="/courses"
              className="hidden sm:inline-block text-[13px] font-medium text-[#3F3F4B] hover:text-[#14141B] transition-colors"
            >
              Explore
            </Link>
          </div>

          {/* Center: Search Input */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-[480px]">
            <div className="relative w-full">
              <SearchIcon className="w-4 h-4 text-[#8A8A99] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={data.searchPlaceholder}
                className="w-full h-10 pl-10 pr-4 rounded-full border border-[#D7D7E2] bg-white text-[13px] text-[#14141B] placeholder:text-[#8A8A99] focus:outline-none focus:border-[#5B3DF5] transition-colors"
              />
            </div>
          </form>

          {/* Right: Links, Cart & Auth Buttons */}
          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/courses"
              className="hidden lg:inline-block text-[13px] font-medium text-[#3F3F4B] hover:text-[#14141B] transition-colors"
            >
              Learnova Business
            </Link>
            <Link
              to="/my-learning"
              className="hidden lg:inline-block text-[13px] font-medium text-[#3F3F4B] hover:text-[#14141B] transition-colors"
            >
              Teach on Learnova
            </Link>

            <Link
              to="/my-learning"
              aria-label="Cart"
              className="relative p-1.5 text-[#14141B] hover:text-[#5B3DF5] transition-colors"
            >
              <CartIcon className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#5B3DF5] text-white text-[10px] font-bold flex items-center justify-center">
                {data.cartCount}
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="h-9 px-4 rounded-lg border border-[#D4D4DF] bg-white text-[13px] font-semibold text-[#14141B] hover:bg-[#F5F5F9] transition-colors"
              >
                Log in
              </button>
              <button
                type="button"
                className="h-9 px-4 rounded-lg bg-[#14141B] text-[13px] font-semibold text-white hover:bg-[#272733] transition-colors"
              >
                Sign up
              </button>
              <button
                type="button"
                aria-label="Language"
                className="hidden sm:flex w-9 h-9 rounded-lg border border-[#D4D4DF] bg-white items-center justify-center text-[#14141B] hover:bg-[#F5F5F9] transition-colors"
              >
                <GlobeIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Category Strip */}
      <nav className="border-b border-[#ECECF2] bg-white overflow-x-auto">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-10 flex items-center justify-center gap-6 whitespace-nowrap">
          {data.subNavCategories.map((cat) => (
            <Link
              key={cat}
              to={`/courses?category=${encodeURIComponent(cat)}`}
              className="text-[12px] font-medium text-[#4A4A57] hover:text-[#14141B] transition-colors"
            >
              {cat}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
