interface CharacterCardProps {
  name: string;
  imageUrl: string;
  size?: 'sm' | 'md';
}

export default function CharacterCard({ name, imageUrl, size = 'sm' }: CharacterCardProps) {
  const dimension = size === 'sm' ? 'w-12 h-12' : 'w-20 h-20';

  return (
    <div className="flex items-center gap-2 bg-white/70 backdrop-blur-md border border-white/60 rounded-full pl-1 pr-4 py-1 shadow-md">
      <img src={imageUrl} alt={name} className={`${dimension} rounded-full bg-white`} />
      <span className="text-sm font-bold text-slate-700">{name}</span>
    </div>
  );
}
