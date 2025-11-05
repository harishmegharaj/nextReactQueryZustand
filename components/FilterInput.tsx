'use client'
import { useFilterStore } from '@/store/filterStore'

export default function FilterInput() {
  const { filter, setFilter } = useFilterStore()
  return (
    <input
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
      placeholder="Filter tasks..."
      className="border p-2 rounded-md mb-4 w-full"
    />
  )
}
