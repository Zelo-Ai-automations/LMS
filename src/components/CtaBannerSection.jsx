import { Link } from 'react-router-dom';

export default function CtaBannerSection({ data }) {
  return (
    <section className="pt-6 pb-16">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="cta-dot-bg rounded-2xl py-14 px-6 text-center text-white shadow-md">
          <h2 className="font-serif font-bold text-[30px] sm:text-[36px] leading-[1.15] tracking-[-0.02em]">
            {data.title}
          </h2>
          <p className="text-[14px] text-[#E3DDFF] mt-2.5">{data.subtitle}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/my-learning"
              className="bg-white text-[#14141B] text-[12.5px] font-semibold px-5 py-2.5 rounded-lg hover:bg-[#F3F3FA] transition-colors"
            >
              {data.primaryCta}
            </Link>
            <Link
              to="/courses"
              className="border border-white/40 text-white text-[12.5px] font-semibold px-5 py-2.5 rounded-lg hover:bg-white/10 transition-colors"
            >
              {data.secondaryCta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
