export async function fetchTasks() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos')
  if (!res.ok) throw new Error('Failed to fetch tasks')
  const data = await res.json()
  return data.slice(0, 20)
}

export async function fetchTaskById(id: string) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
  if (!res.ok) throw new Error('Failed to fetch task')
  return res.json()
}

// Simulate a mutation - here we don't actually persist, we just return success after a short delay.
// In a real app, you'd call your API route which updates DB and returns the updated item.
export async function markComplete(id: number) {
  await new Promise((r) => setTimeout(r, 600))
  return { id, completed: true }
}

export async function createUser(newUser: {name: string}) {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    headers: {"Content-type": "application/json"},
    body: JSON.stringify(newUser)
  })
  return res.json();
}

export async function fetchUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users")
  if(!res.ok) throw new Error('Failed fetch users')
  return res.json();
}

export async function fetchUsersPage({pageParam = 1}) {
  const res = await fetch(`/api/users?page=${pageParam}`);
  return res.json();
}

export async function fetchProfile(token: string) {
  const res = await fetch('https://jsonplaceholder.typicode.com/token', {
    headers: { Authorization: `Bearer ${token}` }
  })
  if (!res.ok) throw new Error('Authorization Failed')
  return res.json();
}
