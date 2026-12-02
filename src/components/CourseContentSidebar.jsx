import { useState } from 'react';
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  DocumentIcon,
  MonitorPlayIcon,
  QuizCircleIcon,
  XIcon,
} from './Icons';

const TYPE_ICON_MAP = {
  video: MonitorPlayIcon,
  pdf: DocumentIcon,
  quiz: QuizCircleIcon,
};

export default function CourseContentSidebar({
  sections,
  activeItemId,
  completedIds,
  onSelectItem,
  onToggleComplete,
  onOpenResources,
  onClose,
}) {
  const [expandedSections, setExpandedSections] = useState(() =>
    sections.filter((sec) => sec.defaultExpanded).map((sec) => sec.id)
  );

  const toggleSection = (sectionId) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  return (
    <aside className="bg-white border-l border-[#E5E5EE] flex flex-col">
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-[#ECECF2] flex items-center justify-between">
        <h2 className="text-[13.5px] font-bold text-[#14141B]">Course content</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close course content"
          className="text-[#52525E] hover:text-[#14141B] transition-colors"
        >
          <XIcon className="w-4 h-4" />
        </button>
      </div>

      {/* Sections */}
      <div className="divide-y divide-[#ECECF2]">
        {sections.map((section) => {
          const isOpen = expandedSections.includes(section.id);
          return (
            <div key={section.id}>
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                className="w-full px-4 py-3.5 flex items-start justify-between gap-2 text-left hover:bg-[#FAFAFC] transition-colors"
              >
                <div>
                  <p className="text-[12.5px] font-bold text-[#14141B] leading-snug">
                    {section.title}
                  </p>
                  <p className="text-[10.5px] text-[#71717F] mt-0.5">{section.summary}</p>
                </div>
                {isOpen ? (
                  <ChevronUpIcon className="w-3.5 h-3.5 text-[#52525E] mt-1 shrink-0" />
                ) : (
                  <ChevronDownIcon className="w-3.5 h-3.5 text-[#52525E] mt-1 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="border-t border-[#F0F0F5]">
                  {section.items.map((item) => {
                    const isActive = item.id === activeItemId;
                    const isCompleted = completedIds.includes(item.id);
                    const TypeIcon = TYPE_ICON_MAP[item.type] || MonitorPlayIcon;

                    return (
                      <div
                        key={item.id}
                        className={`px-4 py-2.5 flex items-start gap-2.5 transition-colors ${
                          isActive
                            ? 'bg-[#F4F1FD] border-l-[3px] border-[#5B3DF5] pl-[13px]'
                            : 'hover:bg-[#FAFAFC]'
                        }`}
                      >
                        {/* Checkbox */}
                        <button
                          type="button"
                          onClick={() => onToggleComplete(item.id)}
                          aria-label={`Mark ${item.title} completed`}
                          className={`mt-0.5 w-3.5 h-3.5 rounded-[4px] flex items-center justify-center shrink-0 border transition-colors ${
                            isCompleted
                              ? 'bg-[#14141B] border-[#14141B] text-white'
                              : 'bg-white border-[#C4C4D4] hover:border-[#71717F]'
                          }`}
                        >
                          {isCompleted && <CheckIcon className="w-2.5 h-2.5" />}
                        </button>

                        {/* Lesson Title + Meta */}
                        <button
                          type="button"
                          onClick={() => onSelectItem(item)}
                          className="flex-1 text-left min-w-0"
                        >
                          <p
                            className={`text-[12px] leading-snug ${
                              isActive ? 'font-bold text-[#14141B]' : 'font-medium text-[#272732]'
                            }`}
                          >
                            {item.title}
                          </p>
                          <div className="flex items-center gap-1.5 mt-1 text-[10.5px] text-[#71717F]">
                            <TypeIcon className="w-3 h-3 shrink-0" />
                            <span>{item.meta}</span>
                          </div>
                        </button>

                        {/* Optional Resources Pill */}
                        {item.hasResources && (
                          <button
                            type="button"
                            onClick={onOpenResources}
                            className="mt-0.5 px-2 py-0.5 rounded border border-[#C8C8D6] bg-white text-[10.5px] font-medium text-[#14141B] hover:border-[#5B3DF5] hover:text-[#5B3DF5] transition-colors shrink-0"
                          >
                            Resources
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
