import { http, HttpResponse } from 'msw'
import { athletes, events, rankings, results } from './data'

function paginate<T>(items: T[], page = 1, pageSize = 10) {
  const start = (page - 1) * pageSize
  const end = start + pageSize
  return {
    count: items.length,
    next: end < items.length ? page + 1 : null,
    previous: start > 0 ? page - 1 : null,
    results: items.slice(start, end),
  }
}

export const handlers = [
  // Athletes list
  http.get('/api/athletes', ({ request }) => {
    const url = new URL(request.url)
    const search = url.searchParams.get('search')?.toLowerCase() || ''
    const sport = url.searchParams.get('sport') || ''
    const city = url.searchParams.get('city') || ''
    const page = Number(url.searchParams.get('page') || '1')
    const pageSize = Number(url.searchParams.get('page_size') || '10')

    let data = athletes
    if (search) data = data.filter(a => `${a.first_name} ${a.last_name} ${a.nickname}`.toLowerCase().includes(search))
    if (sport) data = data.filter(a => a.sport_type === sport)
    if (city) data = data.filter(a => a.city === city)

    return HttpResponse.json(paginate(data, page, pageSize))
  }),

  // Athlete detail
  http.get('/api/athletes/:id', ({ params }) => {
    const id = Number(params.id)
    const athlete = athletes.find(a => a.id === id)
    if (!athlete) return HttpResponse.json({ detail: 'Not found' }, { status: 404 })
    return HttpResponse.json(athlete)
  }),

  // Events list
  http.get('/api/events', ({ request }) => {
    const url = new URL(request.url)
    const sport = url.searchParams.get('sport') || ''
    const status = url.searchParams.get('status') || ''
    const page = Number(url.searchParams.get('page') || '1')
    const pageSize = Number(url.searchParams.get('page_size') || '10')

    let data = events
    if (sport) data = data.filter(e => e.sport_type === sport)
    if (status) data = data.filter(e => e.status === status)

    return HttpResponse.json(paginate(data, page, pageSize))
  }),

  // Rankings
  http.get('/api/rankings', ({ request }) => {
    const url = new URL(request.url)
    const sport = url.searchParams.get('sport') || 'BMX'
    const limit = Number(url.searchParams.get('limit') || '10')

    const data = rankings[sport] || []
    return HttpResponse.json(data.slice(0, limit))
  }),

  // Results with filters (athlete_id, event_id)
  http.get('/api/results', ({ request }) => {
    const url = new URL(request.url)
    const athleteId = url.searchParams.get('athlete_id')
    const eventId = url.searchParams.get('event_id')
    let data = results
    if (athleteId) data = data.filter(r => r.athlete_id === Number(athleteId))
    if (eventId) data = data.filter(r => r.event_id === Number(eventId))
    return HttpResponse.json(data)
  }),
]
