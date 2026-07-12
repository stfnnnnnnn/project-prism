import { BADGES } from '@/data/badges';
import { DebriefCopy } from '@/data/debriefs';
import BadgeGlow from './BadgeGlow';
import StarRating from './StarRating';

interface ChapterDebriefProps {
  chapterId: string;
  badgeKey: keyof typeof BADGES;
  stars: number;
  copy: DebriefCopy;
  onContinue: () => void;
}

const SECTIONS: {
  key: keyof DebriefCopy;
  label: string;
  color: string;
  italic?: boolean;
  icon: React.ReactNode;
}[] = [
  {
    key: 'whatHappened',
    label: 'What happened',
    color: 'text-blue-400',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-blue-400">
        <path
          d="M4 5.5A1.5 1.5 0 0 1 5.5 4H15l5 5v9.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-13Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M14.5 4.2V9h4.8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M8 13h8M8 16.5h5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'whyItMatters',
    label: 'Why it matters',
    color: 'text-pink-400',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-pink-400">
        <path
          d="M12 20.5c-.3 0-.6-.1-.9-.3C7.6 17.8 4 14.8 4 10.9 4 8.2 6.1 6 8.8 6c1.3 0 2.5.6 3.2 1.6C12.7 6.6 13.9 6 15.2 6 17.9 6 20 8.2 20 10.9c0 3.9-3.6 6.9-7.1 9.3-.3.2-.6.3-.9.3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M12 8.5v6M9 11.5h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'thinkAboutIt',
    label: 'Think about it',
    color: 'text-emerald-500',
    italic: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-emerald-500">
        <circle cx="12" cy="11" r="7.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M9.8 9.3a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1.3.9-1.3 1.7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="16" r="1" fill="currentColor" />
        <path d="M8 21l1.6-2.8M16 21l-1.6-2.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function ChapterDebrief({ badgeKey, stars, copy, onContinue }: ChapterDebriefProps) {
  const badge = BADGES[badgeKey];

  return (
    <main className="fixed inset-0 overflow-y-auto bg-gradient-to-br from-pink-100 via-white to-blue-100 flex flex-col items-center justify-start p-6 font-sans">
      <div className="animate-fade-slide-in w-full max-w-xl bg-white/80 backdrop-blur-md border border-white/50 shadow-2xl rounded-3xl p-8 sm:p-10 my-auto">
        <div className="text-center mb-6">
          <div className="relative mx-auto mb-4 w-20 h-20">
            <BadgeGlow />
            <div
              className={`animate-badge-pulse relative w-20 h-20 rounded-full bg-gradient-to-br ${badge.gradient} flex items-center justify-center shadow-lg overflow-hidden`}
            >
              <span className="animate-shimmer-sweep absolute inset-y-0 w-8 bg-white/40 blur-sm" />
              <svg viewBox="0 0 24 24" className="relative w-10 h-10" fill="white">
                <path d="M12 2l2.6 5.7 6.2.6-4.7 4.2 1.4 6.1L12 15.9 6.5 18.6l1.4-6.1L3.2 8.3l6.2-.6L12 2z" />
              </svg>
            </div>
          </div>
          <p className="uppercase tracking-widest text-xs font-bold text-slate-400 mb-1">Badge Earned</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-3">{badge.label}</h2>
          <StarRating rating={stars} />
        </div>

        <div className="space-y-3 text-left">
          {SECTIONS.map((section) => (
            <div key={section.key} className="bg-white/70 rounded-2xl p-4 border border-white/60">
              <p className={`flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide mb-1.5 ${section.color}`}>
                {section.icon}
                {section.label}
              </p>
              <p className={`text-slate-700 leading-relaxed ${section.italic ? 'italic' : ''}`}>{copy[section.key]}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={onContinue}
            className="bg-slate-800 text-white px-8 py-3.5 rounded-full font-bold text-lg shadow-md hover:bg-slate-700 transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </main>
  );
}
