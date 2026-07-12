interface StarRatingProps {
  rating: number;
  max?: number;
  size?: 'sm' | 'lg';
}

const SIZE_CLASS: Record<'sm' | 'lg', string> = {
  sm: 'w-4 h-4',
  lg: 'w-10 h-10 sm:w-12 sm:h-12',
};

export default function StarRating({ rating, max = 5, size = 'lg' }: StarRatingProps) {
  return (
    <div className="flex items-center justify-center gap-1.5 sm:gap-2">
      {Array.from({ length: max }, (_, i) => i + 1).map((n) => {
        const filled = n <= rating;
        return (
          <svg
            key={n}
            viewBox="0 0 24 24"
            style={{ animationDelay: `${n * 120}ms` }}
            className={`animate-star-pop ${SIZE_CLASS[size]} ${filled ? 'text-amber-400' : 'text-slate-200'}`}
            fill={filled ? 'currentColor' : 'none'}
            stroke={filled ? 'none' : 'currentColor'}
            strokeWidth="1.5"
          >
            <path d="M12 2l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7L12 16.9 5.9 20.2l1.5-6.7-5.1-4.6 6.8-.7L12 2z" />
          </svg>
        );
      })}
    </div>
  );
}
