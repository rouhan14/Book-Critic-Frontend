"use client";

import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import BookList from "@/components/BookList";

interface Book {
  title: string;
  authors: string[];
  description: string;
  categories: string[];
  thumbnail: string;
  infoLink: string;
  isbn: string;
  reason: string;
  score: number;
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (q: string) => {
    setQuery(q);
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: q,
          max_results: 5,
          top_k: 3,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch books");
      }

      const data = await response.json();
      setResults(data.result?.recommendations || []);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <SearchBar onSearch={handleSearch} />

      {loading && (
        <p className="text-center text-cyan-400 animate-pulse">
          Searching the archives...
        </p>
      )}

      {error && <p className="text-center text-red-400">{error}</p>}

      {!loading && !error && results.length === 0 && query === "" && (
        <p className="text-center text-gray-500 italic">
          No books yet - search the database.
        </p>
      )}

      {!loading && !error && results.length === 0 && query !== "" && (
        <p className="text-center text-gray-500 italic">
          No results found for "{query}".
        </p>
      )}

      {!loading && results.length > 0 && (
        <BookList books={results} query={query} />
      )}
    </div>
  );
}
