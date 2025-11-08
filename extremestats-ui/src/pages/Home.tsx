import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-600 to-brand-400 opacity-90 dark:opacity-80" />
        <div className="relative px-6 py-12 sm:px-10 sm:py-16 text-white">
          <h1 className="text-4xl font-bold tracking-tight">ExtremeStats</h1>
          <p className="mt-3 max-w-2xl text-white/90">Статистика спортсменов, результаты соревнований и рейтинги для BMX, Самоката и Скейта — в одном месте.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/athletes"><Button variant="secondary">Смотреть спортсменов</Button></a>
            <a href="/events"><Button variant="ghost" className="bg-white/10 hover:bg-white/20 text-white">Смотреть соревнования</Button></a>
          </div>
        </div>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Текущие лидеры</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-24 flex items-center justify-center text-gray-500">Скоро</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Ближайшие соревнования</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-24 flex items-center justify-center text-gray-500">Скоро</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
