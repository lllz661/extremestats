import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Table, THead, TR, TH, TD } from '../components/ui/Table'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title as ChartTitle,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ChartTitle, Tooltip, Legend)

export default function AthleteProfile() {
  const { id } = useParams()

  const athleteQuery = useQuery({
    queryKey: ['athlete', id],
    queryFn: async () => {
      const res = await fetch(`/api/athletes/${id}`)
      if (!res.ok) throw new Error('Failed to load athlete')
      return res.json() as Promise<{
        id: number
        first_name: string
        last_name: string
        nickname?: string
        city?: string
        country?: string
        team?: string
        sport_type: string
        bio?: string
        photo_url?: string
      }>
    }
  })

  const resultsQuery = useQuery({
    queryKey: ['results', { athlete_id: id }],
    queryFn: async () => {
      const res = await fetch(`/api/results?athlete_id=${id}`)
      if (!res.ok) throw new Error('Failed to load results')
      return res.json() as Promise<Array<{ id:number; event_id:number; place:number; points:number; created_at:string }>>
    }
  })

  if (athleteQuery.isLoading) return <div>Загрузка профиля…</div>
  if (!athleteQuery.data) return <div>Спортсмен не найден</div>

  const athlete = athleteQuery.data
  const results = resultsQuery.data ?? []
  const sorted = [...results].sort((a,b) => a.created_at.localeCompare(b.created_at))

  const chartData = {
    labels: sorted.map(r => r.created_at),
    datasets: [
      {
        label: 'Очки',
        data: sorted.map(r => r.points),
        borderColor: '#2f84ff',
        backgroundColor: 'rgba(47,132,255,0.3)',
        tension: 0.3,
        pointRadius: 4,
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { x: { grid: { display: false } }, y: { beginAtZero: true } }
  } as const

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{athlete.first_name} {athlete.last_name} {athlete.nickname ? `(${athlete.nickname})` : ''}</h1>
        <p className="mt-2 text-gray-600">{athlete.sport_type} • {athlete.city || 'Город неизвестен'} • {athlete.team || 'Без команды'}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Профиль</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div className="h-64">
                <Line data={chartData} options={chartOptions} />
              </div>
            </div>
            <div className="space-y-2">
              <div><span className="text-sm text-gray-500">Город:</span> <span className="font-medium">{athlete.city || '-'}</span></div>
              <div><span className="text-sm text-gray-500">Страна:</span> <span className="font-medium">{athlete.country || '-'}</span></div>
              <div><span className="text-sm text-gray-500">Команда:</span> <span className="font-medium">{athlete.team || '-'}</span></div>
              {athlete.bio && (
                <div className="pt-2">
                  <div className="text-sm text-gray-500">О спортсмене</div>
                  <div className="text-sm">{athlete.bio}</div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Последние результаты</CardTitle>
        </CardHeader>
        <CardContent>
          {resultsQuery.isLoading ? (
            <div className="py-6 text-center text-gray-500">Загрузка результатов…</div>
          ) : (
            <Table>
              <THead>
                <TR>
                  <TH>Дата</TH>
                  <TH>Место</TH>
                  <TH>Очки</TH>
                </TR>
              </THead>
              <tbody>
                {sorted.map(r => (
                  <TR key={r.id}>
                    <TD>{r.created_at}</TD>
                    <TD>{r.place}</TD>
                    <TD>{r.points}</TD>
                  </TR>
                ))}
              </tbody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
