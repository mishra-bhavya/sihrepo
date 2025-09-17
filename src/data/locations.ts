import { LocationData } from './types'

export const locations: LocationData[] = [
  {
    slug: 'rumtek-monastery',
    name: 'Rumtek Monastery',
    category: 'monastery',
    summary: 'The seat of the Karmapa, with stunning Tibetan architecture and spiritual heritage.',
    details: [
      'Rumtek Monastery, located near Gangtok, is one of the most important seats of the Kagyu lineage.',
      'It houses rare manuscripts and artworks, with a golden stupa and intricate murals.',
      'The annual Cham dance festival draws devotees and visitors alike.'
    ],
    image: '',
    coords: { x: 20, y: 30 },
    levels: [
      {
        id: 1,
        title: 'Novice Monk',
        questions: [
          {
            id: 'q1',
            prompt: 'Which Buddhist lineage is associated with Rumtek Monastery?',
            options: [
              { id: 'a', text: 'Gelug' },
              { id: 'b', text: 'Kagyu' },
              { id: 'c', text: 'Nyingma' },
              { id: 'd', text: 'Sakya' },
            ],
            answerId: 'b',
            explain: 'Rumtek is the seat of the Karmapa, the head of the Kagyu lineage.'
          },
          {
            id: 'q2',
            prompt: 'Rumtek is near which city?',
            options: [
              { id: 'a', text: 'Pelling' },
              { id: 'b', text: 'Namchi' },
              { id: 'c', text: 'Gangtok' },
              { id: 'd', text: 'Yuksom' },
            ],
            answerId: 'c',
          }
        ]
      },
      {
        id: 2,
        title: 'Scholar',
        questions: [
          {
            id: 'q3',
            prompt: 'What unique festival with masked dances is celebrated at Rumtek?',
            options: [
              { id: 'a', text: 'Cham dance' },
              { id: 'b', text: 'Bihu' },
              { id: 'c', text: 'Losar only' },
              { id: 'd', text: 'Navratri' },
            ],
            answerId: 'a',
          }
        ]
      }
    ]
  },
  {
    slug: 'pemayangtse-monastery',
    name: 'Pemayangtse Monastery',
    category: 'monastery',
    summary: 'One of the oldest monasteries in Sikkim, overlooking the Kanchenjunga range.',
    details: [
      'Founded in the 17th century, Pemayangtse is renowned for its serene setting and wooden sculptures.',
      'It is associated with the Nyingma order and features the famed Sangtok Palri model.'
    ],
    coords: { x: 55, y: 35 },
    levels: [
      {
        id: 1,
        title: 'Adept',
        questions: [
          {
            id: 'q1',
            prompt: 'Pemayangtse belongs to which order?',
            options: [
              { id: 'a', text: 'Nyingma' },
              { id: 'b', text: 'Gelug' },
              { id: 'c', text: 'Kagyu' },
              { id: 'd', text: 'Sakya' },
            ],
            answerId: 'a',
          }
        ]
      }
    ]
  },
  {
    slug: 'tsomgo-lake',
    name: 'Tsomgo Lake',
    category: 'nature',
    summary: 'A glacial lake at high altitude, famous for its changing colors and spiritual significance.',
    details: [
      'Also called Changu Lake, it freezes in winter and blooms with flowers around spring.',
      'Yaks and prayer flags make the landscape iconic for visitors.'
    ],
    coords: { x: 75, y: 25 },
    levels: [
      {
        id: 1,
        title: 'Explorer',
        questions: [
          {
            id: 'q1',
            prompt: 'Tsomgo Lake is also known as…',
            options: [
              { id: 'a', text: 'Gurudongmar' },
              { id: 'b', text: 'Changu' },
              { id: 'c', text: 'Himalaya Lake' },
              { id: 'd', text: 'Rumtek Lake' },
            ],
            answerId: 'b',
          }
        ]
      }
    ]
  },
  {
    slug: 'namchi-char-dham',
    name: 'Namchi Char Dham',
    category: 'heritage',
    summary: 'A cultural and spiritual complex featuring replicas of India’s Char Dham temples.',
    details: [
      'Located in Namchi, it attracts pilgrims and tourists with panoramic views and grand statues.',
      'A blend of architecture and devotion creates a unique experience in Sikkim.'
    ],
    coords: { x: 40, y: 60 },
    levels: [
      {
        id: 1,
        title: 'Pilgrim',
        questions: [
          {
            id: 'q1',
            prompt: 'Which town hosts the Char Dham complex?',
            options: [
              { id: 'a', text: 'Namchi' },
              { id: 'b', text: 'Gyalshing' },
              { id: 'c', text: 'Mangan' },
              { id: 'd', text: 'Rangpo' },
            ],
            answerId: 'a',
          }
        ]
      }
    ]
  },
  {
    slug: 'rabdentse-ruins',
    name: 'Rabdentse Ruins',
    category: 'heritage',
    summary: 'The archaeological remains of Sikkim’s former capital offering history and views.',
    details: [
      'Ruins of palaces and chortens narrate the early kingdom’s story.',
      'A forested walk leads to scenic viewpoints over valleys and peaks.'
    ],
    coords: { x: 58, y: 48 },
    levels: [
      {
        id: 1,
        title: 'Historian',
        questions: [
          {
            id: 'q1',
            prompt: 'Rabdentse was the former capital of…',
            options: [
              { id: 'a', text: 'Sikkim' },
              { id: 'b', text: 'Bhutan' },
              { id: 'c', text: 'Nepal' },
              { id: 'd', text: 'Tibet' },
            ],
            answerId: 'a',
          }
        ]
      }
    ]
  }
]

export function getLocationBySlug(slug?: string) {
  return locations.find(l => l.slug === slug)
}
