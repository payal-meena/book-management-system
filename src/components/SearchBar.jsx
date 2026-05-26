const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="🔍 Search by title or author..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="border border-slate-200 p-3 rounded-lg text-sm w-full md:flex-1 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all shadow-sm"
    />
  );
};

export default SearchBar;