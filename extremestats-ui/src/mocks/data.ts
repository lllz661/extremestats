export type Athlete = {
  id: number
  first_name: string
  last_name: string
  nickname?: string
  gender?: 'M' | 'F'
  country?: string
  city?: string
  team?: string
  sport_type: 'BMX' | 'SCOOTER' | 'SKATE'
  photo_url?: string
  bio?: string
}

export type Event = {
  id: number
  name: string
  date: string
  location: string
  sport_type: Athlete['sport_type']
  description?: string
  status: 'UPCOMING' | 'PAST'
}

export const athletes: Athlete[] = [
  { id: 1, first_name: 'Alex', last_name: 'Rider', nickname: 'A-Ride', city: 'Moscow', country: 'RU', sport_type: 'BMX', bio: 'BMX райдер, 5 лет в спорте.' },
  { id: 2, first_name: 'Nikita', last_name: 'Street', nickname: 'Nix', city: 'SPB', country: 'RU', sport_type: 'SKATE', bio: 'Скейтер, стрит стиль.' },
  { id: 3, first_name: 'Daniil', last_name: 'Pro', nickname: 'D-Pro', city: 'Kazan', country: 'RU', sport_type: 'SCOOTER', bio: 'Самокатер, финалист нескольких кубков.' },
]

export const events: Event[] = [
  { id: 10, name: 'BMX Open', date: '2025-11-20', location: 'Moscow', sport_type: 'BMX', status: 'UPCOMING' },
  { id: 11, name: 'Skate Jam', date: '2025-10-10', location: 'SPB', sport_type: 'SKATE', status: 'PAST' },
  { id: 12, name: 'Scooter Cup', date: '2025-09-18', location: 'Kazan', sport_type: 'SCOOTER', status: 'PAST' },
]

export const rankings: Record<Athlete['sport_type'], Array<{ athlete_id: number; points: number }>> = {
  BMX: [
    { athlete_id: 1, points: 320 },
    { athlete_id: 3, points: 200 },
  ],
  SKATE: [
    { athlete_id: 2, points: 280 },
  ],
  SCOOTER: [
    { athlete_id: 3, points: 310 },
  ],
}

export type Result = {
  id: number
  athlete_id: number
  event_id: number
  place: number
  points: number
  note?: string
  media_url?: string
  created_at: string
}

export const results: Result[] = [
  { id: 100, athlete_id: 1, event_id: 11, place: 2, points: 120, created_at: '2025-10-10' },
  { id: 101, athlete_id: 1, event_id: 12, place: 1, points: 200, created_at: '2025-09-18' },
  { id: 102, athlete_id: 2, event_id: 11, place: 1, points: 280, created_at: '2025-10-10' },
  { id: 103, athlete_id: 3, event_id: 12, place: 1, points: 310, created_at: '2025-09-18' },
]
