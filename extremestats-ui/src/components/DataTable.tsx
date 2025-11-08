import React from 'react'
import type { ColumnDef, SortingState } from '@tanstack/react-table'
import { flexRender, getCoreRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table'
import { Table, THead, TR, TH, TD } from './ui/Table'
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react'

export type DataTableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
}

export function DataTable<TData, TValue>({ columns, data }: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([])

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <Table>
      <THead>
        {table.getHeaderGroups().map(headerGroup => (
          <TR key={headerGroup.id}>
            {headerGroup.headers.map(header => {
              const sorted = header.column.getIsSorted()
              return (
                <TH key={header.id} className="select-none">
                  {header.isPlaceholder ? null : (
                    <button onClick={header.column.getToggleSortingHandler()} className="inline-flex items-center gap-1 group">
                      <span>{flexRender(header.column.columnDef.header, header.getContext())}</span>
                      {sorted === 'asc' && <ArrowUp className="h-3.5 w-3.5 text-gray-500" />}
                      {sorted === 'desc' && <ArrowDown className="h-3.5 w-3.5 text-gray-500" />}
                      {!sorted && <ArrowUpDown className="h-3.5 w-3.5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />}
                    </button>
                  )}
                </TH>
              )
            })}
          </TR>
        ))}
      </THead>
      <tbody>
        {table.getRowModel().rows.map(row => (
          <TR key={row.id}>
            {row.getVisibleCells().map(cell => (
              <TD key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TD>
            ))}
          </TR>
        ))}
      </tbody>
    </Table>
  )
}
