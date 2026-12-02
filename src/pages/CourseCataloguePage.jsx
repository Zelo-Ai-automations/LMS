import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import homepageData from '../data/homepageData.json';
import catalogueData from '../data/courseCatalogueData.json';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CatalogueFiltersSidebar from '../components/CatalogueFiltersSidebar';
import CatalogueCourseRow from '../components/CatalogueCourseRow';
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FilterBarsIcon,
} from '../components/Icons';

const EMPTY_FILTERS = {
  minRating: null,
  duration: [],
  topic: [],
  level: [],
  price: [],
  features: [],
};

export default function CourseCataloguePage() {
  const [searchParams] = useSearchParams();
  const queryText =
    searchParams.get('q') || searchParams.get('category') || catalogueData.defaultQuery;

  const [showFilters, setShowFilters] = useState(true);
  const [sortBy, setSortBy] = useState(catalogueData.sortOptions[0]);
  const [filters, setFilters] = useState(catalogueData.defaultFilters);
  const [currentPage, setCurrentPage] = useState(catalogueData.pagination.currentPage);

  const activeFilterCount = useMemo(() => {
    return (
      filters.duration.length +
      filters.topic.length +
      filters.level.length +
      filters.price.length +
      filters.features.length
    );
  }, [filters]);

  const handleRatingChange = (value) => {
    setFilters((prev) => ({ ...prev, minRating: value }));
  };

  const handleToggleFilterOption = (groupId, value) => {
    setFilters((prev) => {
      const current = prev[groupId] || [];
      const exists = current.includes(value);
      return {
        ...prev,
        [groupId]: exists ? current.filter((item) => item !== value) : [...current, value],
      };
    });
  };

  const handleClearFilters = () => {
    setFilters(EMPTY_FILTERS);
  };

  const filteredAndSortedCourses = useMemo(() => {
    const filtered = catalogueData.courses.filter((course) => {
      if (filters.minRating !== null && course.rating < filters.minRating) return false;
      if (filters.duration.length > 0 && !filters.duration.includes(course.durationBucket)) {
        return false;
      }
      if (
        filters.topic.length > 0 &&
        !filters.topic.some((t) => course.topics.includes(t))
      ) {
        return false;
      }
      if (filters.level.length > 0 && !filters.level.includes(course.level)) return false;
      if (filters.price.length > 0 && !filters.price.includes(course.priceType)) return false;
      if (
        filters.features.length > 0 &&
        !filters.features.every((f) => course.features.includes(f))
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...filtered];
    if (sortBy === 'Highest rated') {
      sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'Price: low to high') {
      sorted.sort((a, b) => a.priceNum - b.priceNum);
    } else if (sortBy === 'Price: high to low') {
      sorted.sort((a, b) => b.priceNum - a.priceNum);
    } else if (sortBy === 'Newest') {
      sorted.reverse();
    }

    return sorted;
  }, [filters, sortBy]);

  const isDefaultState =
    filters.minRating === catalogueData.defaultFilters.minRating &&
    activeFilterCount === catalogueData.defaultFilters.duration.length &&
    filters.duration.every((d) => catalogueData.defaultFilters.duration.includes(d));

  const displayedCount = isDefaultState
    ? catalogueData.totalResultsCount
    : filteredAndSortedCourses.length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9FC] text-[#14141B]">
      <Navbar data={homepageData.navbar} />

      <main className="flex-1">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-8 pb-16">
          {/* Page Heading */}
          <h1 className="font-serif font-bold text-[26px] sm:text-[30px] leading-[1.2] tracking-[-0.02em] text-[#14141B] mb-5">
            {displayedCount} results for &ldquo;{queryText.toLowerCase()}&rdquo;
          </h1>

          {/* Controls Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap items-center gap-3">
              {/* Filter Toggle Button */}
              <button
                type="button"
                onClick={() => setShowFilters((prev) => !prev)}
                className="h-[42px] px-4 rounded-lg bg-white border border-[#D4D4DF] text-[12.5px] font-semibold text-[#14141B] inline-flex items-center gap-2 hover:bg-[#F5F5F9] transition-colors shadow-[0_1px_2px_rgba(16,16,24,0.03)]"
              >
                <FilterBarsIcon className="w-4 h-4 text-[#14141B]" />
                <span>Filter</span>
                {activeFilterCount > 0 && <span>({activeFilterCount})</span>}
              </button>

              {/* Sort Dropdown */}
              <div className="relative h-[42px] min-w-[178px] bg-white border border-[#D4D4DF] rounded-lg px-3.5 flex flex-col justify-center shadow-[0_1px_2px_rgba(16,16,24,0.03)]">
                <span className="text-[10px] text-[#71717F] leading-none">Sort by</span>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                  <span className="text-[12.5px] font-semibold text-[#14141B] leading-tight">
                    {sortBy}
                  </span>
                  <ChevronDownIcon className="w-3.5 h-3.5 text-[#52525E] shrink-0" />
                </div>
                <select
                  aria-label="Sort courses"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                >
                  {catalogueData.sortOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Clear Filters Link */}
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-[12px] font-medium text-[#5B3DF5] underline hover:text-[#4C2EE5] ml-1"
              >
                Clear filters
              </button>
            </div>

            <span className="text-[12px] text-[#71717F]">{displayedCount} results</span>
          </div>

          {/* Main Grid: Filters Sidebar + Course Results */}
          <div
            className={`grid grid-cols-1 gap-5 items-start ${
              showFilters ? 'lg:grid-cols-[240px_1fr]' : 'lg:grid-cols-1'
            }`}
          >
            {showFilters && (
              <CatalogueFiltersSidebar
                ratingsFilter={catalogueData.ratingsFilter}
                filterGroups={catalogueData.filterGroups}
                filters={filters}
                onRatingChange={handleRatingChange}
                onToggleFilterOption={handleToggleFilterOption}
              />
            )}

            {/* Results Card */}
            <div className="bg-white border border-[#E5E5EE] rounded-2xl px-5 sm:px-6 py-2 shadow-[0_1px_3px_rgba(16,16,24,0.04)]">
              {filteredAndSortedCourses.length > 0 ? (
                <div className="divide-y divide-[#ECECF2]">
                  {filteredAndSortedCourses.map((course) => (
                    <CatalogueCourseRow key={course.id} course={course} />
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center">
                  <p className="text-[14px] font-semibold text-[#14141B]">
                    No courses match the selected filters.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="mt-3 text-[12.5px] font-semibold text-[#5B3DF5] underline"
                  >
                    Reset all filters
                  </button>
                </div>
              )}

              {/* Pagination */}
              <div className="border-t border-[#ECECF2] py-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                  className="w-8 h-8 rounded-full border border-[#D4D4DF] text-[#71717F] hover:text-[#14141B] hover:border-[#A8A8B8] flex items-center justify-center transition-colors"
                >
                  <ChevronLeftIcon className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-3.5 text-[12.5px]">
                  {catalogueData.pagination.pages.map((page) => {
                    const isActive = page === currentPage;
                    return (
                      <button
                        key={page}
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        className={
                          isActive
                            ? 'font-bold text-[#14141B] underline underline-offset-4'
                            : 'font-medium text-[#52525E] hover:text-[#14141B]'
                        }
                      >
                        {page}
                      </button>
                    );
                  })}
                  <span className="text-[#8A8A99]">…</span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage(catalogueData.pagination.totalPages)}
                    className={
                      currentPage === catalogueData.pagination.totalPages
                        ? 'font-bold text-[#14141B] underline underline-offset-4'
                        : 'font-medium text-[#52525E] underline underline-offset-4 hover:text-[#14141B]'
                    }
                  >
                    {catalogueData.pagination.totalPages}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((p) => Math.min(catalogueData.pagination.totalPages, p + 1))
                  }
                  aria-label="Next page"
                  className="w-8 h-8 rounded-full border border-[#D4D4DF] text-[#14141B] hover:border-[#A8A8B8] flex items-center justify-center transition-colors"
                >
                  <ChevronRightIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer data={homepageData.footer} />
    </div>
  );
}
