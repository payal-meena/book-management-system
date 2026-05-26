const GenreFilter = ({ genre, setGenre , genres }) => {
  return (
    <select
      value={genre}
      onChange={(e) => setGenre(e.target.value)}
      className="border border-slate-200 p-3 rounded-lg text-sm bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all shadow-sm cursor-pointer min-w-[160px]"
    >
      <option value="All">📁 All Genres</option>

      {genres.map((item) => (
        <option key={item} value={item}>{item}</option>
      ))}
    </select>
  );
};

export default GenreFilter;