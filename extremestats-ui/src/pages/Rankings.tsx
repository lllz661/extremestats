import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Table, THead, TR, TH, TD } from '../components/ui/Table'

export default function Rankings() {
  const { data, isLoading } = useQuery({
    queryKey: ['rankings','BMX',10],
    queryFn: async () => {
      const res = await fetch('/api/rankings?sport=BMX&limit=10')
      if (!res.ok) throw new Error('Failed to load')
      return res.json() as Promise<Array<{athlete_id:number;points:number}>>
    }
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Рейтинг</h1>
        <p className="mt-2 text-gray-600">Топ-10 (BMX). Фильтры и графики добавим далее.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>BMX — Топ 10</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="py-6 text-center text-gray-500">Загрузка…</div>
          ) : (
            <Table>
              <THead>
                <TR>
                  <TH>Athlete ID</TH>
                  <TH>Очки</TH>
                </TR>
              </THead>
              <tbody>
                {data?.map((r)=> (
                  <TR key={r.athlete_id}>
                    <TD className="font-medium">{r.athlete_id}</TD>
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
