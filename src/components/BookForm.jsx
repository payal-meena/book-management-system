import { useEffect, useState } from "react";

const BookForm = ({ onSubmit, editingBook }) => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    year: "",
  });

  useEffect(() => {
    if (editingBook) {
      setBook(editingBook);
    }
  }, [editingBook]);

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(book);
    setBook({ title: "", author: "", genre: "", year: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm mb-8 transition-all duration-300"
    >
      <h3 className="text-lg font-bold text-slate-800 mb-4">
        {editingBook ? "📝 Edit Book Details" : "✨ Add New Book to Collection"}
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={book.title}
          onChange={handleChange}
          className="border border-slate-200 p-3 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          required
        />

        <input
          type="text"
          name="author"
          placeholder="Author Name"
          value={book.author}
          onChange={handleChange}
          className="border border-slate-200 p-3 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          required
        />

        <input
          type="text"
          name="genre"
          placeholder="Genre (e.g., Fiction, Technology)"
          value={book.genre}
          onChange={handleChange}
          className="border border-slate-200 p-3 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          required
        />

        <input
          type="number"
          name="year"
          placeholder="Publication Year"
          value={book.year}
          onChange={handleChange}
          max={new Date().getFullYear()}
          className="border border-slate-200 p-3 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          required
        />
      </div>

      <div className="flex gap-3 mt-5">
        <button 
          type="submit"
          className={`px-5 py-2.5 rounded-lg text-sm font-semibold text-white shadow-sm transition-all duration-200 ${
            editingBook 
              ? "bg-amber-500 hover:bg-amber-600 active:scale-95" 
              : "bg-emerald-600 hover:bg-emerald-700 active:scale-95"
          }`}
        >
          {editingBook ? "Save Changes" : "Add Book"}
        </button>
        
        {editingBook && (
          <button
            type="button"
            onClick={() => setBook({ title: "", author: "", genre: "", year: "" })}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all"
          >
            Clear
          </button>
        )}
      </div>
    </form>
  );
};

export default BookForm;