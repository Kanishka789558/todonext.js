'use client';

import React from "react";

export default function TodoList({
  todos,
  onDelete,
}: {
  todos: string[];
  onDelete: (index: number) => void;
}) {
  return (
    <ul className="w-full max-w-md">
      {todos.map((todo, i) => (
        <li key={i} className="flex justify-between items-center bg-white p-2 mb-2 shadow rounded">
          <span>{todo}</span>
          <button
            onClick={() => onDelete(i)}
            className="text-red-500 hover:text-red-700"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
