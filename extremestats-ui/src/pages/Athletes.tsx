import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { DataTable } from '../components/DataTable'
import { DebouncedInput } from '../components/ui/DebouncedInput'
import { Select } from '../components/ui/Select'
import { useState } from 'react'
import { createColumnHelper } from '@tanstack/react-table'
import { Link } from 'react-router-dom'
import { Skeleton } from '../components/ui/Skeleton'
import { Empty } from '../components/ui/Empty'
import { Pagination } from '../components/ui/Pagination'
import { ListItem } from '../components/ui/ListItem'

export default function Athletes() {
  const [search, setSearch] = useState('')
  const [sport, setSport] = useState('')
  const [city, setCity] = useState('')

  const [page, setPage] = useState(1)
  const pageSize = 10

  const query = new URLSearchParams({
    page: String(page),
    page_size: String(pageSize),
    ...(search ? { search } : {}),
    ...(sport ? { sport } : {}),
    ...(city ? { city } : {}),
  })

  const { data, isLoading, isError } = useQuery({
    queryKey: ['athletes', { search, sport, city, page }],
    queryFn: async () => {
      const res = await fetch(`/api/athletes?${query.toString()}`)
      if (!res.ok) throw new Error('Failed to load')
      return res.json() as Promise<{count:number;results:any[]}>
    }
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Спортсмены</h1>
        <p className="mt-2 text-gray-600">Список спортсменов с базовой информацией.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Все спортсмены</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
              <DebouncedInput
                label="Поиск"
                placeholder="ФИО или ник"
                value={search}
                onValueChange={setSearch}
              />
              <Select label="Вид спорта" value={sport} onChange={(e)=> setSport(e.target.value)}>
                <option value="">Все</option>
                <option value="BMX">BMX</option>
                <option value="SCOOTER">Самокат</option>
                <option value="SKATE">Скейт</option>
              </Select>
              <Select label="Город" value={city} onChange={(e)=> setCity(e.target.value)}>
                <option value="">Все</option>
                <option value="Moscow">Moscow</option>
                <option value="SPB">SPB</option>
                <option value="Kazan">Kazan</option>
              </Select>
            </div>
          </div>
          {isError && (
            <div className="py-6 text-center text-red-500">Ошибка загрузки</div>
          )}

          {isLoading && (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          )}

          {!isLoading && (data?.results?.length ?? 0) === 0 && (
            <Empty title="Ничего не найдено">Измените фильтры или сбросьте их.</Empty>
          )}

          {!isLoading && (data?.results?.length ?? 0) > 0 && (
            <>
              {/* Mobile list view */}
              <div className="grid gap-2 sm:hidden">
                {data!.results.map((a:any) => (
                  <ListItem
                    key={a.id}
                    to={`/athletes/${a.id}`}
                    title={`${a.first_name} ${a.last_name}`}
                    subtitle={`${a.nickname || '—'} • ${a.city || '—'}`}
                    end={a.sport_type}
                  />
                ))}
              </div>

              {/* Desktop table */}
              <div className="hidden sm:block">
                <AthletesTable rows={data!.results} />
              </div>

              <Pagination page={page} pageSize={pageSize} total={data!.count} onPageChange={setPage} />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

type AthleteRow = {
  id: number
  first_name: string
  last_name: string
  nickname?: string
  city?: string
  sport_type: string
}

const columnHelper = createColumnHelper<AthleteRow>()

function AthletesTable({ rows }: { rows: AthleteRow[] }) {
  const columns = [
    columnHelper.accessor(row => `${row.first_name} ${row.last_name}`, {
      id: 'name',
      header: 'Имя',
      cell: ({ row, getValue }) => (
        <Link to={`/athletes/${row.original.id}`} className="text-brand-600 hover:underline font-medium">
          {getValue()}
        </Link>
      ),
      sortingFn: 'alphanumeric',
    }),
    columnHelper.accessor('nickname', {
      header: 'Ник',
      cell: info => info.getValue() || '-',
    }),
    columnHelper.accessor('city', {
      header: 'Город',
      cell: info => info.getValue() || '-',
    }),
    columnHelper.accessor('sport_type', {
      header: 'Вид спорта',
    }),
  ]
  return <DataTable columns={columns} data={rows} />
}
