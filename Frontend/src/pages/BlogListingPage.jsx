
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import homepageData from '../data/homepageData.json';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BlogArtwork from '../components/BlogArtwork';
import {
  blogArticles,
  blogCategories,
  featuredArticle,
} from '../data/blogData';

export default function BlogListingPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showEndMessage, setShowEndMessage] = useState(false);
  const [email, setEmail] = useState('');
  const [subscriptionMessage, setSubscriptionMessage] = useState('');

  const filteredArticles = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return blogArticles.filter((article) => {
      const matchesCategory =
        activeCategory === 'All' || article.category === activeCategory;

      const searchableText =
        `${article.title} ${article.excerpt} ${article.category} ${article.author}`.toLowerCase();

      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [activeCategory, searchTerm]);

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    setSubscriptionMessage(
      'Thanks! The form is working in the frontend preview. Connect the newsletter API to save subscriptions.',
    );
    setEmail('');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F9F9FC] text-[#14141B]">
      <Navbar data={homepageData.navbar} />

      <main className="flex-1">
        <section className="mx-auto max-w-[1160px] px-4 pb-14 pt-9 sm:px-6 sm:pt-12">

          <div className="mb-7">
            <p className="mb-2 text-[10px] font-bold tracking-[0.16em] text-[#5B3DF5]">
              THE LEARNOVA BLOG
            </p>
            <h1 className="max-w-3xl font-serif text-[30px] font-bold leading-[1.12] tracking-[-0.035em] text-[#14141B] sm:text-[38px]">
              Career guides, roadmaps and learning tips
            </h1>
          </div>

          {/* Featured Article - Entire card clickable */}
          <Link
            to={`/blog/${featuredArticle.slug}`}
            aria-label={`Read ${featuredArticle.title}`}
            className="group mb-7 grid overflow-hidden rounded-2xl border border-[#E7E5EF] bg-white shadow-[0_2px_10px_rgba(22,20,45,0.04)] md:grid-cols-[1.18fr_0.92fr]"
          >
            <div className="block min-h-[205px] p-3 sm:min-h-[245px] sm:p-4">
              <BlogArtwork
                label={featuredArticle.artwork}
                bg={featuredArticle.background}
                accent={featuredArticle.accent}
                size="feature"
                className="h-full min-h-[190px] transition-transform duration-300 group-hover:scale-[0.99] sm:min-h-[215px]"
              />
            </div>

            <div className="flex flex-col justify-center px-5 pb-6 pt-2 sm:px-7 sm:py-7">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#5B3DF5]">
                {featuredArticle.category}
                <span className="ml-2 font-medium normal-case tracking-normal text-[#8A8A99]">
                  Featured · {featuredArticle.readingTime}
                </span>
              </p>

              <h2 className="font-serif text-[23px] font-bold leading-[1.13] tracking-[-0.025em] text-[#14141B] transition-colors group-hover:text-[#5B3DF5] sm:text-[27px]">
                {featuredArticle.title}
              </h2>

              <p className="mt-3 text-[13px] leading-[1.6] text-[#666675]">
                {featuredArticle.excerpt}
              </p>

              <div className="mt-4 flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#14141B] text-[9px] font-bold text-white">
                  {featuredArticle.initials}
                </span>

                <span className="text-[11px] font-semibold text-[#3F3F4B]">
                  {featuredArticle.author}
                  <span className="ml-2 font-normal text-[#8A8A99]">
                    · {featuredArticle.date}
                  </span>
                </span>
              </div>
            </div>
          </Link>

          {/* Category Filters and Search */}
          <div className="mb-6 flex flex-col gap-4 border-b border-[#E6E5ED] pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              {blogCategories.map((category) => {
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`rounded-full px-4 py-2 text-[11px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#14141B] text-white'
                        : 'border border-[#D9D8E2] bg-white text-[#3F3F4B] hover:border-[#A9A7B8]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <label className="relative block w-full shrink-0 lg:max-w-[270px]">
              <span className="sr-only">Search articles</span>
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search articles"
                className="h-10 w-full rounded-full border border-[#D9D8E2] bg-white px-4 pr-10 text-[12px] outline-none transition focus:border-[#5B3DF5]"
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[15px] text-[#777787]">
                ⌕
              </span>
            </label>
          </div>

          {/* Blog Cards - Entire card clickable */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <Link
                key={article.id}
                to={`/blog/${article.slug}`}
                aria-label={`Read ${article.title}`}
                className="group block h-full"
              >
                <article className="h-full overflow-hidden rounded-xl border border-[#E7E5EF] bg-white p-2.5 shadow-[0_2px_8px_rgba(22,20,45,0.035)] transition-shadow duration-200 group-hover:shadow-[0_5px_16px_rgba(22,20,45,0.09)]">
                  <BlogArtwork
                    label={article.artwork}
                    bg={article.background}
                    accent={article.accent}
                    className="h-[150px] sm:h-[165px]"
                  />

                  <div className="px-1.5 pb-2 pt-3">
                    <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.13em] text-[#5B3DF5]">
                      {article.category}
                    </p>

                    <h2 className="font-serif text-[17px] font-bold leading-[1.2] tracking-[-0.015em] text-[#14141B] transition-colors group-hover:text-[#5B3DF5]">
                      {article.title}
                    </h2>

                    <p className="mt-2 min-h-[38px] text-[11px] leading-[1.5] text-[#666675]">
                      {article.excerpt}
                    </p>

                    <p className="mt-3 text-[10px] text-[#777787]">
                      {article.author} · {article.date} · {article.readingTime}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* No Results */}
          {filteredArticles.length === 0 && (
            <div className="rounded-xl border border-dashed border-[#D8D6E3] bg-white px-5 py-12 text-center">
              <p className="font-serif text-lg font-bold text-[#14141B]">
                No articles found
              </p>
              <p className="mt-1 text-sm text-[#777787]">
                Try a different search term or category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchTerm('');
                }}
                className="mt-4 text-xs font-bold text-[#5B3DF5] underline underline-offset-4"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Load More */}
          {filteredArticles.length > 0 && (
            <div className="flex flex-col items-center pt-8">
              <button
                type="button"
                onClick={() => setShowEndMessage(true)}
                className="rounded-md border border-[#A8A6B5] bg-transparent px-5 py-2.5 text-[11px] font-semibold text-[#252431] transition-colors hover:border-[#5B3DF5] hover:text-[#5B3DF5]"
              >
                {showEndMessage ? 'You’re all caught up' : 'Load more articles'}
              </button>

              {showEndMessage && (
                <p role="status" className="mt-3 text-[11px] text-[#777787]">
                  These are the latest articles currently included in this frontend preview.
                </p>
              )}
            </div>
          )}

          {/* Newsletter */}
          <section className="mt-9 flex flex-col gap-5 rounded-xl bg-[#17171E] px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <h2 className="font-serif text-[21px] font-bold leading-tight">
                One great guide, every Sunday
              </h2>
              <p className="mt-1 text-[11px] text-[#B9B9C5]">
                Join 48,000 learners. Unsubscribe anytime.
              </p>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="flex w-full gap-2 sm:max-w-[390px]"
            >
              <label className="min-w-0 flex-1">
                <span className="sr-only">Your email address</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="h-10 w-full rounded-md border border-[#D7D5E0] bg-white px-3 text-[11px] text-[#14141B] outline-none focus:border-[#8E78FF]"
                />
              </label>

              <button
                type="submit"
                className="h-10 shrink-0 rounded-md bg-[#5B3DF5] px-4 text-[11px] font-bold text-white transition-colors hover:bg-[#4C2EE5]"
              >
                Subscribe
              </button>
            </form>
          </section>

          {subscriptionMessage && (
            <p role="status" className="mt-3 text-center text-[11px] text-[#666675]">
              {subscriptionMessage}
            </p>
          )}

        </section>
      </main>

      <Footer data={homepageData.footer} />
    </div>
  );
}
