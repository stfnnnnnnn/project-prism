import { chapters } from '@/data/chapters';

interface IntroScreenProps {
  onStart: () => void;
}

export default function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <main className="fixed inset-0 overflow-y-auto bg-gradient-to-br from-pink-100 via-sky-50 to-violet-100 flex flex-col items-center justify-start p-6 font-sans text-center">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(239,68,68,0.10),transparent_35%),radial-gradient(circle_at_85%_15%,rgba(59,130,246,0.12),transparent_35%),radial-gradient(circle_at_50%_90%,rgba(168,85,247,0.10),transparent_40%)]" />

      <div className="animate-fade-slide-in relative w-full max-w-lg bg-white/65 backdrop-blur-md border border-white/50 shadow-xl rounded-3xl p-8 sm:p-10 my-auto">
        <img src="/images/logo.svg" alt="Prism logo" className="animate-float w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-6 drop-shadow-lg" />
        <h1 className="text-4xl font-extrabold tracking-tight mb-1 bg-clip-text text-transparent bg-gradient-to-r from-rose-500 via-amber-500 to-indigo-500">
          PRISM
        </h1>
        <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Reflecting Beyond Stereotypes</p>
        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
          Every voice counts. Step into everyday moments with your friends, make a choice, and see how a few kind
          words can change the story.
        </p>

        <div className="grid grid-cols-3 gap-2 mb-8">
          {chapters.map((chapter, i) => (
            <div key={chapter.id} className="bg-white/70 rounded-2xl p-3 border border-white/60">
              <p className="text-xs font-bold text-slate-400 mb-1">Ch. {i + 1}</p>
              <p className="text-sm font-bold text-slate-700 leading-snug">{chapter.title}</p>
              <p className="text-xs text-slate-500">{chapter.location}</p>
            </div>
          ))}
        </div>

        <button
          onClick={onStart}
          className="bg-slate-800 text-white px-8 py-4 rounded-full font-bold text-lg shadow-md hover:bg-slate-700 transition-colors"
        >
          Start the Adventure
        </button>
      </div>
    </main>
  );
}
