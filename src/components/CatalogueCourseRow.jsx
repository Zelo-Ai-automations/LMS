import { Link } from 'react-router-dom';
import { StarIcon } from './Icons';

const BADGE_STYLES = {
  yellow: 'bg-[#F5EFA8] text-[#5C4D0C]',
  peach: 'bg-[#F6D6CC] text-[#8A341C]',
  mint: 'bg-[#BEE9DD] text-[#195C49]',
};

export default function CatalogueCourseRow({ course }) {
  const {
    id,
    title,
    description,
    instructor,
    rating,
    reviews,
    meta,
    price,
    originalPrice,
    badge,
    thumb,
  } = course;

  return (
    <Link
      to={`/courses/${id}`}
      className="group py-5 flex flex-col sm:flex-row items-start gap-5 transition-colors"
    >
      {/* Left Pastel Thumbnail */}
      <div
        style={{ backgroundColor: thumb.bg }}
        className="w-full sm:w-[214px] h-[118px] rounded-xl p-3 flex items-center justify-between shrink-0 overflow-hidden"
      >
        <div className="bg-white rounded-md shadow-[0_1px_3px_rgba(16,16,24,0.06)] w-[60%] h-[82px]" />
        <span
          style={{ color: thumb.accent }}
          className="font-serif font-bold text-[24px] tracking-tight self-end leading-none pr-1 select-none"
        >
          {thumb.symbol}
        </span>
      </div>

      {/* Middle Course Info */}
      <div className="flex-1 min-w-0">
        <h3 className="text-[14.5px] font-bold leading-[1.35] text-[#14141B] group-hover:text-[#5B3DF5] transition-colors">
          {title}
        </h3>
        <p className="text-[12.5px] text-[#52525E] leading-[1.45] mt-1">{description}</p>
        <p className="text-[11.5px] text-[#71717F] mt-1">{instructor}</p>

        {/* Rating Row */}
        <div className="flex items-center gap-1 mt-1">
          <span className="text-[12px] font-bold text-[#14141B]">{rating.toFixed(1)}</span>
          <div className="flex items-center text-[#D98A2B]">
            {[...Array(5)].map((_, idx) => (
              <StarIcon key={idx} className="w-3 h-3" />
            ))}
          </div>
          <span className="text-[11px] text-[#71717F]">({reviews})</span>
        </div>

        <p className="text-[11px] text-[#71717F] mt-1">{meta}</p>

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

      {/* Right Price Column */}
      <div className="sm:text-right shrink-0 sm:pl-4">
        <p className="text-[15px] font-bold text-[#14141B] leading-tight">{price}</p>
        <p className="text-[11.5px] text-[#9A9AA8] line-through mt-0.5">{originalPrice}</p>
      </div>
    </Link>
  );
}
