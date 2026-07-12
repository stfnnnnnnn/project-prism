import { ChoiceTier } from '@/types/choice';

interface FeedbackBannerProps {
  tier: ChoiceTier;
  text: string;
  onContinue: () => void;
}

const TIER_META: Record<ChoiceTier, { label: string; gradient: string; icon: React.ReactNode }> = {
  affirm: {
    label: 'Great Choice!',
    gradient: 'from-emerald-400 to-teal-500',
    icon: (
      <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
        <path d="M12 2l2.6 5.7 6.2.6-4.7 4.2 1.4 6.1L12 15.9 6.5 18.6l1.4-6.1L3.2 8.3l6.2-.6L12 2z" />
      </svg>
    ),
  },
  question: {
    label: 'Good Question!',
    gradient: 'from-blue-400 to-cyan-500',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white">
        <circle cx="12" cy="12" r="10" fill="white" opacity="0.2" />
        <path
          d="M9.5 9.3a2.5 2.5 0 1 1 3.7 2.2c-.8.5-1.2 1-1.2 1.9"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="16.6" r="1.05" fill="currentColor" />
      </svg>
    ),
  },
  negate: {
    label: "Let's Think Again",
    gradient: 'from-amber-400 to-orange-500',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white">
        <circle cx="12" cy="12" r="10" fill="white" opacity="0.2" />
        <path d="M12 8v5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="12" cy="16.2" r="1.15" fill="currentColor" />
      </svg>
    ),
  },
};

export default function FeedbackBanner({ tier, text, onContinue }: FeedbackBannerProps) {
  const meta = TIER_META[tier];

  return (
    <div className="fixed top-0 inset-x-0 z-40 flex justify-center px-3 pt-3 sm:pt-5">
      <div className="animate-slide-down-banner w-full max-w-2xl bg-white/95 backdrop-blur-md border border-white/70 rounded-3xl shadow-2xl p-4 sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className={`flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br ${meta.gradient} flex items-center justify-center shadow-md`}>
            {meta.icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-slate-400 mb-0.5">{meta.label}</p>
            <p className="text-sm sm:text-base text-slate-700 leading-snug">{text}</p>
          </div>
          <button
            onClick={onContinue}
            className="flex-shrink-0 flex items-center gap-1.5 bg-slate-800 text-white px-4 py-2.5 sm:px-5 sm:py-3 rounded-full hover:bg-slate-700 transition-colors font-bold text-sm shadow-md"
          >
            Continue
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
