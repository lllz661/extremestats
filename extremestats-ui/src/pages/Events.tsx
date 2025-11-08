import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Table, THead, TR, TH, TD } from '../components/ui/Table'
import { Badge } from '../components/ui/Badge'
import { Select } from '../components/ui/Select'
import { useState } from 'react'
import { Skeleton } from '../components/ui/Skeleton'
import { Empty } from '../components/ui/Empty'
import { Pagination } from '../components/ui/Pagination'
import { ListItem } from '../components/ui/ListItem'

export default function Events() {
  const [sport, setSport] = useState('')
  const [status, setStatus] = useState('')

  const [page, setPage] = useState(1)
  const pageSize = 10

  const query = new URLSearchParams({
    page: String(page),
    page_size: String(pageSize),
    ...(sport ? { sport } : {}),
    ...(status ? { status } : {}),
  })

  const { data, isLoading, isError } = useQuery({
    queryKey: ['events', { sport, status, page }],
    queryFn: async () => {
      const res = await fetch(`/api/events?${query.toString()}`)
      if (!res.ok) throw new Error('Failed to load')
      return res.json() as Promise<{ count: number; results: any[] }>
    },
  })
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Соревнования</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">Список и статусы соревнований.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Все соревнования</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <Select label="Вид спорта" value={sport} onChange={(e)=> setSport(e.target.value)}>
              <option value="">Все</option>
              <option value="BMX">BMX</option>
              <option value="SCOOTER">Самокат</option>
              <option value="SKATE">Скейт</option>
            </Select>
            <Select label="Статус" value={status} onChange={(e)=> setStatus(e.target.value)}>
              <option value="">Любой</option>
              <option value="UPCOMING">Предстоящее</option>
              <option value="PAST">Прошедшее</option>
            </Select>
          </div>

          {isError && <div className="py-6 text-center text-red-500">Ошибка загрузки</div>}

          {isLoading && (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          )}

          {!isLoading && (data?.results?.length ?? 0) === 0 && (
            <Empty title="Соревнования не найдены">Измените фильтры или сбросьте их.</Empty>
          )}

          {!isLoading && (data?.results?.length ?? 0) > 0 && (
            <>
              {/* Mobile list view */}
              <div className="grid gap-2 sm:hidden">
                {data!.results.map((e:any) => (
                  <ListItem
                    key={e.id}
                    title={e.name}
                    subtitle={`${e.date} • ${e.location}`}
                    end={e.sport_type}
                  />
                ))}
              </div>

              {/* Desktop table */}
              <div className="hidden sm:block">
                <Table>
                  <THead>
                    <TR>
                      <TH>Название</TH>
                      <TH>Дата</TH>
                      <TH>Локация</TH>
                      <TH>Спорт</TH>
                      <TH>Статус</TH>
                    </TR>
                  </THead>
                  <tbody>
                    {data!.results.map((e:any)=> (
                      <TR key={e.id}>
                        <TD className="font-medium">{e.name}</TD>
                        <TD>{e.date}</TD>
                        <TD>{e.location}</TD>
                        <TD>{e.sport_type}</TD>
                        <TD>
                          <Badge color={e.status === 'UPCOMING' ? 'blue' : 'green'}>
                            {e.status === 'UPCOMING' ? 'Предстоящее' : 'Прошедшее'}
                          </Badge>
                        </TD>
                      </TR>
                    ))}
                  </tbody>
                </Table>
              </div>

              <Pagination page={page} pageSize={pageSize} total={data!.count} onPageChange={setPage} />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
