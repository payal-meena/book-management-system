import { FaEdit, FaTrash } from "react-icons/fa";

const BookCard = ({ book, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-emerald-100 transition-all duration-300 flex flex-col justify-between group">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-md mb-3 capitalize tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          {book.genre || "General"}
        </span>
        
        <h2 className="text-xl font-bold text-slate-800 tracking-tight leading-snug group-hover:text-emerald-600 transition-colors">
          {book.title}
        </h2>
        
        <p className="text-slate-500 text-sm mt-1">
          by <span className="font-medium text-slate-700">{book.author}</span>
        </p>
      </div>

      <div className="border-t border-slate-100 mt-5 pt-4 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-0.5 rounded">
          Year: {book.year}
        </span>

        <div className="flex gap-1.5">
          <button
            onClick={() => onEdit(book)}
            className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all duration-200"
            title="Edit Book"
          >
            <FaEdit size={15} />
          </button>

          <button
            onClick={() => onDelete(book)}
            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all duration-200"
            title="Delete Book"
          >
            <FaTrash size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;