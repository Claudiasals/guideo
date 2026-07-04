function Button({ children }) {
  return (
    <button type="submit" className="rounded-xl bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 px-5 py-3 font-semibold text-white">
      {children}
    </button>
  );
}

export default Button;