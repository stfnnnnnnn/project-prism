export interface AvatarOption {
  id: string;
  label: string;
  imageUrl: string;
}

export const avatarOptions: AvatarOption[] = [
  { id: 'star', label: 'Star', imageUrl: '/images/avatars/avatar-star.svg' },
  { id: 'comet', label: 'Comet', imageUrl: '/images/avatars/avatar-comet.svg' },
  { id: 'blossom', label: 'Blossom', imageUrl: '/images/avatars/avatar-blossom.svg' },
  { id: 'river', label: 'River', imageUrl: '/images/avatars/avatar-river.svg' },
];
