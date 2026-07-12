interface DialogueBoxProps {
  characterName: string;
  displayedText: string;
  isTyping: boolean;
}

export default function DialogueBox({ characterName, displayedText, isTyping }: DialogueBoxProps) {
  return (
    <div className="relative w-full bg-white/85 backdrop-blur-md border border-white/60 shadow-2xl rounded-3xl px-6 py-5 sm:px-8 sm:py-6">
      <div className="absolute -top-5 left-6 sm:left-8 bg-gradient-to-r from-blue-400 to-blue-300 text-white px-6 py-1.5 rounded-full font-bold tracking-wide shadow-md">
        {characterName}
      </div>
      <p className="text-lg sm:text-xl md:text-2xl leading-relaxed mt-2 text-slate-800 min-h-[3.5em] sm:min-h-[3em]">
        &ldquo;{displayedText}
        {isTyping && <span className="animate-cursor-blink">▋</span>}
        &rdquo;
      </p>
    </div>
  );
}
