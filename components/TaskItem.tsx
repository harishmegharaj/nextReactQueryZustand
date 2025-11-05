'use client'
import Link from 'next/link'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { markComplete } from '@/lib/api/fetcher'

export default function TaskItem({ task }: { task: any }) {
  const qc = useQueryClient()
  const mutation = useMutation({
    mutationFn: () => markComplete(task.id),
    onMutate: async () => {
      await qc.cancelQueries(['tasks'])
      const prev = qc.getQueryData(['tasks'])
      qc.setQueryData(['tasks'], (old: any) =>
        old.map((t: any) => (t.id === task.id ? { ...t, completed: true } : t))
      )
      return { prev }
    },
    onError: (_err, _vars, context: any) => {
      qc.setQueryData(['tasks'], context.prev)
    },
    onSettled: () => {
      qc.invalidateQueries(['tasks'])
    }
  })

  return (
    <div className="flex items-center justify-between border p-3 rounded-md">
      <Link href={`/tasks/${task.id}`}>
        <div className="cursor-pointer">
          <div className={task.completed ? 'line-through text-gray-400' : ''}>{task.title}</div>
          <div className="text-sm text-gray-500">#{task.id}</div>
        </div>
      </Link>
      <div>
        {task.completed ? (
          <span className="text-green-600">Done</span>
        ) : (
          <button
            onClick={() => mutation.mutate()}
            className="px-3 py-1 bg-blue-600 text-white rounded"
          >
            Mark Done
          </button>
        )}
      </div>
    </div>
  )
}
