import BookCard from "./BookCard";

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

interface BookListProps {
  books: Book[];
  query: string;
}

export default function BookList({ books }: BookListProps) {
  return (
    <div className="grid gap-6">
      {books.map((book) => (
        <BookCard key={book.isbn} book={book} />
      ))}
    </div>
  );
}
