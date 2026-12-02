import { useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from './CourseCard';

export default function CourseCatalogueSection({ data }) {
  const [activeTab, setActiveTab] = useState(data.tabs[0]);
  const currentSkills = data.skillsByTab[activeTab] || [];
  const [activeSkill, setActiveSkill] = useState(currentSkills[0]?.name || '');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    const nextSkills = data.skillsByTab[tab] || [];
    setActiveSkill(nextSkills[0]?.name || '');
  };

  const courses = data.coursesByTab[activeTab] || [];

  return (
    <section className="py-14">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block rounded-full bg-[#EFEBFD] text-[#5B3DF5] text-[10px] font-bold tracking-wider px-2.5 py-1 uppercase mb-3">
              {data.eyebrow}
            </span>
            <h2 className="font-serif font-bold text-[28px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#14141B]">
              {data.title}
            </h2>
            <p className="text-[14px] text-[#52525E] mt-1.5">{data.subtitle}</p>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center justify-center bg-white border border-[#D4D4DF] rounded-lg px-4 py-2 text-[12.5px] font-semibold text-[#14141B] hover:bg-[#F4F4F8] transition-colors self-start sm:self-auto shrink-0"
          >
            {data.ctaText}
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5">
          {data.tabs.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => handleTabChange(tab)}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#14141B] text-white'
                    : 'bg-white border border-[#E4E4ED] text-[#3F3F4B] hover:border-[#C8C8D8]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Outer Showcase Card */}
        <div className="bg-white border border-[#E5E5EE] rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(16,16,24,0.05)]">
          {/* Skill Sub-Pills */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 mb-5">
            {currentSkills.map((skill) => {
              const isSelected = skill.name === activeSkill;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => setActiveSkill(skill.name)}
                  className={`rounded-xl px-4 py-2 text-left whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-[#5B3DF5] text-white shadow-[0_1px_3px_rgba(16,16,24,0.05)]'
                      : 'bg-white border border-[#E4E4ED] text-[#14141B] hover:border-[#C8C8D8]'
                  }`}
                >
                  <p className="text-[12.5px] font-bold leading-tight">{skill.name}</p>
                  <p
                    className={`text-[10.5px] leading-tight mt-0.5 ${
                      isSelected ? 'text-[#E3DDFF]' : 'text-[#71717F]'
                    }`}
                  >
                    {skill.learners}
                  </p>
                </button>
              );
            })}
          </div>

          {/* 4-Column Course Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
