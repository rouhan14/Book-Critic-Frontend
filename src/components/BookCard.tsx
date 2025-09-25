import { ExternalLink } from "lucide-react";

interface Book {
  title: string;
  authors: string[];
  reason: string;
  score: number;
  infoLink: string;
  thumbnail: string;
}

export default function BookCard({ book }: { book: Book }) {
  return (
    <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black border border-gray-700 rounded-2xl p-4 flex gap-4 shadow-lg hover:shadow-cyan-500/30 transition">
      <img
        src={book.thumbnail}
        alt={book.title}
        className="w-28 h-40 object-cover rounded-lg shadow-md"
      />
      <div className="flex-1 flex flex-col space-y-2">
        <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          {book.title}
        </h2>
        <p className="text-sm text-gray-400">By {book.authors.join(", ")}</p>
        <p className="text-xs text-cyan-400">Reason: {book.reason}</p>
        <a
          href={book.infoLink}
          target="_blank"
          className="flex items-center gap-1 text-sm text-purple-400 hover:text-purple-300 transition mt-auto"
        >
          More Info <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
