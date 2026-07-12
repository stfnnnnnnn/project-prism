interface ProgressBarProps {
  currentChapterIndex: number;
  totalChapters: number;
  chapterTitle: string;
}

export default function ProgressBar({ currentChapterIndex, totalChapters, chapterTitle }: ProgressBarProps) {
  return (
    <div className="fixed top-3 left-3 sm:top-4 sm:left-5 z-30 flex flex-col items-start gap-1.5 pointer-events-none">
      <div className="flex items-center gap-2 bg-white/70 backdrop-blur-md rounded-full px-4 py-1.5 shadow-md">
        {Array.from({ length: totalChapters }, (_, i) => i).map((i) => (
          <span
            key={i}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === currentChapterIndex
                ? 'w-8 bg-blue-500'
                : i < currentChapterIndex
                  ? 'w-2.5 bg-blue-300'
                  : 'w-2.5 bg-slate-200'
            }`}
          />
        ))}
      </div>
      <span className="text-[11px] sm:text-xs font-bold text-slate-500 bg-white/60 backdrop-blur-sm px-2.5 py-0.5 rounded-full">
        {chapterTitle}
      </span>
    </div>
  );
}
