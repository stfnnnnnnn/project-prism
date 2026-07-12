import { Character } from '@/types/character';

export const characters: Record<string, Character> = {
  mia: {
    id: 'mia',
    name: 'Mia',
    imageUrl: '/images/char-friend.svg',
    role: 'Friend',
  },
  jake: {
    id: 'jake',
    name: 'Jake',
    imageUrl: '/images/char-bully.svg',
    role: 'Classmate',
  },
  coach: {
    id: 'coach',
    name: 'Coach Lee',
    imageUrl: '/images/char-teacher.svg',
    role: 'PE Teacher',
  },
  clark: {
    id: 'clark',
    name: 'Clark',
    imageUrl: '/images/char-clark.svg',
    role: 'Classmate',
  },
  mary: {
    id: 'mary',
    name: 'Mary',
    imageUrl: '/images/char-mary.svg',
    role: 'Friend',
  },
  missLea: {
    id: 'missLea',
    name: 'Miss Lea',
    imageUrl: '/images/char-miss-lea.svg',
    role: 'Caretaker',
  },
};
