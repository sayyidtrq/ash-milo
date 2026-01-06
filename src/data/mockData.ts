import { User, Memory, TimelineEvent, Reason } from '@/types';

export const VALID_CREDENTIALS = {
  email: 'user@gmail.com',
  password: 'password123'
};

export const USER_DATA: User = {
  email: 'user@gmail.com',
  name: 'Nana'
};

export const MEMORIES: Memory[] = [
  {
    id: 1,
    image: '/images/nana.jpg',
    caption: '',
    date: ''
  },
  {
    id: 2,
    image: '/images/photo2.jpeg',
    caption: '',
    date: ''
  },
  {
    id: 3,
    image: '/images/photo3.jpeg',
    caption: '',
    date: ''
  },
  {
    id: 4,
    image: '/images/photo4.jpeg',
    caption: '',
    date: ''
  },
  {
    id: 5,
    image: '/images/photo5.jpeg',
    caption: '',
    date: ''
  },
   {
    id: 6,
    image: '/images/photo6.jpeg',
    caption: '',
    date: ''
  },
  {
    id: 7,
    image: '/images/photo7.jpeg',
    caption: '',
    date: ''
  },
  {
    id: 8,
    image: '/images/photo8.jpeg',
    caption: '',
    date: ''
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 1,
    date: '2024-01-15',
    title: 'Pertama Kali Kenal',
    description: 'Hari dimana semuanya dimulai...',
    icon: '✨'
  },
  {
    id: 2,
    date: '2024-02-14',
    title: 'Valentine Pertama',
    description: 'Kita ngerayain valentine bareng untuk pertama kalinya',
    icon: '💝'
  },
  {
    id: 3,
    date: '2024-05-20',
    title: 'Moment Special',
    description: 'Hari yang bikin aku makin yakin sama kamu',
    icon: '🌟'
  },
  {
    id: 4,
    date: '2024-12-25',
    title: 'Hari Ini',
    description: 'Hari dimana aku mau tanya sesuatu ke kamu...',
    icon: '💖'
  }
];

export const REASONS: Reason[] = [
  {
    id: 1,
    text: 'I like your personality and how you treat me ! walau kadang ngeselin sih',
  },
  {
    id: 2,
    text: 'I feel safe and comfortable when I am with you',
  },
  {
    id: 3,
    text: 'How you can handle me even when I am being difficult',
  },
  {
    id: 4,
    text: 'UREE SO PRETTYYY , I LOVE UUU , LIKE REALLY REALLY PRETTYYYYY',
  },
  {
    id: 5,
    text: 'if home was a person, it would be you dud',
  },
  {
    id: 6,
    text: 'Ya gitulah yak',
  },
  
];
