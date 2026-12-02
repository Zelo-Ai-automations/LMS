import { useState } from 'react';
import CourseCard from './CourseCard';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

export default function LearnersViewingSection({ data }) {
  const [startIndex, setStartIndex] = useState(0);
  const total = data.courses.length;
  const visibleCount = 4;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visibleCourses = Array.from({ length: Math.min(visibleCount, total) }, (_, idx) => {
    return data.courses[(startIndex + idx) % total];
  });

  return (
    <section className="py-12">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-serif font-bold text-[26px] sm:text-[30px] leading-[1.15] tracking-[-0.02em] text-[#14141B]">
            {data.title}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous courses"
              className="w-8 h-8 rounded-full bg-white border border-[#D4D4DF] text-[#14141B] flex items-center justify-center hover:bg-[#F4F4F8] transition-colors"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next courses"
              className="w-8 h-8 rounded-full bg-[#14141B] text-white flex items-center justify-center hover:bg-[#2A2A36] transition-colors"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
