import { fetchTaskById } from '@/lib/api/fetcher'
import { useTaskById } from '@/lib/react-query/users';

export const dynamic = 'force-dynamic'

export default async function TaskDetail({ params }: { params: { id: string } }) {
  try {
    const task = await fetchTaskById(params.id)
    return (
      <main className="p-6">
        <h1 className="text-2xl font-semibold mb-4">Task Details</h1>
        <div className="border p-4 rounded-md">
          <p className="mb-2"><strong>ID:</strong> {task.id}</p>
          <p className="mb-2"><strong>Title:</strong> {task.title}</p>
          <p><strong>Status:</strong> {task.completed ? '✅ Completed' : '❌ Pending'}</p>
        </div>
      </main>
    )
  } catch (err: any) {
    return <div className="p-6 text-red-600">Error loading task: {err.message}</div>
  }

}
