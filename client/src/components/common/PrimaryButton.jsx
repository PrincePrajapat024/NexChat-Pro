function PrimaryButton({ children, type = "button", onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="w-full bg-green-500 hover:bg-green-600 transition-all duration-200 text-white font-semibold py-3 rounded-lg"
    >
      {children}
    </button>
  );
}

export default PrimaryButton;