interface ChoiceButtonProps {
  text: string;
  onClick: () => void;
  index?: number;
}

export default function ChoiceButton({ text, onClick, index = 0 }: ChoiceButtonProps) {
  return (
    <button
      onClick={onClick}
      style={{ animationDelay: `${index * 120}ms` }}
      className="animate-slide-in-right w-full text-left px-5 py-4 bg-white/95 hover:bg-white border border-white/70 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:scale-[1.015] active:translate-y-0 active:scale-100 transition-all duration-200 text-base sm:text-lg text-slate-700 font-semibold"
    >
      {text}
    </button>
  );
}
