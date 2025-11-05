'use client'
import { useQuery } from '@tanstack/react-query'
import { fetchTasks } from '@/lib/api/fetcher'
import { useFilterStore } from '@/store/filterStore'
import TaskItem from './TaskItem'

export default function TaskList() {
  const filter = useFilterStore(state => state.filter)

  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
  })

  const filtered = data.filter((t: any) =>
    t.title.toLowerCase().includes(filter.toLowerCase())
  )

  if (isLoading) return <div>Loading tasks...</div>
  if (isError) return <div className="text-red-600">Error: {(error as Error).message}</div>
  if (filtered.length === 0) return <div className="text-gray-600">No tasks match "{filter}"</div>

  return (
    <ul className="space-y-2">
      {filtered.map((task: any) => (
        <li key={task.id}>
          <TaskItem task={task} />
        </li>
      ))}
    </ul>
  )
}
