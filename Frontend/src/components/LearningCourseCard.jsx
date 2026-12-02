import { Link } from 'react-router-dom';

function RatingStars({ value, onRate, courseTitle }) {
  return (
    <div className="flex items-center gap-[2px]" aria-label={value ? `Your rating: ${value} out of 5` : 'Leave a rating'}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onRate(star)}
          aria-label={`Rate ${courseTitle} ${star} out of 5 stars`}
          title={`Rate ${star} out of 5`}
          className={`text-[13px] leading-none transition-transform hover:scale-110 ${
            star <= value ? 'text-[#C78324]' : 'text-[#D7D7E1]'
          }`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default function LearningCourseCard({ course, onRate }) {
  const isCompleted = course.progress === 100;
  const isNotStarted = course.progress === 0;
  const coursePath = course.cardPath || `/learn/${course.id}`;

  return (
    <article className="min-w-0 rounded-xl border border-[#E7E5EF] bg-white p-2.5 shadow-[0_2px_8px_rgba(22,20,45,0.035)] transition-shadow hover:shadow-[0_5px_16px_rgba(22,20,45,0.08)]">
      <Link to={coursePath} className="group block">
        <div
          className="relative flex h-[116px] items-end justify-between overflow-hidden rounded-lg p-3 sm:h-[126px]"
          style={{ backgroundColor: course.thumbnail.bg }}
        >
          <div className="absolute left-[12%] top-[17%] h-[66%] w-[48%] rounded-md bg-white shadow-[0_4px_12px_rgba(20,20,30,0.12)]" />
          <span
            className="relative z-10 ml-auto select-none font-serif text-[25px] font-bold leading-none tracking-tight"
            style={{ color: course.thumbnail.accent }}
          >
            {course.thumbnail.symbol}
          </span>
        </div>

        <h2 className="mt-2 line-clamp-2 min-h-[34px] text-[11.5px] font-bold leading-[1.35] text-[#17171E] transition-colors group-hover:text-[#5B3DF5] sm:text-[12px]">
          {course.title}
        </h2>
        <p className="mt-1 truncate text-[10px] text-[#777787]">
          {course.instructor}
        </p>

        {isCompleted ? (
          <p className="mt-2 min-h-[17px] text-[10px] font-semibold text-[#3F3F4B]">
            Completed · Certificate ready
          </p>
        ) : isNotStarted ? (
          <p className="mt-2 min-h-[17px] text-[10px] font-bold tracking-[0.04em] text-[#5B3DF5]">
            START COURSE
          </p>
        ) : (
          <div className="mt-2">
            <div className="mb-1 flex items-center justify-between text-[9.5px] text-[#555463]">
              <span>{course.progress}% complete</span>
            </div>
            <div
              className="h-[3px] overflow-hidden rounded-full bg-[#E9E8EF]"
              role="progressbar"
              aria-label={`${course.title} progress`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={course.progress}
            >
              <div
                className="h-full rounded-full bg-[#6A49E8]"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        )}
      </Link>

      <div className="mt-1.5 flex min-h-[20px] items-center justify-between gap-1">
        <span className="text-[9px] text-[#8A8997]">
          {course.rating > 0 ? 'Your rating' : 'Leave a rating'}
        </span>
        <RatingStars
          value={course.rating}
          onRate={(rating) => onRate(course.id, rating)}
          courseTitle={course.title}
        />
      </div>
    </article>
  );
}
