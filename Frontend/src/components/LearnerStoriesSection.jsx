import { Link } from 'react-router-dom';
import { StarIcon } from './Icons';

export default function LearnerStoriesSection({ data }) {
  return (
    <section className="py-12">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <span className="inline-block rounded-full bg-[#EFEBFD] text-[#5B3DF5] text-[10px] font-bold tracking-wider px-2.5 py-1 uppercase mb-3">
          {data.eyebrow}
        </span>
        <h2 className="font-serif font-bold text-[28px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#14141B] mb-7">
          {data.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.stories.map((story) => (
            <div
              key={story.name}
              className="bg-white border border-[#E5E5EE] rounded-2xl p-6 flex flex-col justify-between shadow-[0_1px_3px_rgba(16,16,24,0.05)]"
            >
              <div>
                <div className="flex items-center text-[#D98A2B] mb-3.5">
                  {[...Array(5)].map((_, idx) => (
                    <StarIcon key={idx} className="w-3.5 h-3.5" />
                  ))}
                </div>
                <p className="text-[13.5px] font-semibold leading-[1.55] text-[#14141B]">
                  {story.quote}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 mt-6 pt-1">
                <div className="flex items-center gap-2.5">
                  <span
                    style={{ backgroundColor: story.avatarBg }}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                  >
                    {story.initials}
                  </span>
                  <div>
                    <p className="text-[12px] font-bold text-[#14141B] leading-tight">
                      {story.name}
                    </p>
                    <p className="text-[11px] text-[#71717F] leading-tight mt-0.5">
                      {story.role}
                    </p>
                  </div>
                </div>

                <Link
                  to={`/courses/${story.courseId}`}
                  className="text-[11.5px] font-semibold text-[#5B3DF5] hover:underline shrink-0"
                >
                  View course
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="text-[10.5px] text-[#8A8A99] mt-3.5">{data.footnote}</p>
      </div>
    </section>
  );
}
