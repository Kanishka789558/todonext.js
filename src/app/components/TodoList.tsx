// 'use client';

// import React from "react";

// export default function TodoList({
//   todos,
//   onDelete,
// }: {
//   todos: string[];
//   onDelete: (index: number) => void;
// }) {
//   return (
//     <ul className="w-full max-w-md">
//       {todos.map((todo, i) => (
//         <li key={i} className="flex justify-between items-center bg-white p-2 mb-2 shadow rounded">
//           <span>{todo}</span>
//           <button
//             onClick={() => onDelete(i)}
//             className="text-red-500 hover:text-red-700"
//           >
//             Delete
//           </button>
//         </li>
//       ))}
//     </ul>
//   );
// }


'use client';

import React, { useState } from 'react';

export default function TodoList({
  todos,
  onDelete,
  onEdit,
}: {
  todos: string[];
  onDelete: (index: number) => void;
  onEdit: (index: number, newTodo: string) => void;
}) {
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editText, setEditText] = useState('');

  const handleEditClick = (index: number, todo: string) => {
    setEditIndex(index);
    setEditText(todo);
  };

  const handleSave = () => {
    if (editIndex !== null) {
      onEdit(editIndex, editText.trim());
      setEditIndex(null);
      setEditText('');
    }
  };

  return (
    <ul className="w-full max-w-md">
      {todos.map((todo, i) => (
        <li
          key={i}
          className="flex justify-between items-center bg-white p-2 mb-2 shadow rounded"
        >
          {editIndex === i ? (
            <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="flex-1 mr-2 border rounded p-1"
            />
          ) : (
            <span className="flex-1">{todo}</span>
          )}

          {editIndex === i ? (
            <button
              onClick={handleSave}
              className="text-green-600 hover:text-green-800 mr-2"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => handleEditClick(i, todo)}
              className="text-blue-500 hover:text-blue-700 mr-2"
            >
              Edit
            </button>
          )}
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
