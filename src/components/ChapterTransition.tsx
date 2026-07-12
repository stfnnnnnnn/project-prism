interface ChapterTransitionProps {
  chapterNumber: number;
  totalChapters: number;
  title: string;
  location: string;
  onContinue: () => void;
}

export default function ChapterTransition({ chapterNumber, totalChapters, title, location, onContinue }: ChapterTransitionProps) {
  return (
    <main className="fixed inset-0 overflow-y-auto bg-gradient-to-br from-pink-200 via-white to-blue-200 flex flex-col items-center justify-start p-6 font-sans text-center">
      <div className="animate-fade-slide-in w-full max-w-md bg-white/70 backdrop-blur-md border border-white/50 shadow-xl rounded-3xl p-10 my-auto">
        <p className="uppercase tracking-widest text-xs font-bold text-slate-400 mb-3">
          Chapter {chapterNumber} of {totalChapters}
        </p>
        <h2 className="text-3xl font-extrabold text-slate-800 mb-2">{title}</h2>
        <p className="text-lg text-slate-500 mb-8">📍 {location}</p>
        <button
          onClick={onContinue}
          className="bg-slate-800 text-white px-8 py-4 rounded-full font-bold text-lg shadow-md hover:bg-slate-700 transition-colors"
        >
          Continue
        </button>
      </div>
    </main>
  );
}
