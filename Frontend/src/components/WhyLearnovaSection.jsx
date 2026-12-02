import { Link } from 'react-router-dom';
import { DynamicIcon } from './Icons';

export default function WhyLearnovaSection({ data }) {
  const { featured, cards } = data;
  const firstRowSideCard = cards[0];
  const bottomRowCards = cards.slice(1);

  return (
    <section className="py-12">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <div className="text-center mb-9">
          <span className="inline-block rounded-full bg-[#EFEBFD] text-[#5B3DF5] text-[10px] font-bold tracking-wider px-2.5 py-1 uppercase mb-3">
            {data.eyebrow}
          </span>
          <h2 className="font-serif font-bold text-[28px] sm:text-[34px] leading-[1.15] tracking-[-0.02em] text-[#14141B]">
            {data.title}
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Dark Featured Card (2 columns) */}
          <div className="lg:col-span-2 bg-[#14141B] rounded-2xl p-7 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-[270px]">
              <h3 className="font-serif font-bold text-[24px] leading-[1.2] tracking-[-0.01em] text-white">
                {featured.title}
              </h3>
              <p className="text-[12.5px] leading-[1.6] text-[#B4B4C2] mt-3">
                {featured.description}
              </p>
              <Link
                to={featured.ctaLink}
                className="inline-flex items-center justify-center bg-white text-[#14141B] text-[12.5px] font-semibold px-4 py-2 rounded-lg mt-5 hover:bg-[#F2F2F7] transition-colors"
              >
                {featured.ctaText}
              </Link>
            </div>

            {/* Embedded Mini Dark Syllabus Panel */}
            <div className="w-full md:w-[320px] bg-[#1E1E27] border border-[#2D2D3A] rounded-xl p-4 shrink-0">
              <p className="text-[11px] font-semibold text-white mb-2.5">
                {featured.syllabusHeader}
              </p>
              <div className="space-y-1.5">
                {featured.syllabusItems.map((item) => (
                  <div
                    key={item.title}
                    className={`rounded-lg px-2.5 py-2 flex items-center justify-between text-[11px] ${
                      item.active
                        ? 'bg-[#2A2A37] text-white font-medium'
                        : 'text-[#B4B4C2]'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      {item.active ? (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#7C63FF] shrink-0" />
                      ) : (
                        <span className="w-2.5 h-2.5 rounded-full border border-[#525264] shrink-0" />
                      )}
                      <span className="truncate">{item.title}</span>
                    </div>
                    <span className="text-[10.5px] text-[#8E8E9E] ml-2 shrink-0">
                      {item.meta}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Card in Top Row ("Notes you keep") */}
          {firstRowSideCard && (
            <div className="bg-white border border-[#E5E5EE] rounded-2xl p-6 flex flex-col justify-start">
              <span
                style={{
                  backgroundColor: firstRowSideCard.iconBg,
                  color: firstRowSideCard.iconColor,
                }}
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
              >
                <DynamicIcon name={firstRowSideCard.icon} className="w-4 h-4" />
              </span>
              <h3 className="text-[14.5px] font-bold text-[#14141B]">
                {firstRowSideCard.title}
              </h3>
              <p className="text-[12.5px] leading-[1.6] text-[#646473] mt-1.5">
                {firstRowSideCard.description}
              </p>
            </div>
          )}

          {/* Bottom 3 Feature Cards */}
          {bottomRowCards.map((card) => (
            <div
              key={card.title}
              className="bg-white border border-[#E5E5EE] rounded-2xl p-6 flex flex-col justify-start"
            >
              <span
                style={{ backgroundColor: card.iconBg, color: card.iconColor }}
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
              >
                <DynamicIcon name={card.icon} className="w-4 h-4" />
              </span>
              <h3 className="text-[14.5px] font-bold text-[#14141B]">{card.title}</h3>
              <p className="text-[12.5px] leading-[1.6] text-[#646473] mt-1.5">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
