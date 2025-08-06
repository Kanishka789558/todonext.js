// 'use client';
// import React, { useState } from 'react';
// import TodoInput from './components/TodoInput';
// import TodoList from './components/TodoList';

// export default function HomePage() {
//   const [todos, setTodos] = useState<string[]>([]);

//   const addTodo = (todo: string) => {
//     setTodos([todo, ...todos]);
//   };

//   const deleteTodo = (index: number) => {
//     setTodos(todos.filter((_, i) => i !== index));
//   };

//   return (
//     <main className="min-h-screen bg-gray-100 p-4 flex flex-col items-center">
//       <h1 className="text-3xl font-bold mb-6">Next.js To-Do App</h1>
//       <TodoInput onAdd={addTodo} />
//       <TodoList todos={todos} onDelete={deleteTodo} />
//     </main>
//   );
// }





'use client';
import React, { useState } from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import Search from './components/Search';

export default function HomePage() {
  const [todos, setTodos] = useState<string[]>([]);
  const [search, setSearch] = useState('');

  const addTodo = (todo: string) => {
    setTodos([todo, ...todos]);
  };

  const deleteTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const editTodo = (index: number, newTodo: string) => {
    const updated = [...todos];
    updated[index] = newTodo;
    setTodos(updated);
  };

  const filteredTodos = todos.filter(todo =>
    todo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-100 p-4 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">Next.js To-Do App</h1>
      <TodoInput onAdd={addTodo} />
      <Search search={search} setSearch={setSearch} />
      <TodoList todos={filteredTodos} onDelete={deleteTodo} onEdit={editTodo} />
    </main>
  );
}
