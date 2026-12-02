import { Link } from 'react-router-dom';
import { StarIcon } from './Icons';

const BADGE_STYLES = {
  yellow: 'bg-[#F5EFA8] text-[#5C4D0C]',
  peach: 'bg-[#F6D6CC] text-[#8A341C]',
  mint: 'bg-[#BEE9DD] text-[#195C49]',
};

export default function CourseCard({ course }) {
  const { id, title, instructor, rating, reviews, meta, price, originalPrice, badge, thumb } =
    course;

  return (
    <Link
      to={`/courses/${id}`}
      className="group bg-white border border-[#E6E6EE] rounded-2xl p-3.5 hover:shadow-md hover:border-[#D4D4E2] transition-all flex flex-col justify-between"
    >
      <div>
        {/* Pastel Thumbnail Illustration */}
        <div
          style={{ backgroundColor: thumb.bg }}
          className="rounded-xl h-[108px] px-3.5 py-3 flex items-center justify-between mb-3.5 overflow-hidden"
        >
          {/* Mini Slide / Window Card */}
          <div className="bg-white rounded-md shadow-[0_1px_3px_rgba(16,16,24,0.05)] w-[58%] h-[74px] p-2.5 flex flex-col justify-start gap-1.5">
            <span
              style={{ backgroundColor: thumb.barColor }}
              className="w-8 h-1 rounded-full block mb-0.5"
            />
            <span className="w-full h-1.5 rounded-full bg-[#ECECF3] block" />
            <span className="w-4/5 h-1.5 rounded-full bg-[#ECECF3] block" />
            <span className="w-3/5 h-1.5 rounded-full bg-[#F2F2F7] block" />
          </div>

          {/* Course Symbol */}
          <span
            style={{ color: thumb.accent }}
            className="font-serif font-bold text-[22px] tracking-tight pr-1 select-none"
          >
            {thumb.symbol}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[13.5px] font-bold leading-[1.35] text-[#14141B] group-hover:text-[#5B3DF5] transition-colors line-clamp-2 min-h-[37px]">
          {title}
        </h3>

        {/* Instructor */}
        <p className="text-[11.5px] text-[#71717F] mt-1">{instructor}</p>

        {/* Rating Row */}
        <div className="flex items-center gap-1 mt-1.5">
          <span className="text-[12px] font-bold text-[#14141B]">{rating.toFixed(1)}</span>
          <div className="flex items-center text-[#D98A2B]">
            {[...Array(5)].map((_, idx) => (
              <StarIcon key={idx} className="w-3 h-3" />
            ))}
          </div>
          <span className="text-[11px] text-[#71717F]">({reviews})</span>
        </div>

        {/* Metadata */}
        <p className="text-[10.5px] text-[#71717F] mt-1 truncate">{meta}</p>
      </div>

      {/* Price & Badge */}
      <div className="mt-2.5">
        <div className="flex items-baseline gap-2">
          <span className="text-[14px] font-bold text-[#14141B]">{price}</span>
          <span className="text-[11.5px] text-[#9A9AA8] line-through">{originalPrice}</span>
        </div>

        {badge && (
          <span
            className={`mt-2 inline-block text-[10.5px] font-semibold px-2 py-0.5 rounded-md ${
              BADGE_STYLES[badge.variant] || BADGE_STYLES.yellow
            }`}
          >
            {badge.text}
          </span>
        )}
      </div>
    </Link>
  );
}
