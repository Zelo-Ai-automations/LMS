import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartIcon, GlobeIcon, HeartIcon, SearchIcon } from './Icons';

export default function Navbar({ data, variant = 'public' }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const isLearner = variant === 'learner';

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/courses?q=${encodeURIComponent(trimmed)}` : '/courses');
  };

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="border-b border-[#ECECF2]">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex shrink-0 items-center gap-5">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#5B3DF5] text-sm font-bold text-white">
                L
              </span>
              <span className="text-[17px] font-bold tracking-tight text-[#14141B]">
                {data.brand}
              </span>
            </Link>
            <Link
              to="/courses"
              className="hidden text-[13px] font-medium text-[#3F3F4B] transition-colors hover:text-[#14141B] sm:inline-block"
            >
              Explore
            </Link>
          </div>

          <form onSubmit={handleSearch} className="hidden max-w-[480px] flex-1 md:flex">
            <div className="relative w-full">
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8A99]" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={data.searchPlaceholder}
                className="h-10 w-full rounded-full border border-[#D7D7E2] bg-white pl-10 pr-4 text-[13px] text-[#14141B] placeholder:text-[#8A8A99] transition-colors focus:border-[#5B3DF5] focus:outline-none"
              />
            </div>
          </form>

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <Link
              to="/courses"
              className="hidden text-[13px] font-medium text-[#3F3F4B] transition-colors hover:text-[#14141B] xl:inline-block"
            >
              Learnova Business
            </Link>
            <Link
              to="/my-learning"
              className="hidden text-[13px] font-medium text-[#3F3F4B] transition-colors hover:text-[#14141B] lg:inline-block"
            >
              Teach on Learnova
            </Link>

            {isLearner && (
              <Link
                to="/my-learning"
                aria-current="page"
                className="hidden text-[13px] font-semibold text-[#14141B] lg:inline-block"
              >
                My learning
              </Link>
            )}

            {isLearner && (
              <Link
                to="/my-learning?tab=Wishlist"
                aria-label="Wishlist"
                title="Wishlist"
                className="hidden p-1.5 text-[#14141B] transition-colors hover:text-[#5B3DF5] sm:inline-flex"
              >
                <HeartIcon className="h-5 w-5" />
              </Link>
            )}

            <Link
              to="/my-learning"
              aria-label="Cart"
              className="relative p-1.5 text-[#14141B] transition-colors hover:text-[#5B3DF5]"
            >
              <CartIcon className="h-5 w-5" />
              <span className="absolute -right-1 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#5B3DF5] px-1 text-[10px] font-bold text-white">
                {data.cartCount}
              </span>
            </Link>

            {isLearner ? (
              <Link
                to="/my-learning"
                aria-label="Learner profile"
                title="Learner profile"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#17171E] text-[10px] font-bold text-white"
              >
                PN
              </Link>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="h-9 rounded-lg border border-[#D4D4DF] bg-white px-4 text-[13px] font-semibold text-[#14141B] transition-colors hover:bg-[#F5F5F9]"
                  >
                    Log in
                  </button>
                  <button
                    type="button"
                    className="h-9 rounded-lg bg-[#14141B] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#272733]"
                  >
                    Sign up
                  </button>
                  <button
                    type="button"
                    aria-label="Language"
                    className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[#D4D4DF] bg-white text-[#14141B] transition-colors hover:bg-[#F5F5F9] sm:flex"
                  >
                    <GlobeIcon className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <nav className="overflow-x-auto border-b border-[#ECECF2] bg-white">
        <div className="mx-auto flex h-10 max-w-[1280px] items-center justify-center gap-6 whitespace-nowrap px-4 sm:px-6">
          {data.subNavCategories.map((category) => (
            <Link
              key={category}
              to={`/courses?category=${encodeURIComponent(category)}`}
              className="text-[12px] font-medium text-[#4A4A57] transition-colors hover:text-[#14141B]"
            >
              {category}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
