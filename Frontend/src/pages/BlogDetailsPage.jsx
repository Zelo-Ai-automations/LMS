import { Link, useParams } from 'react-router-dom';
import homepageData from '../data/homepageData.json';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BlogArtwork from '../components/BlogArtwork';
import { roadmapArticle } from '../data/blogData';

const tocItems = [
  { id: 'month-1-2', label: 'Month 1–2: HTML, CSS and JavaScript' },
  { id: 'month-3-4', label: 'Month 3–4: React and Next.js' },
  { id: 'month-5', label: 'Month 5: Projects' },
  { id: 'month-6', label: 'Month 6: Interview prep' },
  { id: 'salaries', label: 'Salaries in India' },
];

function ShareLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D7E1] text-[10px] font-bold text-[#3F3F4B] transition-colors hover:border-[#5B3DF5] hover:text-[#5B3DF5]"
    >
      {children}
    </a>
  );
}

export default function BlogDetailsPage() {
  const { slug } = useParams();

  if (slug !== roadmapArticle.slug) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F9F9FC]">
        <Navbar data={homepageData.navbar} />
        <main className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col items-center justify-center px-4 py-20 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#5B3DF5]">
            Learnova Blog
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold text-[#14141B]">
            Article not found
          </h1>
          <p className="mt-2 text-sm text-[#666675]">
            This article is not included in the current frontend preview.
          </p>
          <Link
            to="/blog"
            className="mt-5 rounded-lg bg-[#5B3DF5] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#4C2EE5]"
          >
            Back to the blog
          </Link>
        </main>
        <Footer data={homepageData.footer} />
      </div>
    );
  }

  const currentUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : 'https://learnova.example/blog/frontend-roadmap-2027';
  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(roadmapArticle.title);

  return (
    <div className="flex min-h-screen flex-col bg-[#F9F9FC] text-[#14141B]">
      <Navbar data={homepageData.navbar} />

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 pb-14 pt-7 sm:px-6 sm:pt-9">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-10">
          <article className="min-w-0 rounded-xl border border-[#E8E6EF] bg-white px-5 py-6 shadow-[0_2px_10px_rgba(22,20,45,0.035)] sm:px-8 sm:py-8">
            <nav aria-label="Breadcrumb" className="mb-5 text-[10px] text-[#777787]">
              <Link to="/blog" className="text-[#5B3DF5] underline underline-offset-2">
                Blog
              </Link>
              <span className="mx-2">›</span>
              <span>Career</span>
            </nav>

            <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.14em] text-[#5B3DF5]">
              Career guide
            </p>
            <h1 className="font-serif text-[29px] font-bold leading-[1.08] tracking-[-0.035em] text-[#14141B] sm:text-[37px]">
              {roadmapArticle.title}
            </h1>
            <p className="mt-3 max-w-2xl text-[13px] leading-[1.6] text-[#666675]">
              {roadmapArticle.excerpt}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE9F0] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#17171E] text-[9px] font-bold text-white">
                  {roadmapArticle.initials}
                </span>
                <div>
                  <p className="text-[11px] font-bold text-[#292834]">
                    {roadmapArticle.author}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#8A8A99]">
                    {roadmapArticle.date} · {roadmapArticle.readingTime}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <ShareLink
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                  label="Share on LinkedIn"
                >
                  in
                </ShareLink>
                <ShareLink
                  href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                  label="Share on X"
                >
                  X
                </ShareLink>
                <ShareLink
                  href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                  label="Share on WhatsApp"
                >
                  wa
                </ShareLink>
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard?.writeText) {
                      navigator.clipboard.writeText(currentUrl);
                    }
                  }}
                  aria-label="Copy article link"
                  title="Copy article link"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D7E1] text-[13px] text-[#3F3F4B] transition-colors hover:border-[#5B3DF5] hover:text-[#5B3DF5]"
                >
                  ↗
                </button>
              </div>
            </div>

            <figure className="mt-5">
              <BlogArtwork
                label={roadmapArticle.artwork}
                bg={roadmapArticle.background}
                accent={roadmapArticle.accent}
                size="cover"
                className="h-[230px] sm:h-[310px]"
              />
              <figcaption className="mt-2 text-[10px] text-[#8A8A99]">
                The six-month frontend roadmap at a glance.
              </figcaption>
            </figure>

            <div className="blog-article-copy mt-6 space-y-5 text-[14px] leading-[1.75] text-[#33323E]">
              <p>{roadmapArticle.intro}</p>

              <section id="month-1-2" className="scroll-mt-28">
                <h2 className="mb-2 font-serif text-[22px] font-bold leading-tight text-[#17171E]">
                  {roadmapArticle.sections.fundamentals.title}
                </h2>
                <p>{roadmapArticle.sections.fundamentals.body}</p>
              </section>

              <section id="month-3-4" className="scroll-mt-28">
                <h2 className="mb-2 font-serif text-[22px] font-bold leading-tight text-[#17171E]">
                  {roadmapArticle.sections.frameworks.title}
                </h2>
                <p>{roadmapArticle.sections.frameworks.body}</p>

                <pre className="mt-4 overflow-x-auto rounded-lg bg-[#17171E] p-4 text-[11px] leading-[1.7] text-[#F1F0F8]">
                  <code>{`export default async function Page() {
  const courses = await getCourses();
  return <CourseGrid items={courses} />;
}`}</code>
                </pre>
              </section>

              <aside className="rounded-lg border border-[#E3E1EA] bg-[#F8F8FB] p-4">
                <p className="text-[11px] font-bold text-[#252431]">Pro tip</p>
                <p className="mt-1 text-[12px] leading-[1.6] text-[#555463]">
                  Build three projects that solve real problems for people you know. Recruiters remember stories, not to-do apps.
                </p>
              </aside>

              <blockquote className="border-l-[3px] border-[#6840DA] py-1 pl-4 font-serif text-[17px] font-bold leading-[1.4] text-[#242330]">
                “The best portfolio is three projects you can talk about for 20 minutes each.”
              </blockquote>

              <section id="month-5" className="scroll-mt-28">
                <h2 className="mb-2 font-serif text-[22px] font-bold leading-tight text-[#17171E]">
                  {roadmapArticle.sections.projects.title}
                </h2>
                <p>{roadmapArticle.sections.projects.body}</p>
              </section>

              {/* The source PDF shows these TOC headings but does not include their full copy.
                  Replace the short preview copy below with approved editorial text when available. */}
              <section id="month-6" className="scroll-mt-28">
                <h2 className="mb-2 font-serif text-[22px] font-bold leading-tight text-[#17171E]">
                  Month 6: Interview prep
                </h2>
                <p>
                  Practise explaining your projects, revisit core frontend concepts, and prepare to discuss the decisions and trade-offs behind your work.
                </p>
              </section>

              <section id="salaries" className="scroll-mt-28">
                <h2 className="mb-2 font-serif text-[22px] font-bold leading-tight text-[#17171E]">
                  Salaries in India
                </h2>
                <p>
                  Compare opportunities by role, location, experience and the skills expected in each job description. Add verified salary ranges before publishing this article.
                </p>
              </section>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {roadmapArticle.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#DAD8E3] px-3 py-1 text-[10px] font-medium text-[#555463]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-lg border border-[#E4E2EB] p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#17171E] text-[10px] font-bold text-white">
                {roadmapArticle.initials}
              </span>
              <div>
                <p className="text-[12px] font-bold text-[#252431]">
                  About {roadmapArticle.author}
                </p>
                <p className="mt-1 text-[11px] leading-[1.55] text-[#666675]">
                  {roadmapArticle.authorBio}
                </p>
                <Link
                  to="/courses/nextjs-15-fullstack"
                  className="mt-2 inline-block text-[10px] font-bold text-[#5B3DF5] underline underline-offset-2"
                >
                  View his courses →
                </Link>
              </div>
            </div>
          </article>

          <aside className="space-y-4 lg:sticky lg:top-28">
            <section className="overflow-hidden rounded-xl border border-[#E5E3ED] bg-white p-3 shadow-[0_2px_8px_rgba(22,20,45,0.035)]">
              <BlogArtwork
                label="</>"
                bg="#E9E1FF"
                accent="#6840DA"
                className="h-[112px]"
              />
              <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.12em] text-[#5B3DF5]">
                Recommended course
              </p>
              <h2 className="mt-1 font-serif text-[15px] font-bold leading-[1.25] text-[#17171E]">
                Full-Stack Web Development with Next.js 15
              </h2>
              <p className="mt-1 text-[10px] text-[#777787]">
                <span className="font-bold text-[#A56A1A]">4.7 ★★★★★</span>
                <span className="ml-1">(18,240)</span>
              </p>
              <p className="mt-2 text-[14px] font-bold text-[#17171E]">
                ₹499 <span className="ml-1 text-[10px] font-normal text-[#9A99A6] line-through">₹3,199</span>
              </p>
              <Link
                to="/courses/nextjs-15-fullstack"
                className="mt-3 flex h-9 items-center justify-center rounded-md bg-[#5B3DF5] text-[11px] font-bold text-white transition-colors hover:bg-[#4C2EE5]"
              >
                View course
              </Link>
            </section>

            <nav
              aria-label="On this page"
              className="rounded-xl border border-[#E5E3ED] bg-white p-4 shadow-[0_2px_8px_rgba(22,20,45,0.035)]"
            >
              <h2 className="mb-3 text-[11px] font-bold text-[#252431]">
                On this page
              </h2>
              <ul className="space-y-2">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-[10px] leading-[1.4] text-[#5B3DF5] underline decoration-[#C7BDFB] underline-offset-2 hover:text-[#3F26C7]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </main>

      <Footer data={homepageData.footer} />
    </div>
  );
}
