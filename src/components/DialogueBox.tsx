interface DialogueBoxProps {
  characterName: string;
  displayedText: string;
  isTyping: boolean;
  onContinue?: () => void;
  showContinue?: boolean;
}

export default function DialogueBox({ characterName, displayedText, isTyping, onContinue, showContinue }: DialogueBoxProps) {
  return (
    <div className="relative w-full bg-white/85 backdrop-blur-md border border-white/60 shadow-2xl rounded-3xl px-6 py-5 sm:px-8 sm:py-6">
      <div className="absolute -top-5 left-6 sm:left-8 bg-gradient-to-r from-blue-400 to-blue-300 text-white px-6 py-1.5 rounded-full font-bold tracking-wide shadow-md">
        {characterName}
      </div>

      {showContinue && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onContinue?.();
          }}
          aria-label="Continue"
          className="lg:hidden absolute -top-4 right-4 w-10 h-10 rounded-full bg-slate-800 text-white shadow-md flex items-center justify-center active:scale-95 transition-transform"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      <p className="text-lg sm:text-xl md:text-2xl leading-relaxed mt-2 text-slate-800 min-h-[2.5em] sm:min-h-[3em]">
        &ldquo;{displayedText}
        {isTyping && <span className="animate-cursor-blink">▋</span>}
        &rdquo;
      </p>
    </div>
  );
}
