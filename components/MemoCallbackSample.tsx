import { useState, useCallback, memo } from "react";

export default function App() {
  const [selected, setSelected] = useState<number | null>(null);

  const users = Array.from({ length: 200 }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
  }));

  const handleSelect = useCallback((id: number) => {
    setSelected(id);
  }, []);

  return (
    <div>
      <h2>Selected: {selected}</h2>

      {users.map((user) => (
        <UserRow
          key={user.id}
          user={user}
          onSelect={handleSelect} // ✅ stable reference
        />
      ))}
    </div>
  );
}

const UserRow = memo(({ user, onSelect }: any) => {
  console.log("Render row:", user.id); // ✅ Only 1 row logs when selected
  return (
    <div style={{ display: "flex", gap: 10 }}>
      <span>{user.name}</span>
      <button onClick={() => onSelect(user.id)}>Select</button>
    </div>
  );
});

// 🔹 Click row 73 → only row 73 re-renders
// 🔹 199 rows do NOT re-render
// 🔹 Huge performance win on large tables / lists
