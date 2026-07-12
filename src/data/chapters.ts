export interface Chapter {
  id: string;
  title: string;
  location: string;
  backgroundUrl: string;
  startNodeId: string;
}

export const chapters: Chapter[] = [
  {
    id: 'playground',
    title: 'The Monkey Bars',
    location: 'Playground',
    backgroundUrl: '/images/bg-playground.svg',
    startNodeId: 'pg_intro',
  },
  {
    id: 'classroom',
    title: 'The Group Project',
    location: 'Classroom',
    backgroundUrl: '/images/bg-classroom.svg',
    startNodeId: 'cr_start',
  },
  {
    id: 'cafeteria',
    title: 'The Pink Lunchbox',
    location: 'Cafeteria',
    backgroundUrl: '/images/bg-cafeteria.svg',
    startNodeId: 'cf_start',
  },
];
