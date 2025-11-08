import { Button } from './Button'

export function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
}: {
  page: number
  pageSize: number
  total: number
  onPageChange: (p: number) => void
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const prev = () => onPageChange(Math.max(1, page - 1))
  const next = () => onPageChange(Math.min(totalPages, page + 1))

  return (
    <div className="flex items-center justify-between gap-3 pt-4">
      <div className="text-sm text-gray-600 dark:text-gray-400">
        Стр. {page} из {totalPages}
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" onClick={prev} disabled={page <= 1}>Назад</Button>
        <Button variant="ghost" onClick={next} disabled={page >= totalPages}>Вперёд</Button>
      </div>
    </div>
  )
}
