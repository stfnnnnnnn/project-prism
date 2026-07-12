"use client";

import { useState } from 'react';
import { avatarOptions } from '@/data/avatars';
import { Player } from '@/types/player';

interface CharacterCreationProps {
  onComplete: (player: Player) => void;
}

export default function CharacterCreation({ onComplete }: CharacterCreationProps) {
  const [name, setName] = useState('');
  const [avatarId, setAvatarId] = useState(avatarOptions[0].id);

  const canContinue = name.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canContinue) return;
    onComplete({ name: name.trim().slice(0, 18), avatarId });
  };

  return (
    <main className="fixed inset-0 overflow-y-auto bg-gradient-to-br from-pink-100 via-white to-blue-100 flex flex-col items-center justify-start p-6 font-sans">
      <form
        onSubmit={handleSubmit}
        className="animate-fade-slide-in w-full max-w-lg bg-white/70 backdrop-blur-md border border-white/50 shadow-xl rounded-3xl p-8 sm:p-10 my-auto"
      >
        <h2 className="text-3xl font-extrabold text-slate-800 mb-2 text-center">Who are you today?</h2>
        <p className="text-slate-600 text-center mb-6">Create your character to join Mia and Jake.</p>

        <label htmlFor="player-name" className="block text-sm font-bold text-slate-600 mb-2">
          Your name
        </label>
        <input
          id="player-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={18}
          placeholder="Type your name"
          autoFocus
          className="w-full px-5 py-3 mb-8 rounded-2xl border border-slate-200 bg-white/80 text-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />

        <p className="block text-sm font-bold text-slate-600 mb-3">Pick your look</p>
        <div className="grid grid-cols-4 gap-3 mb-8">
          {avatarOptions.map((avatar) => {
            const selected = avatar.id === avatarId;
            return (
              <button
                type="button"
                key={avatar.id}
                onClick={() => setAvatarId(avatar.id)}
                className={`flex flex-col items-center gap-2 p-2 rounded-2xl border-2 transition-all ${
                  selected ? 'border-blue-400 bg-blue-50 scale-105' : 'border-transparent hover:border-blue-200'
                }`}
              >
                <img src={avatar.imageUrl} alt={avatar.label} className="w-16 h-16 rounded-full bg-white shadow-sm" />
                <span className="text-xs font-semibold text-slate-600">{avatar.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="submit"
          disabled={!canContinue}
          className="w-full bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-8 py-4 rounded-full font-bold text-lg shadow-md hover:enabled:bg-slate-700 transition-colors"
        >
          Let&apos;s Play!
        </button>
      </form>
    </main>
  );
}
