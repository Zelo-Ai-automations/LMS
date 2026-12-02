function extractYouTubeId(url) {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.slice(1);
    }
    if (parsed.pathname.includes('/embed/')) {
      return parsed.pathname.split('/embed/')[1].split('/')[0];
    }
    return parsed.searchParams.get('v') || '';
  } catch {
    return url;
  }
}

export default function VideoPlayerStage({
  instructor,
  videoUrl,
  lessonTitle,
  startSeconds = 0,
  autoplay = false,
}) {
  const videoId = extractYouTubeId(videoUrl);
  const embedSrc = videoId
    ? `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&start=${startSeconds}${
        autoplay ? '&autoplay=1' : ''
      }`
    : '';

  return (
    <div className="bg-[#17162A] text-white select-none">
      {/* Video Player Canvas */}
      <div className="relative w-full h-[300px] sm:h-[380px] lg:h-[420px] bg-[#17162A] overflow-hidden">
        {embedSrc ? (
          <iframe
            key={`${videoId}-${startSeconds}-${autoplay}`}
            src={embedSrc}
            title={lessonTitle || 'Course video player'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[13px] text-[#B4B4C4]">
            Video unavailable
          </div>
        )}

        {/* Top-Right Instructor Pill */}
        <div className="pointer-events-none absolute top-4 right-5 bg-white/95 backdrop-blur-xs rounded-xl px-3 py-1.5 shadow-md flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-[#14141B] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
            {instructor.initials}
          </span>
          <div>
            <p className="text-[11px] font-bold text-[#14141B] leading-tight">
              {instructor.name}
            </p>
            <p className="text-[9.5px] text-[#71717F] leading-tight">{instructor.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
