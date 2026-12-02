import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDownIcon,
  ChevronUpIcon,
  DocumentIcon,
  MonitorPlayIcon,
  QuizCircleIcon,
} from './Icons';

const ITEM_ICON_MAP = {
  video: MonitorPlayIcon,
  pdf: DocumentIcon,
  quiz: QuizCircleIcon,
};

export default function CourseCurriculum({ courseId, summary, sections, extraSectionsLabel }) {
  const [expandedIds, setExpandedIds] = useState(() =>
    sections.filter((sec) => sec.defaultExpanded).map((sec) => sec.id)
  );
  const [showAllSections, setShowAllSections] = useState(false);

  const visibleSections = showAllSections ? sections : sections.slice(0, 5);
  const allExpanded = visibleSections.every((sec) => expandedIds.includes(sec.id));

  const toggleSection = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(visibleSections.map((sec) => sec.id));
    }
  };

  return (
    <section className="mt-8">
      <h2 className="font-serif font-bold text-[19px] text-[#14141B] mb-2">
        Course content
      </h2>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] mb-3">
        <span className="text-[#52525E]">{summary}</span>
        <button
          type="button"
          onClick={toggleExpandAll}
          className="font-semibold text-[#5B3DF5] underline hover:text-[#4C2EE5]"
        >
          {allExpanded ? 'Collapse all sections' : 'Expand all sections'}
        </button>
      </div>

      {/* Sections Accordion */}
      <div className="bg-white border border-[#E4E4ED] rounded-xl overflow-hidden divide-y divide-[#E4E4ED]">
        {visibleSections.map((section) => {
          const isOpen = expandedIds.includes(section.id);
          return (
            <div key={section.id}>
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                className="w-full bg-[#F7F7FA] hover:bg-[#F2F2F7] px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {isOpen ? (
                    <ChevronUpIcon className="w-3.5 h-3.5 text-[#3F3F4B] shrink-0" />
                  ) : (
                    <ChevronDownIcon className="w-3.5 h-3.5 text-[#3F3F4B] shrink-0" />
                  )}
                  <span className="text-[13px] font-bold text-[#14141B] truncate">
                    {section.title}
                  </span>
                </div>
                <span className="text-[11.5px] text-[#71717F] shrink-0">
                  {section.meta}
                </span>
              </button>

              {isOpen && (
                <div className="bg-white divide-y divide-[#F2F2F7]">
                  {section.items.map((item) => {
                    const ItemIcon = ITEM_ICON_MAP[item.type] || MonitorPlayIcon;
                    return (
                      <div
                        key={item.title}
                        className="px-4 py-3 flex items-center justify-between gap-3 text-[12px]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <ItemIcon className="w-3.5 h-3.5 text-[#71717F] shrink-0" />
                          {item.preview ? (
                            <Link
                              to={`/learn/${courseId}`}
                              className="text-[#5B3DF5] underline hover:text-[#4C2EE5] truncate"
                            >
                              {item.title}
                            </Link>
                          ) : (
                            <span className="text-[#3F3F4B] truncate">{item.title}</span>
                          )}
                        </div>

                        <div className="flex items-center gap-5 shrink-0">
                          {item.preview && (
                            <Link
                              to={`/learn/${courseId}`}
                              className="text-[#5B3DF5] underline hover:text-[#4C2EE5]"
                            >
                              Preview
                            </Link>
                          )}
                          <span className="text-[#71717F] min-w-[36px] text-right">
                            {item.meta}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Show More Sections Button */}
      {sections.length > 5 && (
        <button
          type="button"
          onClick={() => setShowAllSections((prev) => !prev)}
          className="w-full mt-3 h-10 rounded-lg border border-[#14141B] bg-white hover:bg-[#F5F5F9] text-[12.5px] font-semibold text-[#14141B] transition-colors"
        >
          {showAllSections ? 'Show fewer sections' : extraSectionsLabel}
        </button>
      )}
    </section>
  );
}
