import { Player } from '@/types/player';
import { BadgeInfo } from '@/types/badge';
import BadgeGlow from './BadgeGlow';
import StarRating from './StarRating';

interface ChapterSummary {
  title: string;
  badge: BadgeInfo;
  stars: number;
}

interface EndScreenProps {
  overallStars: number;
  overallBadge: BadgeInfo;
  chapterSummaries: ChapterSummary[];
  player: Player;
  onRestart: () => void;
  onNewCharacter: () => void;
}

export default function EndScreen({ overallStars, overallBadge, chapterSummaries, player, onRestart, onNewCharacter }: EndScreenProps) {
  return (
    <main className="fixed inset-0 overflow-y-auto bg-gradient-to-br from-pink-100 via-white to-blue-100 flex flex-col items-center justify-start p-6 font-sans text-center">
      <div className="animate-fade-slide-in w-full max-w-xl bg-white/75 backdrop-blur-md border border-white/50 shadow-2xl rounded-3xl p-8 sm:p-10 my-auto">
        <p className="uppercase tracking-widest text-xs font-bold text-slate-400 mb-2">Adventure Complete</p>
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-rose-500 via-amber-500 to-indigo-500">
          Great job, {player.name}!
        </h2>

        <StarRating rating={overallStars} />

        <div className="animate-pop-in mt-6 mb-8 mx-auto max-w-xs bg-white/80 border border-white/70 rounded-2xl p-5 shadow-md flex flex-col items-center">
          <div className="relative w-16 h-16 mb-3">
            <BadgeGlow />
            <div
              className={`animate-badge-pulse relative w-16 h-16 rounded-full bg-gradient-to-br ${overallBadge.gradient} flex items-center justify-center shadow-md overflow-hidden`}
            >
              <span className="animate-shimmer-sweep absolute inset-y-0 w-6 bg-white/40 blur-sm" />
              <svg viewBox="0 0 24 24" className="relative w-8 h-8" fill="white">
                <path d="M12 2l2.6 5.7 6.2.6-4.7 4.2 1.4 6.1L12 15.9 6.5 18.6l1.4-6.1L3.2 8.3l6.2-.6L12 2z" />
              </svg>
            </div>
          </div>
          <p className="uppercase tracking-widest text-xs font-bold text-slate-400 mb-1">Overall Badge</p>
          <h3 className="font-bold text-lg text-slate-800">{overallBadge.label}</h3>
        </div>

        <p className="uppercase tracking-widest text-xs font-bold text-slate-400 mb-3">Chapter Recap</p>
        <div className="space-y-2 mb-8 text-left">
          {chapterSummaries.map((c) => (
            <div
              key={c.title}
              className="flex items-center justify-between gap-3 bg-white/70 border border-white/60 rounded-2xl px-4 py-3"
            >
              <div className="min-w-0">
                <p className="font-bold text-slate-800 text-sm truncate">{c.title}</p>
                <p className="text-xs text-slate-500">{c.badge.label}</p>
              </div>
              <StarRating rating={c.stars} max={5} size="sm" />
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onRestart}
            className="bg-slate-800 text-white px-6 py-3 rounded-full font-bold shadow-md hover:bg-slate-700 transition-colors"
          >
            Play Again
          </button>
          <button
            onClick={onNewCharacter}
            className="bg-white text-slate-700 border border-slate-200 px-6 py-3 rounded-full font-bold shadow-sm hover:bg-slate-50 transition-colors"
          >
            New Character
          </button>
        </div>
      </div>
    </main>
  );
}
