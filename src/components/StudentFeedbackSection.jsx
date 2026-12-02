import { useState } from 'react';
import { StarIcon } from './Icons';

function BreakdownStars({ filledCount }) {
  return (
    <div className="flex items-center gap-0.5 shrink-0">
      {[1, 2, 3, 4, 5].map((starIndex) => (
        <StarIcon
          key={starIndex}
          className={`w-3 h-3 ${
            starIndex <= filledCount ? 'text-[#D98A2B]' : 'text-[#DEDEE8]'
          }`}
        />
      ))}
    </div>
  );
}

export default function StudentFeedbackSection({ feedback }) {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const visibleReviews = showAllReviews ? feedback.reviews : feedback.reviews.slice(0, 2);

  return (
    <section className="mt-10">
      <h2 className="font-serif font-bold text-[22px] text-[#14141B] mb-4">
        Student feedback
      </h2>

      {/* Average Score & Progress Bars */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
        <div className="text-center shrink-0 pr-2">
          <p className="text-[48px] font-bold leading-none tracking-tight text-[#784308]">
            {feedback.averageRating.toFixed(1)}
          </p>
          <div className="flex items-center justify-center gap-0.5 text-[#D98A2B] mt-2">
            {[...Array(5)].map((_, idx) => (
              <StarIcon key={idx} className="w-3.5 h-3.5" />
            ))}
          </div>
          <p className="text-[11.5px] font-bold text-[#854D0E] mt-1">Course rating</p>
        </div>

        <div className="flex-1 w-full space-y-2">
          {feedback.breakdown.map((row) => (
            <div key={row.stars} className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-[#D5D5DF] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#52525E] rounded-full"
                  style={{ width: `${row.percent}%` }}
                />
              </div>
              <BreakdownStars filledCount={row.stars} />
              <span className="text-[11.5px] font-medium text-[#5B3DF5] underline min-w-[28px] text-right">
                {row.percent}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#ECECF2]">
        {visibleReviews.map((review) => (
          <div key={review.name}>
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-9 h-9 rounded-full bg-[#14141B] text-white text-[12px] font-bold flex items-center justify-center shrink-0">
                {review.initials}
              </span>
              <div>
                <p className="text-[13px] font-bold text-[#14141B] leading-tight">
                  {review.name}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <BreakdownStars filledCount={review.rating} />
                  <span className="text-[11px] text-[#71717F]">{review.timeAgo}</span>
                </div>
              </div>
            </div>
            <p className="text-[12.5px] leading-[1.55] text-[#3F3F4B]">{review.comment}</p>
          </div>
        ))}
      </div>

      {/* Show All Reviews Button */}
      {feedback.reviews.length > 2 && (
        <button
          type="button"
          onClick={() => setShowAllReviews((prev) => !prev)}
          className="mt-6 px-5 h-10 rounded-lg border border-[#14141B] bg-white hover:bg-[#F5F5F9] text-[12.5px] font-semibold text-[#14141B] transition-colors"
        >
          {showAllReviews ? 'Show fewer reviews' : 'Show all reviews'}
        </button>
      )}
    </section>
  );
}
