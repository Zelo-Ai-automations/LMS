import { Link } from 'react-router-dom';
import { ChevronRightIcon, DynamicIcon } from './Icons';

export default function CategoriesSection({ data }) {
  return (
    <section className="py-6">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <span className="inline-block rounded-full bg-[#EFEBFD] text-[#5B3DF5] text-[10px] font-bold tracking-wider px-2.5 py-1 uppercase mb-3">
          {data.eyebrow}
        </span>
        <h2 className="font-serif font-bold text-[28px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#14141B] mb-6">
          {data.title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {data.items.map((item) => (
            <Link
              key={item.name}
              to={`/courses?category=${encodeURIComponent(item.name)}`}
              className="group bg-white border border-[#E5E5EE] rounded-xl px-4 py-3.5 flex items-center justify-between hover:shadow-sm hover:border-[#D4D4E2] transition-all"
            >
              <div className="flex items-center gap-3.5">
                <span
                  style={{ backgroundColor: item.iconBg, color: item.iconColor }}
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                >
                  <DynamicIcon name={item.icon} className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[13.5px] font-bold text-[#14141B] group-hover:text-[#5B3DF5] transition-colors">
                    {item.name}
                  </p>
                  <p className="text-[11.5px] text-[#71717F]">{item.coursesCount}</p>
                </div>
              </div>
              <ChevronRightIcon className="w-4 h-4 text-[#8A8A99] group-hover:text-[#14141B] transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
