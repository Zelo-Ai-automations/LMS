import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AwardIcon, DocumentIcon, PlayIcon, SearchIcon, StarIcon } from './Icons';

export default function HeroSection({ data, stats }) {
  const [heroQuery, setHeroQuery] = useState('');
  const navigate = useNavigate();

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const trimmed = heroQuery.trim();
    navigate(trimmed ? `/courses?q=${encodeURIComponent(trimmed)}` : '/courses');
  };

  return (
    <section className="hero-dot-bg pt-12 pb-10 border-b border-[#ECECF2]/60">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6">
            {/* Announcement Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E5E5EF] px-2.5 py-1 shadow-[0_1px_3px_rgba(16,16,24,0.05)] mb-6">
              <span className="rounded-full bg-[#5B3DF5] text-white text-[10px] font-bold tracking-wide px-2 py-0.5 uppercase">
                {data.announcementTag}
              </span>
              <span className="text-[12px] font-medium text-[#4A4A57] pr-1">
                {data.announcementText}
              </span>
            </div>

            {/* Serif Headline */}
            <h1 className="font-serif font-bold text-[40px] sm:text-[50px] leading-[1.06] tracking-[-0.02em] text-[#14141B] mb-5">
              {data.headlineLine1}
              <br />
              {data.headlineLine2Prefix}{' '}
              <span className="text-[#5B3DF5]">{data.headlineHighlight}</span>
            </h1>

            {/* Subtitle */}
            <p className="text-[15px] leading-[1.6] text-[#52525E] max-w-[465px] mb-7">
              {data.description}
            </p>

            {/* Search Input Box */}
            <form
              onSubmit={handleHeroSearch}
              className="bg-white border border-[#DFDFE8] rounded-xl p-1.5 flex items-center shadow-sm max-w-[475px] mb-4"
            >
              <div className="flex items-center gap-2.5 flex-1 pl-3">
                <SearchIcon className="w-4 h-4 text-[#8A8A99] shrink-0" />
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder={data.searchPlaceholder}
                  className="w-full text-[13.5px] text-[#14141B] placeholder:text-[#8A8A99] focus:outline-none bg-transparent"
                />
              </div>
              <button
                type="submit"
                className="bg-[#5B3DF5] hover:bg-[#4C2EE5] text-white text-[13px] font-semibold px-5 py-2.5 rounded-lg transition-colors shrink-0"
              >
                {data.searchButtonText}
              </button>
            </form>

            {/* Popular Tags */}
            <div className="flex flex-wrap items-center gap-2 mb-7">
              <span className="text-[12px] text-[#71717F] mr-0.5">{data.popularLabel}</span>
              {data.popularTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => navigate(`/courses?q=${encodeURIComponent(tag)}`)}
                  className="bg-white border border-[#E4E4ED] hover:border-[#C8C8D8] rounded-md px-2.5 py-1 text-[12px] font-medium text-[#272732] transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-3.5">
              <div className="flex items-center">
                {data.avatars.map((avatar) => (
                  <span
                    key={avatar.initials}
                    style={{ backgroundColor: avatar.bgColor }}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[11px] font-bold text-white -ml-2 first:ml-0 shadow-[0_1px_3px_rgba(16,16,24,0.05)]"
                  >
                    {avatar.initials}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center text-[#D98A2B]">
                    {[...Array(5)].map((_, idx) => (
                      <StarIcon key={idx} className="w-3.5 h-3.5" />
                    ))}
                  </div>
                  <span className="text-[12.5px] font-bold text-[#14141B]">
                    {data.ratingSummary}
                  </span>
                </div>
                <p className="text-[11.5px] text-[#71717F]">{data.reviewsCount}</p>
              </div>
            </div>
          </div>

          {/* Right Preview Mockup */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[470px] py-8 px-4 sm:px-6">
              {/* Background Soft Lavender Block */}
              <div className="absolute inset-x-10 inset-y-2 rounded-3xl bg-[#E9E4FA]" />

              {/* Top-right Peach Circle Accent */}
              <div className="absolute -right-1 top-6 w-28 h-28 rounded-full bg-[#F7CBB8]" />

              {/* Top-Right Floating Certificate Card */}
              <div className="relative z-20 flex justify-end mb-[-16px] mr-2">
                <div className="bg-white border border-[#ECECF3] rounded-xl px-3.5 py-2 shadow-md inline-flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
                    <AwardIcon className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold text-[#14141B] leading-tight">
                      {data.previewCard.certificate.title}
                    </p>
                    <p className="text-[10px] text-[#71717F] leading-tight mt-0.5">
                      {data.previewCard.certificate.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Main Video Player Card */}
              <div className="relative z-10 bg-white border border-[#E8E8F0] rounded-2xl p-3.5 shadow-xl">
                <div className="bg-[#16161D] rounded-xl h-[196px] relative p-4 flex flex-col justify-between overflow-hidden">
                  {/* Code Snippet */}
                  <pre className="font-mono text-[11px] leading-[1.55] text-[#D8D8E6]">
                    <code>
                      <span className="text-[#9D8CFF]">export default function</span>{' '}
                      <span className="text-[#F4F4FA]">Page() {'{'}</span>
                      {'\n'}
                      {'  '}
                      <span className="text-[#9D8CFF]">return</span>{' '}
                      <span className="text-[#C3C3D4]">&lt;CourseGrid /&gt;;</span>
                      {'\n'}
                      {'}'}
                    </code>
                  </pre>

                  {/* Centered White Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => navigate('/learn/nextjs-15-fullstack')}
                      aria-label="Preview course player"
                      className="w-12 h-12 rounded-full bg-white text-[#14141B] flex items-center justify-center shadow-lg hover:scale-105 transition-transform pl-0.5"
                    >
                      <PlayIcon className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Video Progress Bar */}
                  <div className="w-full h-1 bg-[#2D2D39] rounded-full overflow-hidden mt-auto">
                    <div
                      className="h-full bg-[#5B3DF5] rounded-full"
                      style={{ width: `${data.previewCard.progress}%` }}
                    />
                  </div>
                </div>

                {/* Video Card Caption Footer */}
                <div className="pt-3 px-0.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[12.5px] font-bold text-[#14141B]">
                      {data.previewCard.lectureTitle}
                    </p>
                    <p className="text-[11px] text-[#71717F]">
                      {data.previewCard.courseTitle}
                    </p>
                  </div>
                  <span className="text-[12px] font-bold text-[#5B3DF5] shrink-0">
                    {data.previewCard.progress}%
                  </span>
                </div>
              </div>

              {/* Bottom Floating Cards Row */}
              <div className="relative z-20 flex items-center justify-between mt-3 px-1">
                {/* Dark Streak Pill */}
                <div className="bg-[#16161D] text-white rounded-xl px-3.5 py-2 shadow-lg inline-flex items-center gap-2.5">
                  <span className="text-[14px] font-bold">{data.previewCard.streak.days}</span>
                  <div className="text-[10px] text-[#D4D4DF] leading-tight">
                    <p>{data.previewCard.streak.line1}</p>
                    <p>{data.previewCard.streak.line2}</p>
                  </div>
                </div>

                {/* PDF Notes Pill */}
                <div className="bg-white border border-[#ECECF3] rounded-xl px-3.5 py-2 shadow-md inline-flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#FFEDD5] text-[#C2410C] flex items-center justify-center shrink-0">
                    <DocumentIcon className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold text-[#14141B] leading-tight">
                      {data.previewCard.notes.title}
                    </p>
                    <p className="text-[10px] text-[#71717F] leading-tight mt-0.5">
                      {data.previewCard.notes.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-10">
          <div className="bg-white border border-[#E6E6EE] rounded-2xl grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#ECECF3] shadow-[0_1px_3px_rgba(16,16,24,0.05)]">
            {stats.items.map((stat) => (
              <div key={stat.label} className="px-6 py-5">
                <p className="text-[22px] font-bold tracking-tight text-[#14141B]">
                  {stat.value}
                </p>
                <p className="text-[12px] text-[#71717F] mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="text-[10.5px] text-[#8A8A99] mt-2.5">{stats.footnote}</p>
        </div>
      </div>
    </section>
  );
}
