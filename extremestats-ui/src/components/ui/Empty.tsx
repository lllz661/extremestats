import { PropsWithChildren } from 'react'

export function Empty({ title = 'Ничего не найдено', children }: PropsWithChildren<{ title?: string }>) {
  return (
    <div className="py-10 text-center">
      <div className="text-lg font-medium text-gray-700 dark:text-gray-300">{title}</div>
      {children && <div className="mt-2 text-sm text-gray-500">{children}</div>}
    </div>
  )
}
