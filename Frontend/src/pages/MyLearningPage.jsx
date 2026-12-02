import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import homepageData from '../data/homepageData.json';
import Navbar from '../components/Navbar';
import LearningCourseCard from '../components/LearningCourseCard';
import {
  categories,
  enrolledCourses,
  learningTabs,
  progressFilters,
  sortOptions,
} from '../data/myLearningData';

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.7">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EmptyTabState({ tab }) {
  const content = {
    'My lists': {
      title: 'Your learning lists will appear here',
      description: 'Create lists to organise courses you want to revisit.',
      action: 'Browse courses',
      to: '/courses',
    },
    Wishlist: {
      title: 'Your wishlist is empty',
      description: 'Save courses you’re interested in and find them here later.',
      action: 'Explore courses',
      to: '/courses',
    },
    'Downloads (PDF)': {
      title: 'No downloaded notes yet',
      description: 'Downloadable course notes and resources will be collected here.',
      action: 'Continue learning',
      to: '/learn/nextjs-15-fullstack',
    },
    Archived: {
      title: 'No archived courses',
      description: 'Courses you archive will be available here.',
      action: 'View all courses',
      to: '/my-learning',
    },
  };

  const selected = content[tab];

  return (
    <div className="rounded-xl border border-dashed border-[#D8D6E3] bg-white px-5 py-14 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFEBFD] text-[#5B3DF5]">
        <ClockIcon />
      </div>
      <h2 className="mt-4 font-serif text-[20px] font-bold text-[#17171E]">
        {selected?.title || 'Nothing to show yet'}
      </h2>
      <p className="mx-auto mt-1 max-w-md text-[12px] leading-relaxed text-[#777787]">
        {selected?.description}
      </p>
      <Link
        to={selected?.to || '/courses'}
        className="mt-5 inline-flex h-9 items-center justify-center rounded-md bg-[#5B3DF5] px-4 text-[11px] font-bold text-white transition-colors hover:bg-[#4C2EE5]"
      >
        {selected?.action || 'Explore courses'}
      </Link>
    </div>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="flex h-[42px] min-w-0 flex-col justify-center rounded-md border border-[#D8D7E1] bg-white px-2.5">
      <span className="text-[9px] font-medium leading-none text-[#777787]">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-0.5 w-full min-w-0 cursor-pointer appearance-none bg-transparent text-[10px] font-medium leading-tight text-[#292834] outline-none"
      >
        {options.map((option) => {
          const item = typeof option === 'string' ? { label: option, value: option } : option;
          return (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          );
        })}
      </select>
    </label>
  );
}

export default function MyLearningPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTab = searchParams.get('tab');
  const activeTab = learningTabs.includes(requestedTab) ? requestedTab : 'All courses';

  const [sortBy, setSortBy] = useState('recent');
  const [categoryFilter, setCategoryFilter] = useState('All categories');
  const [progressFilter, setProgressFilter] = useState('All progress');
  const [instructorFilter, setInstructorFilter] = useState('All instructors');
  const [searchTerm, setSearchTerm] = useState('');
  const [ratings, setRatings] = useState(() =>
    Object.fromEntries(enrolledCourses.map((course) => [course.id, course.rating])),
  );

  const [showReminderSetup, setShowReminderSetup] = useState(false);
  const [reminderDay, setReminderDay] = useState('Monday');
  const [reminderTime, setReminderTime] = useState('19:00');
  const [reminderSaved, setReminderSaved] = useState(false);

  const instructorOptions = useMemo(
    () => ['All instructors', ...new Set(enrolledCourses.map((course) => course.instructor))],
    [],
  );

  const visibleCourses = useMemo(() => {
    let result = [...enrolledCourses];

    if (activeTab === 'Certificates') {
      result = result.filter((course) => course.hasCertificate);
    }

    if (categoryFilter !== 'All categories') {
      result = result.filter((course) => course.category === categoryFilter);
    }

    if (progressFilter === 'Not started') {
      result = result.filter((course) => course.progress === 0);
    } else if (progressFilter === 'In progress') {
      result = result.filter((course) => course.progress > 0 && course.progress < 100);
    } else if (progressFilter === 'Completed') {
      result = result.filter((course) => course.progress === 100);
    }

    if (instructorFilter !== 'All instructors') {
      result = result.filter((course) => course.instructor === instructorFilter);
    }

    const query = searchTerm.trim().toLowerCase();
    if (query) {
      result = result.filter((course) =>
        `${course.title} ${course.instructor} ${course.category}`.toLowerCase().includes(query),
      );
    }

    if (sortBy === 'title-asc') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'title-desc') {
      result.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === 'progress-desc') {
      result.sort((a, b) => b.progress - a.progress);
    } else if (sortBy === 'progress-asc') {
      result.sort((a, b) => a.progress - b.progress);
    } else {
      result.sort((a, b) => b.lastAccessed - a.lastAccessed);
    }

    return result;
  }, [activeTab, categoryFilter, progressFilter, instructorFilter, searchTerm, sortBy]);

  const handleTabChange = (tab) => {
    if (tab === 'All courses') {
      setSearchParams({});
    } else {
      setSearchParams({ tab });
    }
    setSearchTerm('');
  };

  const handleResetFilters = () => {
    setSortBy('recent');
    setCategoryFilter('All categories');
    setProgressFilter('All progress');
    setInstructorFilter('All instructors');
    setSearchTerm('');
  };

  const handleRateCourse = (courseId, rating) => {
    setRatings((previous) => ({ ...previous, [courseId]: rating }));
  };

  const coursesWithRatings = visibleCourses.map((course) => ({
    ...course,
    rating: ratings[course.id] ?? course.rating,
  }));

  const showCourseFilters = activeTab === 'All courses' || activeTab === 'Certificates';

  return (
    <div className="min-h-screen bg-[#F8F8FB] text-[#17171E]">
      <Navbar data={homepageData.navbar} variant="learner" />

      <section className="bg-[#17171E] text-white">
        <div className="mx-auto max-w-[1160px] px-4 pt-5 sm:px-6">
          <h1 className="font-serif text-[25px] font-bold tracking-[-0.025em] sm:text-[28px]">
            My learning
          </h1>
          <nav
            aria-label="My learning sections"
            className="mt-3 flex gap-6 overflow-x-auto"
          >
            {learningTabs.map((tab) => {
              const isActive = activeTab === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleTabChange(tab)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative shrink-0 pb-3 text-[11px] font-semibold transition-colors ${
                    isActive ? 'text-white' : 'text-[#A9A8B3] hover:text-white'
                  }`}
                >
                  {tab}
                  {isActive && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-white" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      <main className="mx-auto max-w-[1160px] px-4 pb-16 pt-5 sm:px-6">
        {showCourseFilters && (
          <>
            <section className="rounded-xl border border-[#E7E5EF] bg-white px-4 py-4 shadow-[0_2px_10px_rgba(22,20,45,0.035)] sm:px-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFEBFD] text-[#5B3DF5]">
                    <ClockIcon />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-[12px] font-bold text-[#252431]">
                      Schedule learning time
                    </h2>
                    <p className="mt-1 text-[10px] leading-[1.5] text-[#777787]">
                      Learners who set reminders are 3× more likely to finish. You’re on a 12-day streak — keep it going.
                    </p>
                    {reminderSaved && (
                      <p role="status" className="mt-1 text-[10px] font-semibold text-[#2F7D63]">
                        Reminder set for {reminderDay} at {reminderTime}.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                  <div className="min-w-[128px]">
                    <p className="mb-1.5 text-right text-[9px] font-semibold text-[#555463]">
                      Weekly goal: 4 of 5 hours
                    </p>
                    <div
                      className="h-1.5 overflow-hidden rounded-full bg-[#EAE9F0]"
                      role="progressbar"
                      aria-label="Weekly learning goal"
                      aria-valuemin={0}
                      aria-valuemax={5}
                      aria-valuenow={4}
                    >
                      <div className="h-full w-4/5 rounded-full bg-[#6A49E8]" />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowReminderSetup((show) => !show)}
                    className="h-9 shrink-0 rounded-md bg-[#17171E] px-4 text-[10px] font-bold text-white transition-colors hover:bg-[#34333D]"
                  >
                    {showReminderSetup ? 'Close' : 'Get started'}
                  </button>
                </div>
              </div>

              {showReminderSetup && (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    setReminderSaved(true);
                    setShowReminderSetup(false);
                  }}
                  className="mt-4 flex flex-col gap-3 border-t border-[#ECEBF1] pt-4 sm:flex-row sm:items-end"
                >
                  <label className="flex flex-1 flex-col gap-1 text-[10px] font-semibold text-[#555463]">
                    Reminder day
                    <select
                      value={reminderDay}
                      onChange={(event) => setReminderDay(event.target.value)}
                      className="h-9 rounded-md border border-[#D8D7E1] bg-white px-2 text-[11px] font-normal text-[#292834] outline-none focus:border-[#5B3DF5]"
                    >
                      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                        <option key={day} value={day}>{day}</option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-1 flex-col gap-1 text-[10px] font-semibold text-[#555463]">
                    Reminder time
                    <input
                      type="time"
                      value={reminderTime}
                      onChange={(event) => setReminderTime(event.target.value)}
                      className="h-9 rounded-md border border-[#D8D7E1] bg-white px-2 text-[11px] font-normal text-[#292834] outline-none focus:border-[#5B3DF5]"
                    />
                  </label>
                  <button
                    type="submit"
                    className="h-9 rounded-md bg-[#5B3DF5] px-4 text-[10px] font-bold text-white transition-colors hover:bg-[#4C2EE5]"
                  >
                    Save reminder
                  </button>
                </form>
              )}
            </section>

            <section className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-end">
              <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-4">
                <FilterSelect
                  label="Sort by"
                  value={sortBy}
                  onChange={setSortBy}
                  options={sortOptions}
                />
                <FilterSelect
                  label="Categories"
                  value={categoryFilter}
                  onChange={setCategoryFilter}
                  options={categories}
                />
                <FilterSelect
                  label="Progress"
                  value={progressFilter}
                  onChange={setProgressFilter}
                  options={progressFilters}
                />
                <FilterSelect
                  label="Instructor"
                  value={instructorFilter}
                  onChange={setInstructorFilter}
                  options={instructorOptions}
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="shrink-0 text-[11px] font-semibold text-[#5B3DF5] underline underline-offset-2 hover:text-[#4027CB]"
                >
                  Reset
                </button>
                <label className="relative block min-w-0 flex-1 lg:w-[235px] lg:flex-none">
                  <span className="sr-only">Search my courses</span>
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search my courses"
                    className="h-[42px] w-full rounded-md border border-[#D8D7E1] bg-white px-3 pr-10 text-[10px] text-[#292834] outline-none placeholder:text-[#92919D] focus:border-[#5B3DF5]"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[15px] text-[#6C6B79]">
                    ⌕
                  </span>
                </label>
              </div>
            </section>
          </>
        )}

        {activeTab === 'All courses' || activeTab === 'Certificates' ? (
          coursesWithRatings.length > 0 ? (
            <>
              <p className="mb-2 mt-5 text-[10px] text-[#777787]">
                {coursesWithRatings.length} {activeTab === 'Certificates' ? 'certificates' : 'courses'}
              </p>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {coursesWithRatings.map((course) => (
                  <LearningCourseCard
                    key={course.id}
                    course={course}
                    onRate={handleRateCourse}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-[#D8D6E3] bg-white px-5 py-12 text-center">
              <h2 className="font-serif text-lg font-bold text-[#17171E]">
                No matching courses
              </h2>
              <p className="mt-1 text-[11px] text-[#777787]">
                Try changing your filters or search term.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 text-[11px] font-bold text-[#5B3DF5] underline underline-offset-2"
              >
                Reset filters
              </button>
            </div>
          )
        ) : (
          <div className="mt-5">
            <EmptyTabState tab={activeTab} />
          </div>
        )}
      </main>
    </div>
  );
}
