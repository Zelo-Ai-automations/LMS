import { useState } from 'react';
import { CheckIcon, ChevronDownIcon, ChevronUpIcon, StarIcon } from './Icons';

function RatingStars({ threshold }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFilled = starIndex <= Math.floor(threshold);
        const isHalf = !isFilled && starIndex - 0.5 <= threshold;

        return (
          <span key={starIndex} className="relative inline-flex w-3 h-3">
            <StarIcon className="w-3 h-3 text-[#E2E2EC]" />
            {(isFilled || isHalf) && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: isFilled ? '100%' : '55%' }}
              >
                <StarIcon className="w-3 h-3 text-[#D98A2B]" />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export default function CatalogueFiltersSidebar({
  ratingsFilter,
  filterGroups,
  filters,
  onRatingChange,
  onToggleFilterOption,
}) {
  const [collapsedGroups, setCollapsedGroups] = useState({});

  const toggleGroup = (groupId) => {
    setCollapsedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  return (
    <aside className="bg-white border border-[#E5E5EE] rounded-2xl p-5 shadow-[0_1px_3px_rgba(16,16,24,0.04)]">
      {/* Ratings Filter Group */}
      <div className="pb-4 border-b border-[#ECECF2]">
        <h2 className="text-[13px] font-bold text-[#14141B] mb-3">Ratings</h2>
        <div className="space-y-2.5">
          {ratingsFilter.map((item) => {
            const isSelected = filters.minRating === item.value;
            return (
              <label
                key={item.value}
                className="flex items-center gap-2 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="rating-filter"
                  checked={isSelected}
                  onChange={() => onRatingChange(item.value)}
                  className="sr-only"
                />
                <span
                  className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                    isSelected
                      ? 'border-[#14141B] bg-white'
                      : 'border-[#B8B8C7] group-hover:border-[#71717F]'
                  }`}
                >
                  {isSelected && <span className="w-2 h-2 rounded-full bg-[#14141B]" />}
                </span>

                <RatingStars threshold={item.value} />

                <span className="text-[11.5px] text-[#3F3F4B] whitespace-nowrap">
                  {item.label}
                </span>
                <span className="ml-auto text-[11px] text-[#8A8A99]">({item.count})</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Checkbox Filter Groups */}
      {filterGroups.map((group, idx) => {
        const isCollapsed = Boolean(collapsedGroups[group.id]);
        const selectedValues = filters[group.id] || [];
        const isLast = idx === filterGroups.length - 1;

        return (
          <div
            key={group.id}
            className={`py-4 ${isLast ? 'pb-0' : 'border-b border-[#ECECF2]'}`}
          >
            <button
              type="button"
              onClick={() => toggleGroup(group.id)}
              className="w-full flex items-center justify-between text-left"
            >
              <span className="text-[13px] font-bold text-[#14141B]">{group.title}</span>
              {isCollapsed ? (
                <ChevronDownIcon className="w-3.5 h-3.5 text-[#52525E]" />
              ) : (
                <ChevronUpIcon className="w-3.5 h-3.5 text-[#52525E]" />
              )}
            </button>

            {!isCollapsed && (
              <div className="mt-3 space-y-2.5">
                {group.options.map((option) => {
                  const isChecked = selectedValues.includes(option.value);
                  return (
                    <label
                      key={option.value}
                      className="flex items-center gap-2.5 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => onToggleFilterOption(group.id, option.value)}
                        className="sr-only"
                      />
                      <span
                        className={`w-3.5 h-3.5 rounded-[4px] flex items-center justify-center shrink-0 border transition-colors ${
                          isChecked
                            ? 'bg-[#14141B] border-[#14141B] text-white'
                            : 'bg-white border-[#C4C4D4] group-hover:border-[#71717F]'
                        }`}
                      >
                        {isChecked && <CheckIcon className="w-2.5 h-2.5" />}
                      </span>
                      <span className="text-[12px] text-[#3F3F4B] leading-snug">
                        {option.label}
                      </span>
                      <span className="ml-auto text-[11px] text-[#8A8A99]">
                        ({option.count})
                      </span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </aside>
  );
}
