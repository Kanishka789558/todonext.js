'use client';
import React from 'react';

export default function Search({
  search,
  setSearch,
}: {
  search: string;
  setSearch: (value: string) => void;
}) {
  return (
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="mb-4 p-2 border rounded w-64"
      placeholder="Search todos..."
    />
  );
}

