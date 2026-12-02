import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import learningData from '../data/courseLearningData.json';
import VideoPlayerStage from '../components/VideoPlayerStage';
import CourseContentSidebar from '../components/CourseContentSidebar';
import { DocumentIcon, StarIcon } from '../components/Icons';

export default function CourseLearningPage() {
  const { courseId } = useParams();
  const resolvedCourseId = courseId || learningData.defaultCourseId;

  const courseConfig = useMemo(() => {
    return (
      learningData.coursesById[resolvedCourseId] ||
      learningData.coursesById[learningData.defaultCourseId]
    );
  }, [resolvedCourseId]);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('Overview');
  const [activeItemId, setActiveItemId] = useState(learningData.activeLesson.id);
  const [selectedVideoUrl, setSelectedVideoUrl] = useState(null);
  const [selectedLessonTitle, setSelectedLessonTitle] = useState(null);
  const [startSeconds, setStartSeconds] = useState(0);
  const [shouldAutoplay, setShouldAutoplay] = useState(false);

  const initialCompleted = useMemo(() => {
    return learningData.sections
      .flatMap((sec) => sec.items)
      .filter((item) => item.completed)
      .map((item) => item.id);
  }, []);

  const [completedIds, setCompletedIds] = useState(initialCompleted);

  const completedDelta = completedIds.length - initialCompleted.length;
  const displayedCompleted = Math.max(
    0,
    Math.min(learningData.progressTotal, learningData.progressCompleted + completedDelta)
  );
  const ringPercent = Math.round((displayedCompleted / learningData.progressTotal) * 100);

  const activeVideoUrl = selectedVideoUrl || courseConfig.videoUrl;
  const activeLessonTitle = selectedLessonTitle || courseConfig.lessonTitle;

  const handleToggleComplete = (itemId) => {
    setCompletedIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const handleSelectItem = (item) => {
    setActiveItemId(item.id);
    if (item.type === 'pdf') {
      setActiveTab('Notes (PDF)');
      return;
    }
    if (item.videoUrl) {
      setSelectedVideoUrl(item.videoUrl);
      setSelectedLessonTitle(item.title.replace(/^\d+\.\s*/, ''));
      setStartSeconds(0);
      setShouldAutoplay(true);
    }
  };

  const handleChapterClick = (chapter) => {
    setStartSeconds(chapter.seconds);
    setShouldAutoplay(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9FC] text-[#14141B]">
      {/* Dark Player Top Header */}
      <header className="h-14 bg-[#14141B] text-white border-b border-[#252532] px-4 sm:px-5 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3.5 min-w-0">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="w-7 h-7 rounded-md bg-[#5B3DF5] text-white font-bold text-sm flex items-center justify-center">
              L
            </span>
            <span className="text-[15px] font-bold tracking-tight text-white">
              learnova
            </span>
          </Link>

          <span className="h-5 w-px bg-[#2D2D3B] shrink-0" />

          <Link
            to={`/courses/${resolvedCourseId}`}
            className="text-[12.5px] sm:text-[13px] font-medium text-[#E8E8F2] hover:text-white truncate"
          >
            {courseConfig.courseTitle}
          </Link>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {/* Circular Progress Indicator */}
          <div className="hidden md:flex items-center gap-2.5 mr-1">
            <div className="relative w-7 h-7 flex items-center justify-center">
              <svg className="w-7 h-7 -rotate-90" viewBox="0 0 28 28">
                <circle
                  cx="14"
                  cy="14"
                  r="11"
                  fill="none"
                  stroke="#2C2C3A"
                  strokeWidth="2.5"
                />
                <circle
                  cx="14"
                  cy="14"
                  r="11"
                  fill="none"
                  stroke="#7C63FF"
                  strokeWidth="2.5"
                  strokeDasharray={69.1}
                  strokeDashoffset={69.1 - (69.1 * ringPercent) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <span className="w-2 h-2 rounded-full border border-[#9E8CFF] absolute" />
            </div>
            <span className="text-[12px] text-[#C8C8D8]">
              Your progress · {displayedCompleted} of {learningData.progressTotal}
            </span>
          </div>

          <button
            type="button"
            className="h-8 px-3.5 rounded-lg border border-[#353545] bg-[#1C1C26] hover:bg-[#262633] text-[12px] font-medium text-white transition-colors"
          >
            Leave a rating
          </button>

          <button
            type="button"
            className="h-8 px-3.5 rounded-lg border border-[#353545] bg-[#1C1C26] hover:bg-[#262633] text-[12px] font-medium text-white transition-colors"
          >
            Share
          </button>

          {!sidebarOpen && (
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="h-8 px-3 rounded-lg bg-[#5B3DF5] hover:bg-[#4C2EE5] text-[12px] font-semibold text-white transition-colors"
            >
              Course content
            </button>
          )}
        </div>
      </header>

      {/* Main Split Workspace */}
      <div
        className={`flex-1 grid grid-cols-1 ${
          sidebarOpen ? 'lg:grid-cols-[1fr_320px]' : 'lg:grid-cols-1'
        }`}
      >
        {/* Left Player + Tabs + Lesson Cards */}
        <div className="min-w-0 flex flex-col">
          <VideoPlayerStage
            instructor={courseConfig.instructor}
            videoUrl={activeVideoUrl}
            lessonTitle={activeLessonTitle}
            startSeconds={startSeconds}
            autoplay={shouldAutoplay}
          />

          {/* Sub-Navigation Tabs */}
          <div className="bg-white border-b border-[#E5E5EE] px-5 sm:px-6 flex items-center gap-6 overflow-x-auto">
            {learningData.tabs.map((tab) => {
              const isActive = tab === activeTab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`py-3 text-[12.5px] whitespace-nowrap border-b-2 transition-colors ${
                    isActive
                      ? 'border-[#14141B] font-bold text-[#14141B]'
                      : 'border-transparent font-medium text-[#52525E] hover:text-[#14141B]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Tab Panel */}
          <div className="flex-1 bg-[#F9F9FC] p-5 sm:p-6">
            {activeTab === 'Overview' && (
              <div className="grid grid-cols-1 xl:grid-cols-[1.18fr_1fr] gap-5 items-start">
                {/* Left Lesson Summary & Chapters Card */}
                <div className="bg-white border border-[#E5E5EE] rounded-2xl p-6 shadow-[0_1px_3px_rgba(16,16,24,0.04)]">
                  <p className="text-[10px] font-bold tracking-wider uppercase text-[#5B3DF5]">
                    {courseConfig.eyebrow}
                  </p>
                  <h1 className="font-serif font-bold text-[22px] leading-[1.2] text-[#14141B] mt-1">
                    {activeLessonTitle}
                  </h1>
                  <p className="text-[12.5px] leading-[1.6] text-[#52525E] mt-2">
                    {courseConfig.description}
                  </p>

                  <h2 className="text-[12.5px] font-bold text-[#14141B] mt-5 mb-2.5">
                    Chapters
                  </h2>

                  <div className="space-y-1.5">
                    {learningData.activeLesson.chapters.map((chapter, idx) => {
                      const isTinted = idx % 2 === 0;
                      return (
                        <button
                          key={chapter.time}
                          type="button"
                          onClick={() => handleChapterClick(chapter)}
                          className={`w-full text-left rounded-lg px-3 py-2.5 flex items-center gap-3.5 transition-colors ${
                            isTinted
                              ? 'bg-[#F4F1FD] hover:bg-[#ECE7FC]'
                              : 'bg-[#FAFAFC] hover:bg-[#F2F2F7]'
                          }`}
                        >
                          <span className="font-mono text-[11px] font-semibold text-[#5B3DF5] shrink-0">
                            {chapter.time}
                          </span>
                          <span className="text-[12px] font-medium text-[#14141B]">
                            {chapter.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right PDF Notes Card */}
                <div className="bg-white border border-[#E5E5EE] rounded-2xl p-5 shadow-[0_1px_3px_rgba(16,16,24,0.04)]">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-[#FFEDD5] text-[#C2410C] flex items-center justify-center shrink-0">
                        <DocumentIcon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-bold text-[#14141B] truncate">
                          {learningData.notesCard.fileName}
                        </p>
                        <p className="text-[10.5px] text-[#71717F]">
                          {learningData.notesCard.meta}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="h-8 px-3.5 rounded-lg border border-[#D4D4DF] bg-white hover:bg-[#F5F5F9] text-[12px] font-semibold text-[#14141B] transition-colors shrink-0"
                    >
                      Download
                    </button>
                  </div>

                  {/* Embedded Document Page Preview */}
                  <div className="bg-white border border-[#E6E6EE] rounded-xl p-5 shadow-[0_1px_4px_rgba(16,16,24,0.05)]">
                    <h3 className="text-[13px] font-bold text-[#14141B] mb-2">
                      {learningData.notesCard.pageHeading}
                    </h3>
                    <p className="text-[11px] leading-[1.6] text-[#52525E]">
                      {learningData.notesCard.pageTextPrefix}{' '}
                      <span className="bg-[#FEF3C7] text-[#92400E] px-1 py-0.5 rounded font-medium">
                        {learningData.notesCard.pageTextHighlight}
                      </span>
                      {learningData.notesCard.pageTextSuffix}
                    </p>

                    <div className="mt-3 space-y-1.5">
                      <div className="h-1.5 bg-[#ECECF3] rounded-full w-full" />
                      <div className="h-1.5 bg-[#ECECF3] rounded-full w-4/5" />
                    </div>

                    <div className="bg-[#16161D] rounded-lg h-11 w-full mt-3.5" />

                    <div className="mt-3 space-y-1.5">
                      <div className="h-1.5 bg-[#F2F2F7] rounded-full w-11/12" />
                      <div className="h-1.5 bg-[#F2F2F7] rounded-full w-3/4" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Notes (PDF)' && (
              <div className="bg-white border border-[#E5E5EE] rounded-2xl p-6 space-y-3">
                <h2 className="font-serif font-bold text-[19px] text-[#14141B]">
                  Downloadable Section Notes
                </h2>
                {learningData.extraTabContent['Notes (PDF)'].map((pdf) => (
                  <div
                    key={pdf.title}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-[#ECECF2]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-[#FFEDD5] text-[#C2410C] flex items-center justify-center">
                        <DocumentIcon className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[13px] font-bold text-[#14141B]">{pdf.title}</p>
                        <p className="text-[11px] text-[#71717F]">
                          {pdf.pages} · {pdf.size}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="h-8 px-3.5 rounded-lg border border-[#D4D4DF] text-[12px] font-semibold text-[#14141B] hover:bg-[#F5F5F9]"
                    >
                      Download
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Q&A' && (
              <div className="bg-white border border-[#E5E5EE] rounded-2xl p-6 space-y-4">
                <h2 className="font-serif font-bold text-[19px] text-[#14141B]">
                  Questions &amp; Answers
                </h2>
                {learningData.extraTabContent['Q&A'].map((item) => (
                  <div key={item.question} className="p-4 rounded-xl bg-[#FAFAFC] border border-[#ECECF2]">
                    <p className="text-[13px] font-bold text-[#14141B]">{item.question}</p>
                    <p className="text-[11px] text-[#71717F] mt-0.5">
                      {item.author} · {item.time}
                    </p>
                    <p className="text-[12.5px] text-[#3F3F4B] mt-2">{item.answer}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'My notes' && (
              <div className="bg-white border border-[#E5E5EE] rounded-2xl p-6 space-y-3">
                <h2 className="font-serif font-bold text-[19px] text-[#14141B]">My notes</h2>
                {learningData.extraTabContent['My notes'].map((note) => (
                  <div key={note.time} className="p-3.5 rounded-xl bg-[#F4F1FD] flex gap-3">
                    <span className="font-mono text-[11px] font-semibold text-[#5B3DF5]">
                      {note.time}
                    </span>
                    <p className="text-[12.5px] text-[#14141B]">{note.text}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Announcements' && (
              <div className="bg-white border border-[#E5E5EE] rounded-2xl p-6 space-y-3">
                <h2 className="font-serif font-bold text-[19px] text-[#14141B]">
                  Announcements
                </h2>
                {learningData.extraTabContent.Announcements.map((item) => (
                  <div key={item.title} className="p-4 rounded-xl border border-[#ECECF2]">
                    <p className="text-[13.5px] font-bold text-[#14141B]">{item.title}</p>
                    <p className="text-[11px] text-[#71717F] mt-0.5">
                      {item.author} · {item.time}
                    </p>
                    <p className="text-[12.5px] text-[#52525E] mt-2">{item.body}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Reviews' && (
              <div className="bg-white border border-[#E5E5EE] rounded-2xl p-6 space-y-3">
                <h2 className="font-serif font-bold text-[19px] text-[#14141B]">
                  Course reviews
                </h2>
                {learningData.extraTabContent.Reviews.map((review) => (
                  <div key={review.author} className="p-4 rounded-xl border border-[#ECECF2]">
                    <div className="flex items-center justify-between">
                      <p className="text-[13px] font-bold text-[#14141B]">{review.author}</p>
                      <div className="flex items-center text-[#D98A2B]">
                        {[...Array(review.rating)].map((_, idx) => (
                          <StarIcon key={idx} className="w-3.5 h-3.5" />
                        ))}
                      </div>
                    </div>
                    <p className="text-[12.5px] text-[#52525E] mt-2">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Course Content Sidebar */}
        {sidebarOpen && (
          <CourseContentSidebar
            sections={learningData.sections}
            activeItemId={activeItemId}
            completedIds={completedIds}
            onSelectItem={handleSelectItem}
            onToggleComplete={handleToggleComplete}
            onOpenResources={() => setActiveTab('Notes (PDF)')}
            onClose={() => setSidebarOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
