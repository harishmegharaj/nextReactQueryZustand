export const dynamic = 'force-dynamic'

async function getProjects() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', { cache: 'no-store' })
  if (!res.ok) throw new Error('Failed to load projects')
  return res.json()
}

export default async function DashboardPage() {
  try {
    const projects = await getProjects()
    return (
      <main className="p-6">
        <h1 className="text-2xl font-semibold mb-4">Dashboard (SSR)</h1>
        <ul className="space-y-3">
          {projects.map((p: any) => (
            <li key={p.id} className="border p-3 rounded-md">
              <h3 className="font-bold">{p.name}</h3>
              <p className="text-sm">{p.email}</p>
            </li>
          ))}
        </ul>
      </main>
    )
  } catch (err: any) {
    return <div className="p-6 text-red-600">Error: {err.message}</div>
  }
}
