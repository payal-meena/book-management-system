const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-rose-50 text-rose-600 border border-rose-100 p-4 rounded-xl text-center text-sm font-medium my-4">
      ⚠️ Error: {message}
    </div>
  );
};

export default ErrorMessage;2