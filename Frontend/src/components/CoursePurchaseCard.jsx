import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AwardIcon,
  DocumentIcon,
  HeartIcon,
  InfinityIcon,
  MonitorPlayIcon,
  PhoneIcon,
  PlayIcon,
  QuizCircleIcon,
} from './Icons';

const INCLUDE_ICON_MAP = {
  video: MonitorPlayIcon,
  document: DocumentIcon,
  quiz: QuizCircleIcon,
  phone: PhoneIcon,
  infinity: InfinityIcon,
  award: AwardIcon,
};

export default function CoursePurchaseCard({ course }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const navigate = useNavigate();

  return (
    <aside className="bg-white border border-[#E5E5EE] rounded-2xl overflow-hidden shadow-lg lg:sticky lg:top-20">
      {/* Preview Video Header */}
      <div className="relative h-[168px] bg-gradient-to-b from-[#ECE8FA] via-[#CCC8DD] to-[#575765] p-4 flex flex-col justify-between">
        <div className="flex justify-end">
          <span className="font-serif font-bold text-[24px] text-[#5B3DF5] leading-none select-none">
            {course.thumbSymbol}
          </span>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/learn/${course.id}`)}
          aria-label="Preview this course"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-[#14141B] flex items-center justify-center shadow-lg hover:scale-105 transition-transform pl-0.5"
        >
          <PlayIcon className="w-5 h-5" />
        </button>

        <p className="text-center text-[12px] font-semibold text-white drop-shadow-xs">
          Preview this course
        </p>
      </div>

      {/* Purchase Body */}
      <div className="p-5">
        {/* Price */}
        <div className="flex items-baseline gap-2.5">
          <span className="text-[24px] font-bold tracking-tight text-[#14141B]">
            {course.price}
          </span>
          <span className="text-[13.5px] text-[#8A8A99] line-through">
            {course.originalPrice}
          </span>
          <span className="text-[13px] font-medium text-[#52525E]">{course.discount}</span>
        </div>

        <p className="text-[11.5px] text-[#B91C1C] mt-1">
          <span className="font-bold">{course.urgencyNotePrefix}</span> {course.urgencyNoteSuffix}
        </p>

        {/* CTA Buttons */}
        <div className="mt-3.5 space-y-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAddedToCart((prev) => !prev)}
              className="flex-1 h-10 rounded-lg bg-[#5B3DF5] hover:bg-[#4C2EE5] text-white text-[13px] font-semibold transition-colors"
            >
              {addedToCart ? 'Added to cart' : 'Add to cart'}
            </button>
            <button
              type="button"
              onClick={() => setWishlisted((prev) => !prev)}
              aria-label="Add to wishlist"
              className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors ${
                wishlisted
                  ? 'border-[#5B3DF5] text-[#5B3DF5] bg-[#EFEBFD]'
                  : 'border-[#D4D4DF] text-[#14141B] hover:bg-[#F5F5F9]'
              }`}
            >
              <HeartIcon className="w-4 h-4" filled={wishlisted} />
            </button>
          </div>

          <Link
            to={`/learn/${course.id}`}
            className="w-full h-10 rounded-lg border border-[#14141B] bg-white hover:bg-[#F5F5F9] text-[13px] font-semibold text-[#14141B] flex items-center justify-center transition-colors"
          >
            Buy now
          </Link>
        </div>

        <p className="text-[10.5px] text-[#71717F] text-center mt-3">
          {course.guaranteeText}
        </p>

        {/* Course Includes */}
        <div className="mt-5">
          <h3 className="text-[12px] font-bold text-[#14141B] mb-2.5">
            This course includes:
          </h3>
          <ul className="space-y-2">
            {course.includes.map((item) => {
              const Icon = INCLUDE_ICON_MAP[item.icon] || MonitorPlayIcon;
              return (
                <li
                  key={item.text}
                  className="flex items-center gap-2.5 text-[11.5px] text-[#3F3F4B]"
                >
                  <Icon className="w-3.5 h-3.5 text-[#52525E] shrink-0" />
                  <span>{item.text}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Bottom Utility Links */}
        <div className="mt-5 pt-3 flex items-center justify-between text-[11.5px] font-semibold text-[#14141B]">
          <button type="button" className="underline hover:text-[#5B3DF5] transition-colors">
            Share
          </button>
          <button type="button" className="underline hover:text-[#5B3DF5] transition-colors">
            Gift this course
          </button>
          <button type="button" className="underline hover:text-[#5B3DF5] transition-colors">
            Apply coupon
          </button>
        </div>
      </div>
    </aside>
  );
}
