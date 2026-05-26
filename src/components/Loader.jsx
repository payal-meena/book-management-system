const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center my-12 gap-3">
      <div className="w-8 h-8 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
      <p className="text-slate-500 text-sm font-medium">Fetching dashboard books...</p>
    </div>
  );
};

export default Loader;