import { PropsWithChildren } from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function ListItem({ title, subtitle, end, to }: { title: string; subtitle?: string; end?: string; to?: string }) {
  const Wrapper = to ? Link : ('div' as any)
  const props = to ? { to } : {}
  return (
    <Wrapper
      {...props}
      className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/70 transition-colors"
    >
      <div className="min-w-0">
        <div className="text-sm font-medium truncate">{title}</div>
        {subtitle && <div className="text-xs text-gray-500 truncate">{subtitle}</div>}
      </div>
      <div className="flex items-center gap-3 shrink-0">
        {end && <div className="text-xs text-gray-500">{end}</div>}
        <ChevronRight className="h-4 w-4 text-gray-400" />
      </div>
    </Wrapper>
  )
}
