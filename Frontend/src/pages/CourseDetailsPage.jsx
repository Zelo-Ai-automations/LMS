import { Fragment, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import homepageData from '../data/homepageData.json';
import courseDetailsData from '../data/courseDetailsData.json';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CoursePurchaseCard from '../components/CoursePurchaseCard';
import CourseCurriculum from '../components/CourseCurriculum';
import StudentFeedbackSection from '../components/StudentFeedbackSection';
import { CheckIcon, StarIcon } from '../components/Icons';

export default function CourseDetailsPage() {
  const { courseId } = useParams();

  const course = useMemo(() => {
    const base = courseDetailsData.coursesById[courseDetailsData.defaultCourseId];
    const override = courseId ? courseDetailsData.courseOverrides[courseId] : null;
    if (!override) return base;
    return {
      ...base,
      ...override,
      id: courseId,
      instructor: {
        ...base.instructor,
        name: override.instructorName || base.instructor.name,
      },
    };
  }, [courseId]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9FC] text-[#14141B]">
      <Navbar data={homepageData.navbar} />

      <main className="flex-1">
        {/* Dark Course Hero Banner */}
        <section className="bg-[#14141B] text-white pt-7 pb-10">
          <div className="max-w-[1060px] mx-auto px-4 sm:px-6">
            <div className="lg:max-w-[635px]">
              {/* Breadcrumbs */}
              <nav className="flex flex-wrap items-center gap-1.5 text-[11.5px] font-medium text-[#9E8CFF]">
                {course.breadcrumbs.map((crumb, idx) => (
                  <Fragment key={crumb}>
                    {idx > 0 && <span className="text-[#7E7E94]">&rsaquo;</span>}
                    <Link
                      to={`/courses?category=${encodeURIComponent(crumb)}`}
                      className="hover:underline"
                    >
                      {crumb}
                    </Link>
                  </Fragment>
                ))}
              </nav>

              {/* Title */}
              <h1 className="font-serif font-bold text-[26px] sm:text-[32px] leading-[1.18] tracking-[-0.015em] text-white mt-3">
                {course.title}
              </h1>

              {/* Subtitle */}
              <p className="text-[13.5px] sm:text-[14px] leading-[1.55] text-[#D4D4E0] mt-2.5">
                {course.subtitle}
              </p>

              {/* Badge, Rating & Students */}
              <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[12px]">
                {course.badge && (
                  <span className="bg-[#F5EFA8] text-[#5C4D0C] text-[10.5px] font-semibold px-2 py-0.5 rounded-md">
                    {course.badge}
                  </span>
                )}
                <span className="font-bold text-[#F5B041]">
                  {course.rating.toFixed(1)}
                </span>
                <div className="flex items-center gap-0.5 text-[#F5B041]">
                  {[...Array(5)].map((_, idx) => (
                    <StarIcon key={idx} className="w-3 h-3" />
                  ))}
                </div>
                <a href="#student-feedback" className="text-[#9E8CFF] underline">
                  ({course.ratingsCount})
                </a>
                <span className="text-[#D4D4E0]">{course.studentsCount}</span>
              </div>

              {/* Instructor Line */}
              <p className="mt-2 text-[12px] text-[#D4D4E0]">
                Created by{' '}
                <a href="#instructor-section" className="text-[#9E8CFF] underline">
                  {course.instructorName}
                </a>
              </p>

              {/* Meta Line */}
              <div className="mt-2 flex flex-wrap items-center gap-4 text-[11.5px] text-[#B4B4C4]">
                <span>Last updated {course.lastUpdated}</span>
                <span>{course.language}</span>
                <span>{course.subtitles}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Body + Floating Purchase Sidebar */}
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 py-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_325px] gap-10 items-start">
            {/* Left Main Content */}
            <div className="min-w-0 order-2 lg:order-1">
              {/* What You'll Learn Card */}
              <section className="bg-white border border-[#E5E5EE] rounded-2xl p-6 shadow-[0_1px_3px_rgba(16,16,24,0.04)]">
                <h2 className="font-serif font-bold text-[19px] text-[#14141B] mb-4">
                  What you&apos;ll learn
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {course.whatYouWillLearn.map((point) => (
                    <div key={point} className="flex items-start gap-2.5">
                      <CheckIcon className="w-3.5 h-3.5 text-[#3F3F4B] mt-0.5 shrink-0" />
                      <span className="text-[12px] leading-[1.5] text-[#3F3F4B]">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Explore Related Topics */}
              <section className="mt-8">
                <h2 className="font-serif font-bold text-[18px] text-[#14141B] mb-3">
                  Explore related topics
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  {course.relatedTopics.map((topic) => (
                    <Link
                      key={topic}
                      to={`/courses?q=${encodeURIComponent(topic)}`}
                      className="rounded-full bg-white border border-[#D4D4DF] hover:border-[#14141B] px-4 py-1.5 text-[12px] font-semibold text-[#14141B] transition-colors"
                    >
                      {topic}
                    </Link>
                  ))}
                </div>
              </section>

              {/* Course Content Accordion */}
              <CourseCurriculum
                courseId={course.id}
                summary={course.curriculumSummary}
                sections={course.sections}
                extraSectionsLabel={course.extraSectionsLabel}
              />

              {/* Requirements */}
              <section className="mt-8">
                <h2 className="font-serif font-bold text-[19px] text-[#14141B] mb-2.5">
                  Requirements
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-[12.5px] text-[#3F3F4B]">
                  {course.requirements.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
              </section>

              {/* Instructor */}
              <section id="instructor-section" className="mt-9">
                <h2 className="font-serif font-bold text-[19px] text-[#14141B] mb-2">
                  Instructor
                </h2>
                <p className="text-[14px] font-bold text-[#5B3DF5] underline">
                  {course.instructor.name}
                </p>
                <p className="text-[12px] text-[#71717F] mt-0.5">
                  {course.instructor.headline}
                </p>

                <div className="mt-3.5 flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-[#14141B] text-white font-bold text-[22px] flex items-center justify-center shrink-0">
                    {course.instructor.initials}
                  </div>
                  <ul className="space-y-1 text-[12px] text-[#3F3F4B]">
                    {course.instructor.stats.map((stat) => (
                      <li key={stat.text} className="flex items-center gap-2">
                        {stat.icon === 'star' && (
                          <StarIcon className="w-3 h-3 text-[#14141B] shrink-0" />
                        )}
                        <span>{stat.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-3.5 text-[12.5px] leading-[1.6] text-[#3F3F4B]">
                  {course.instructor.bio}
                </p>
              </section>

              {/* Student Feedback */}
              <div id="student-feedback">
                <StudentFeedbackSection feedback={course.feedback} />
              </div>
            </div>

            {/* Right Overlapping Purchase Card */}
            <div className="order-1 lg:order-2 lg:-mt-[236px]">
              <CoursePurchaseCard course={course} />
            </div>
          </div>
        </div>
      </main>

      <Footer data={homepageData.footer} />
    </div>
  );
}
