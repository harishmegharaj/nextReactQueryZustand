'use client'
export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="p-6 text-center">
      <h2 className="text-xl font-bold">Something went wrong</h2>
      <p className="mt-2 text-sm text-gray-600">{error?.message}</p>
      <button onClick={() => reset()} className="mt-4 px-3 py-1 bg-blue-600 text-white rounded">Retry</button>
    </div>
  )
}
