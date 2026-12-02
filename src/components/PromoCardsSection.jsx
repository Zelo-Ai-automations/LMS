import { Link } from 'react-router-dom';

export default function PromoCardsSection({ data }) {
  const { business, teach } = data;

  return (
    <section className="py-10">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Learnova Business Card */}
          <div className="relative overflow-hidden bg-[#14141B] rounded-2xl p-8 text-white shadow-sm">
            {/* Decorative Purple Circle */}
            <div className="absolute -bottom-16 -right-10 w-52 h-52 rounded-full bg-[#5B3DF5]" />

            <div className="relative z-10 max-w-[360px]">
              <p className="text-[10px] font-bold tracking-wider uppercase text-[#9A9AA8] mb-2.5">
                {business.eyebrow}
              </p>
              <h3 className="font-serif font-bold text-[24px] leading-[1.2] tracking-[-0.01em] text-white">
                {business.title}
              </h3>
              <p className="text-[13px] leading-[1.6] text-[#B4B4C2] mt-2.5">
                {business.description}
              </p>
              <Link
                to="/courses"
                className="inline-flex items-center justify-center bg-white text-[#14141B] text-[12.5px] font-semibold px-4 py-2.5 rounded-lg mt-5 hover:bg-[#F2F2F7] transition-colors"
              >
                {business.ctaText}
              </Link>
            </div>
          </div>

          {/* Teach on Learnova Card */}
          <div className="bg-white border border-[#E5E5EE] rounded-2xl p-8 shadow-[0_1px_3px_rgba(16,16,24,0.05)]">
            <div className="max-w-[360px]">
              <p className="text-[10px] font-bold tracking-wider uppercase text-[#5B3DF5] mb-2.5">
                {teach.eyebrow}
              </p>
              <h3 className="font-serif font-bold text-[24px] leading-[1.2] tracking-[-0.01em] text-[#14141B]">
                {teach.title}
              </h3>
              <p className="text-[13px] leading-[1.6] text-[#646473] mt-2.5">
                {teach.description}
              </p>
              <Link
                to="/courses"
                className="inline-flex items-center justify-center bg-[#14141B] text-white text-[12.5px] font-semibold px-4 py-2.5 rounded-lg mt-5 hover:bg-[#272733] transition-colors"
              >
                {teach.ctaText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
