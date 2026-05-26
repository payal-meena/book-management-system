import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";
import BookForm from "../components/BookForm";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

import {
  getBooks,
  addBook,
  updateBook,
  deleteBook,
} from "../api/books";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  const [editingBook, setEditingBook] = useState(null);

  const [uniqueGenres,setUniqueGenres] = useState([]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await getBooks();
      const booksData = response.data || [];
      setBooks(booksData);

      const genres = booksData.map((book) => book.genre);
      const filteredUniqueGenres = [...new Set(genres)];
      setUniqueGenres(filteredUniqueGenres);

    } catch (error) {
      setError("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleSubmit = async (book) => {
    try {
      if (editingBook) {
        await updateBook(editingBook.id, book);
        setEditingBook(null);
      } else {
        await addBook(book);
      }

      fetchBooks();
    } catch (error) {
      setError("Operation failed");
    }
  };

  const handleDelete = async (book) => {
    const isConfirmed = window.confirm(`Are you sure you want to delete "${book.title}"?`);
    if (isConfirmed) {
    try {
      await deleteBook(book.id);
      fetchBooks(); 
    } catch (error) {
      setError("Delete failed");
    }
  }
  };

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesGenre = genre === "All" ||
     book.genre === genre;
    return matchesSearch && matchesGenre;
  });

 return (
  <div className="min-h-screen bg-slate-50/50 text-slate-800 antialiased">
    <Navbar />

    <div className="max-w-6xl mx-auto px-4 py-8">
        <BookForm onSubmit={handleSubmit} editingBook={editingBook} />
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-8">
        <SearchBar search={search} setSearch={setSearch} />
        <GenreFilter genre={genre} setGenre={setGenre} genres={uniqueGenres} />
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {!loading && filteredBooks.length === 0 && (
        <div className="text-center py-16 bg-white border border-dashed border-slate-200 rounded-xl">
          <p className="text-slate-400 text-lg">No books found</p>
        </div>
      )}

      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onEdit={setEditingBook}
              onDelete={() => handleDelete(book)}
            />
          ))}
        </div>
      )}
    </div>
  </div>
);
};

export default Home;