
import React, { useState } from 'react';

export default function TodoInput({ onAdd }: { onAdd: (todo: string) => void }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4 border-gray-300 focus:outline-none focus:ring-*">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="p-2 border rounded w-64"
        placeholder="Enter a task"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
        Add
      </button>
    </form>
  );
}

