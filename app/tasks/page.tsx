'use client'
import TaskList from '@/components/TaskList'
import FilterInput from '@/components/FilterInput'

export default function TasksPage() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Tasks (CSR) - React Query + Zustand</h1>
      <FilterInput />
      <TaskList />
    </main>
  )
}
