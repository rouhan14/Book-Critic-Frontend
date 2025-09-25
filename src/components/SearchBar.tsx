"use client";

import { useState } from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(input);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 p-2 bg-gradient-to-r from-gray-800 to-gray-900 shadow-lg rounded-2xl border border-gray-700"
    >
      <Search className="text-cyan-400 w-5 h-5" />
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Find Book Recommendations..."
        className="flex-1 outline-none bg-transparent text-gray-100 placeholder-gray-500"
      />
      <button
        type="submit"
        className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:scale-105 transition transform"
      >
        Search
      </button>
    </form>
  );
}
